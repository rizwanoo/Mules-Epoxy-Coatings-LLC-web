import crypto from 'node:crypto';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import tls from 'node:tls';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import multer from 'multer';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

// Ephemeral in-memory fallback for CSRF signing if CSRF_SECRET is not set
const CSRF_SECRET = process.env.CSRF_SECRET || crypto.randomBytes(32).toString('hex');

const DATA_DIR = path.resolve(__dirname, 'data');
const UPLOAD_DIR = path.resolve(__dirname, 'uploads');
const ENQUIRIES_FILE = path.resolve(DATA_DIR, 'enquiries.json');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

// Simple sliding-window rate limiter per IP (max 8 requests per 10 minutes)
const rateBucket = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 8;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBucket.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX) {
    rateBucket.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBucket.set(ip, timestamps);
  return false;
}

function issueCsrfToken(): string {
  const nonce = crypto.randomBytes(16).toString('hex');
  const issuedAt = Date.now().toString(36);
  const payload = `${nonce}.${issuedAt}`;
  const sig = crypto.createHmac('sha256', CSRF_SECRET).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

function verifyCsrfToken(token: string | undefined): boolean {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [nonce, issuedAtStr, sig] = parts;
  if (!nonce || !issuedAtStr || !sig) return false;
  const payload = `${nonce}.${issuedAtStr}`;
  const expected = crypto.createHmac('sha256', CSRF_SECRET).update(payload).digest('hex');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }
  const issuedAt = Number.parseInt(issuedAtStr, 36);
  if (!Number.isFinite(issuedAt)) return false;
  const ageMs = Date.now() - issuedAt;
  // Valid for up to 4 hours, and reject tokens issued in the future
  return ageMs >= 0 && ageMs <= 4 * 60 * 60 * 1000;
}

function hasValidImageMagicBytes(buf: Buffer): 'jpg' | 'png' | 'webp' | null {
  if (buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg';
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return 'png';
  if (
    buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buf.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'webp';
  }
  return null;
}

function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLen);
}

// Optional SMTP dispatch over standard STARTTLS / TLS when configured via env vars
async function trySendSmtpNotification(summary: {
  referenceId: string;
  fullName: string;
  phone: string;
  email: string;
  location: string;
  sector: string;
  projectType: string;
  approxArea: string;
  description: string;
  photoCount: number;
}): Promise<{ configured: boolean; sent: boolean; note?: string }> {
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const recipient = process.env.ESTIMATE_RECIPIENT_EMAIL?.trim();

  if (!host || !user || !pass || !recipient) {
    return { configured: false, sent: false };
  }

  // Minimal authenticated SMTP client (supports port 465 TLS or 587 plain/STARTTLS)
  return new Promise((resolve) => {
    const useDirectTls = port === 465;
    let settled = false;
    const done = (sent: boolean, note?: string) => {
      if (!settled) {
        settled = true;
        resolve({ configured: true, sent, note });
      }
    };

    const socket: net.Socket | tls.TLSSocket = useDirectTls
      ? tls.connect({ host, port, servername: host })
      : net.createConnection({ host, port });

    socket.setTimeout(6000);
    socket.on('timeout', () => {
      socket.destroy();
      done(false, 'SMTP timeout');
    });
    socket.on('error', () => done(false, 'SMTP connection error'));

    let step = 0;
    let buffer = '';
    const sendLine = (cmd: string) => {
      socket.write(`${cmd}\r\n`);
    };

    const subject = `Free On-Site Estimate Request [${summary.referenceId}] — ${summary.fullName}`;
    const bodyText = [
      `Reference: ${summary.referenceId}`,
      `Name: ${summary.fullName}`,
      `Phone: ${summary.phone}`,
      `Email: ${summary.email}`,
      `Location: ${summary.location}`,
      `Sector: ${summary.sector}`,
      `Project Type: ${summary.projectType}`,
      `Approx. Area: ${summary.approxArea || 'Not specified'}`,
      `Attached Photos: ${summary.photoCount}`,
      '',
      'Project Description:',
      summary.description,
    ].join('\r\n');

    const safeEmail = (s: string) => s.replace(/[\r\n<>]/g, '');

    const runProtocol = (line: string) => {
      const code = Number.parseInt(line.slice(0, 3), 10);
      if (Number.isNaN(code) || line[3] === '-') return;
      if (code >= 400) {
        socket.end();
        done(false, `SMTP rejected step ${step}`);
        return;
      }
      step += 1;
      if (step === 1) sendLine(`EHLO mulesepoxy.local`);
      else if (step === 2) sendLine(`AUTH LOGIN`);
      else if (step === 3) sendLine(Buffer.from(user).toString('base64'));
      else if (step === 4) sendLine(Buffer.from(pass).toString('base64'));
      else if (step === 5) sendLine(`MAIL FROM:<${safeEmail(user)}>`);
      else if (step === 6) sendLine(`RCPT TO:<${safeEmail(recipient)}>`);
      else if (step === 7) sendLine(`DATA`);
      else if (step === 8) {
        const msg = [
          `From: Mules Epoxy Web <${safeEmail(user)}>`,
          `To: <${safeEmail(recipient)}>`,
          `Reply-To: <${safeEmail(summary.email)}>`,
          `Subject: ${subject}`,
          `MIME-Version: 1.0`,
          `Content-Type: text/plain; charset=UTF-8`,
          '',
          bodyText.replace(/^\./gm, '..'),
          '.',
        ].join('\r\n');
        socket.write(`${msg}\r\n`);
      } else if (step === 9) {
        sendLine('QUIT');
        socket.end();
        done(true);
      }
    };

    socket.on('data', (chunk) => {
      buffer += chunk.toString('utf8');
      const lines = buffer.split('\r\n');
      buffer = lines.pop() || '';
      for (const line of lines) {
        if (line.trim()) runProtocol(line);
      }
    });
  });
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 5,
  },
  fileFilter: (_req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPG, PNG, and WEBP image files are permitted.'));
    }
  },
});

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '1mb' }));

  // Issue CSRF token for estimate form
  app.get('/api/csrf-token', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({ csrfToken: issueCsrfToken() });
  });

  // Handle Free On-Site Estimate submission
  app.post(
    '/api/estimate',
    (req: Request, res: Response, next: NextFunction) => {
      upload.array('photos', 5)(req, res, (err: unknown) => {
        if (err) {
          const message = err instanceof Error ? err.message : 'Invalid file upload.';
          res.status(400).json({ ok: false, error: message });
          return;
        }
        next();
      });
    },
    async (req: Request, res: Response) => {
      const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
      if (isRateLimited(clientIp)) {
        res.status(429).json({
          ok: false,
          error: 'Too many requests from this connection. Please call 832-858-0083 directly or try again shortly.',
        });
        return;
      }

      // Origin / Host verification
      const origin = req.get('origin');
      const host = req.get('x-forwarded-host') || req.get('host');
      if (origin && host) {
        try {
          const originHost = new URL(origin).host;
          if (originHost !== host) {
            res.status(403).json({ ok: false, error: 'Cross-origin request rejected.' });
            return;
          }
        } catch {
          res.status(403).json({ ok: false, error: 'Invalid request origin.' });
          return;
        }
      }

      // CSRF token verification
      const csrfToken = req.get('x-csrf-token') || (req.body?.csrfToken as string | undefined);
      if (!verifyCsrfToken(csrfToken)) {
        res.status(403).json({
          ok: false,
          error: 'Security token expired or missing. Please refresh and submit again.',
        });
        return;
      }

      // Honeypot spam check
      const honeypot = cleanText(req.body?.companyWebsite, 120);
      if (honeypot.length > 0) {
        res.status(400).json({ ok: false, error: 'Automated submission rejected.' });
        return;
      }

      const fullName = cleanText(req.body?.fullName, 100);
      const phone = cleanText(req.body?.phone, 32);
      const email = cleanText(req.body?.email, 120);
      const location = cleanText(req.body?.location, 120);
      const sector = cleanText(req.body?.sector, 32);
      const projectType = cleanText(req.body?.projectType, 64);
      const approxArea = cleanText(req.body?.approxArea, 48);
      const description = cleanText(req.body?.description, 2000);

      const phoneDigits = phone.replace(/\D/g, '');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

      if (fullName.length < 2) {
        res.status(400).json({ ok: false, error: 'Please enter your full name.' });
        return;
      }
      if (phoneDigits.length < 10 || phoneDigits.length > 15) {
        res.status(400).json({ ok: false, error: 'Please provide a valid 10-digit phone number.' });
        return;
      }
      if (!emailRegex.test(email)) {
        res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
        return;
      }
      if (location.length < 2) {
        res.status(400).json({ ok: false, error: 'Please enter your city or project location in Texas.' });
        return;
      }
      if (!['Residential', 'Commercial'].includes(sector)) {
        res.status(400).json({ ok: false, error: 'Please select Residential or Commercial.' });
        return;
      }
      const allowedTypes = [
        'Garage Epoxy Floor',
        'Metallic Epoxy Floor',
        'Decorative Flake System',
        'Patio / Driveway Coating',
        'Commercial Floor Coating',
        'Expansion Joint System',
        'Other Concrete Coating',
      ];
      if (!allowedTypes.includes(projectType)) {
        res.status(400).json({ ok: false, error: 'Please select a valid project type.' });
        return;
      }
      if (description.length < 10) {
        res.status(400).json({ ok: false, error: 'Please provide a brief description of your concrete project.' });
        return;
      }

      // Validate and confine uploaded photos
      const files = (req.files as Express.Multer.File[] | undefined) || [];
      const savedFiles: string[] = [];
      for (const file of files) {
        const ext = hasValidImageMagicBytes(file.buffer);
        if (!ext) {
          res.status(400).json({
            ok: false,
            error: `File "${cleanText(file.originalname, 60)}" is not a valid JPG, PNG, or WEBP image.`,
          });
          return;
        }
        const safeName = `${crypto.randomUUID()}.${ext}`;
        const destPath = path.resolve(UPLOAD_DIR, safeName);
        if (!destPath.startsWith(UPLOAD_DIR + path.sep)) {
          res.status(400).json({ ok: false, error: 'Invalid upload destination.' });
          return;
        }
        fs.writeFileSync(destPath, file.buffer);
        savedFiles.push(safeName);
      }

      const referenceId = `MEC-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
      const record = {
        referenceId,
        createdAt: new Date().toISOString(),
        fullName,
        phone,
        email,
        location,
        sector,
        projectType,
        approxArea,
        description,
        savedFiles,
      };

      try {
        let existing: unknown[] = [];
        if (fs.existsSync(ENQUIRIES_FILE)) {
          const raw = fs.readFileSync(ENQUIRIES_FILE, 'utf8');
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) existing = parsed;
        }
        existing.push(record);
        fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf8');
      } catch (err) {
        console.error('Failed to persist enquiry:', err);
        res.status(500).json({
          ok: false,
          error: 'Could not record your request right now. Please call 832-858-0083 directly.',
        });
        return;
      }

      const smtpStatus = await trySendSmtpNotification({
        referenceId,
        fullName,
        phone,
        email,
        location,
        sector,
        projectType,
        approxArea,
        description,
        photoCount: savedFiles.length,
      });

      res.status(201).json({
        ok: true,
        referenceId,
        recordedOnServer: true,
        smtpConfigured: smtpStatus.configured,
        smtpSent: smtpStatus.sent,
        photoCount: savedFiles.length,
      });
    },
  );

  const ROUTE_SEO: Record<string, { title: string; description: string }> = {
    '/': {
      title: 'Mules Epoxy Coatings LLC | Luxury Epoxy Flooring Texas',
      description:
        'Premium residential and commercial epoxy concrete coatings in Porter, Houston, and Texas. Flake, metallic, and expansion joint systems. Free on-site estimates: 832-858-0083.',
    },
    '/residential': {
      title: 'Residential Epoxy Flooring & Garage Coatings | Mules Epoxy Coatings LLC',
      description:
        'Transform your Texas garage, patio, porch, or driveway with Mules Epoxy Coatings LLC. Full-broadcast flake and custom metallic epoxy systems. Free on-site estimates: 832-858-0083.',
    },
    '/commercial': {
      title: 'Commercial Epoxy Flooring & Expansion Joints | Mules Epoxy Coatings LLC',
      description:
        'Commercial epoxy concrete coatings, metal shop bays, and expansion joint systems serving Houston, Porter, and Texas businesses. Free on-site estimates: 832-858-0083.',
    },
    '/our-work': {
      title: 'Our Work, About & Free Estimate | Mules Epoxy Coatings LLC',
      description:
        'Explore authentic Mules Epoxy Coatings installations across Porter and Houston, TX. View verified project transformations and request your free on-site estimate: 832-858-0083.',
    },
  };

  function resolveOrigin(req: Request): string {
    const host = (req.get('x-forwarded-host') || req.get('host') || '').trim();
    if (host && !host.startsWith('127.0.0.1') && !host.startsWith('localhost')) {
      const protoHeader = req.get('x-forwarded-proto')?.split(',')[0]?.trim();
      const proto = protoHeader || req.protocol || 'https';
      return `${proto}://${host}`;
    }
    const envUrl = process.env.APP_URL?.trim();
    if (envUrl && /^https?:\/\//i.test(envUrl) && !envUrl.includes('MY_APP_URL')) {
      return envUrl.replace(/\/+$/, '');
    }
    const protoHeader = req.get('x-forwarded-proto')?.split(',')[0]?.trim();
    const proto = protoHeader || req.protocol || 'https';
    return `${proto}://${host || 'localhost:3000'}`;
  }

  function escapeAttr(val: string): string {
    return val.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function injectShareMeta(html: string, req: Request): string {
    const cleanPath = req.path.replace(/\/+$/, '') || '/';
    const seo = ROUTE_SEO[cleanPath] || ROUTE_SEO['/'];
    const origin = resolveOrigin(req);
    const pageUrl = `${origin}${cleanPath === '/' ? '/' : cleanPath}`;
    const ogImageUrl = `${origin}/og-mules-epoxy.jpg`;
    const logoUrl = `${origin}/assets/images/mules-epoxy/Original%20Mule%20Mascot%20Logo/mules-logo-green-silver.png`;

    return html
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(seo.title)}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
        `<meta name="description" content="${escapeAttr(seo.description)}" />`,
      )
      .replace(
        /<\/head>/,
        `  <link rel="canonical" href="${escapeAttr(pageUrl)}" />\n  </head>`,
      )
      .replace(
        /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
        `<meta property="og:url" content="${escapeAttr(pageUrl)}" />`,
      )
      .replace(
        /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
        `<meta property="og:title" content="${escapeAttr(seo.title)}" />`,
      )
      .replace(
        /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
        `<meta property="og:description" content="${escapeAttr(seo.description)}" />`,
      )
      .replace(
        /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
        `<meta property="og:image" content="${escapeAttr(ogImageUrl)}" />`,
      )
      .replace(
        /<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/?>/,
        `<meta property="og:image:secure_url" content="${escapeAttr(ogImageUrl)}" />`,
      )
      .replace(
        /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
        `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`,
      )
      .replace(
        /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
        `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`,
      )
      .replace(
        /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
        `<meta name="twitter:image" content="${escapeAttr(ogImageUrl)}" />`,
      )
      .replace('"image": "/og-mules-epoxy.jpg"', `"image": ${JSON.stringify(ogImageUrl)}`)
      .replace(
        '"logo": "/assets/images/mules-epoxy/Original%20Mule%20Mascot%20Logo/mules-logo-green-silver.png"',
        `"logo": ${JSON.stringify(logoUrl)}`,
      );
  }

  // Serve Mules Epoxy favicon directly at /favicon.ico as well
  app.get('/favicon.ico', (_req: Request, res: Response) => {
    const iconPath = path.resolve(
      __dirname,
      IS_PROD ? 'dist' : 'public',
      'assets/images/mules-epoxy/Original Brand Identity/mules-favicon-square.png',
    );
    if (fs.existsSync(iconPath)) {
      res.sendFile(iconPath);
      return;
    }
    res.status(404).end();
  });

  if (IS_PROD) {
    const distDir = path.resolve(__dirname, 'dist');
    const distIndexHtml = fs.readFileSync(path.resolve(distDir, 'index.html'), 'utf8');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (req: Request, res: Response) => {
      res.status(200).type('html').send(injectShareMeta(distIndexHtml, req));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    const pagePaths = new Set(['/', '/residential', '/commercial', '/our-work', '/contact', '/about']);
    app.get('*', async (req: Request, res: Response, next: NextFunction) => {
      const cleanPath = req.path.replace(/\/+$/, '') || '/';
      if (!pagePaths.has(cleanPath)) {
        next();
        return;
      }
      try {
        const rawHtml = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        res.status(200).type('html').send(injectShareMeta(transformed, req));
      } catch (err) {
        next(err);
      }
    });

    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Mules Epoxy Coatings server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
