import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ImagePlus, Instagram, Phone, ShieldCheck, X } from 'lucide-react';
import { BRAND } from '../data/brandData';

interface EstimateSectionProps {
  id?: string;
  dark?: boolean;
}

const PROJECT_TYPES = [
  'Garage Epoxy Floor',
  'Metallic Epoxy Floor',
  'Decorative Flake System',
  'Patio / Driveway Coating',
  'Commercial Floor Coating',
  'Expansion Joint System',
  'Other Concrete Coating',
] as const;

export const EstimateSection: React.FC<EstimateSectionProps> = ({
  id = 'estimate-form',
  dark = false,
}) => {
  const [csrfToken, setCsrfToken] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [sector, setSector] = useState<'Residential' | 'Commercial'>('Residential');
  const [projectType, setProjectType] = useState<string>(PROJECT_TYPES[0]);
  const [approxArea, setApproxArea] = useState('');
  const [description, setDescription] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState(''); // Honeypot
  const [photos, setPhotos] = useState<File[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<{
    referenceId: string;
    smtpSent: boolean;
    photoCount: number;
  } | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/csrf-token')
      .then((r) => r.json())
      .then((data) => {
        if (active && data?.csrfToken) {
          setCsrfToken(data.csrfToken);
        }
      })
      .catch(() => {
        // Handled cleanly on submit if token fetch failed
      });
    return () => {
      active = false;
    };
  }, []);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    if (!selected.length) return;
    const valid = selected.filter((f) => ['image/jpeg', 'image/png', 'image/webp'].includes(f.type));
    if (valid.length < selected.length) {
      setErrorMsg('Only JPG, PNG, and WEBP photographs are accepted.');
    } else {
      setErrorMsg(null);
    }
    setPhotos((prev) => [...prev, ...valid].slice(0, 5));
    e.target.value = '';
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const digits = phone.replace(/\D/g, '');
    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (digits.length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (location.trim().length < 2) {
      setErrorMsg('Please enter your Texas city or project location.');
      return;
    }
    if (description.trim().length < 10) {
      setErrorMsg('Please describe your concrete surface or flooring goals (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      let token = csrfToken;
      if (!token) {
        const tokenResp = await fetch('/api/csrf-token');
        const tokenData = await tokenResp.json();
        token = tokenData.csrfToken || '';
        setCsrfToken(token);
      }

      const formData = new FormData();
      formData.append('csrfToken', token);
      formData.append('fullName', fullName.trim());
      formData.append('phone', phone.trim());
      formData.append('email', email.trim());
      formData.append('location', location.trim());
      formData.append('sector', sector);
      formData.append('projectType', projectType);
      formData.append('approxArea', approxArea.trim());
      formData.append('description', description.trim());
      formData.append('companyWebsite', companyWebsite);
      photos.forEach((file) => formData.append('photos', file));

      const resp = await fetch('/api/estimate', {
        method: 'POST',
        headers: {
          'x-csrf-token': token,
        },
        body: formData,
      });

      const payload = await resp.json();
      if (!resp.ok || !payload.ok) {
        setErrorMsg(
          payload.error ||
            'Unable to submit your estimate request right now. Please call 832-858-0083 directly.',
        );
        return;
      }

      setResult({
        referenceId: payload.referenceId,
        smtpSent: Boolean(payload.smtpSent),
        photoCount: Number(payload.photoCount || 0),
      });
      setFullName('');
      setPhone('');
      setEmail('');
      setLocation('');
      setApproxArea('');
      setDescription('');
      setPhotos([]);
    } catch {
      setErrorMsg(
        'Network error while submitting your request. Please call Mules Epoxy directly at 832-858-0083.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const sectionBg = dark ? 'bg-[#191C1F] text-white' : 'bg-[#F6F7F7] text-[#101113]';
  const mutedText = dark ? 'text-[#B7BEC5]' : 'text-[#545B63]';
  const borderHairline = dark ? 'border-[#31363C]' : 'border-[#D1D6DA]';
  const inputStyle = dark
    ? 'w-full bg-transparent border-b border-[#3E444C] focus:border-[#B5DB25] py-3 text-white placeholder-[#838B94] outline-none transition-colors text-sm sm:text-base'
    : 'w-full bg-transparent border-b border-[#B7BEC5] focus:border-[#101113] py-3 text-[#101113] placeholder-[#838B94] outline-none transition-colors text-sm sm:text-base';

  return (
    <section id={id} className={`${sectionBg} py-20 lg:py-28`}>
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Column: Direct Texas Contact & Editorial Pitch */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#838B94] mb-4">
              Free On-Site Estimates · Texas
            </p>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.95] text-balance">
              Let&apos;s Transform{' '}
              <span className={dark ? 'text-[#B5DB25]' : 'text-[#101113] underline decoration-[#B5DB25] decoration-4 underline-offset-8'}>
                Your Concrete.
              </span>
            </h2>
            <p className={`mt-6 text-base leading-relaxed ${mutedText}`}>
              Every floor starts with an honest, on-site concrete evaluation across Porter, Houston,
              and surrounding Texas areas. Tell us about your garage, patio, or commercial space, or
              reach Mules Epoxy Coatings LLC directly by phone.
            </p>

            <div className={`mt-10 pt-8 border-t ${borderHairline} space-y-6`}>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#838B94] mb-2">
                  Call or Text Mules Epoxy Directly
                </p>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-3 font-display font-black text-3xl sm:text-4xl tracking-tight hover:text-[#B5DB25] transition-colors"
                >
                  <Phone className={`w-7 h-7 ${dark ? 'text-[#B5DB25]' : 'text-[#101113]'}`} />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#838B94] mb-2">
                  Official Instagram
                </p>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mules-cta text-sm sm:text-base"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Message {BRAND.handle}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className={`pt-6 border-t ${borderHairline} text-xs leading-relaxed ${mutedText}`}>
                <p className="font-semibold uppercase tracking-wider">
                  {BRAND.offerHighlight}
                </p>
                <p className="mt-1">{BRAND.locationLabel}</p>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Borderless Architectural Estimate Form */}
          <div className="lg:col-span-7">
            {result ? (
              <div className={`py-10 border-t border-b ${borderHairline}`}>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-8 h-8 text-[#B5DB25] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#838B94]">
                      Estimate Request Recorded · Reference {result.referenceId}
                    </p>
                    <h3 className="font-display font-extrabold text-3xl uppercase tracking-tight mt-2">
                      Your Free On-Site Estimate Request Is Logged.
                    </h3>
                    <p className={`mt-4 text-sm sm:text-base leading-relaxed ${mutedText}`}>
                      Reference ID <strong className="tabular-nums">{result.referenceId}</strong>{' '}
                      has been saved on our server
                      {result.photoCount > 0
                        ? ` along with ${result.photoCount} project photo${result.photoCount > 1 ? 's' : ''}`
                        : ''}
                      .{' '}
                      {result.smtpSent
                        ? 'An email notification has also been dispatched to the team.'
                        : 'For immediate scheduling, please call or text 832-858-0083 with your reference ID.'}
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-8">
                      <a
                        href={BRAND.phoneHref}
                        className={`mules-cta text-sm sm:text-base ${
                          dark ? 'text-[#B5DB25]' : 'text-[#101113]'
                        }`}
                      >
                        <span>Call Mules Epoxy Now: {BRAND.phoneDisplay}</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setResult(null)}
                        className="text-xs font-bold uppercase tracking-wider text-[#838B94] hover:text-[#B5DB25] cursor-pointer"
                      >
                        Submit Another Request
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="companyWebsite">Website</label>
                  <input
                    id="companyWebsite"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                  />
                </div>

                {/* Residential vs Commercial Toggle */}
                <div>
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#838B94] mb-3">
                    Property Sector *
                  </span>
                  <div className="flex items-center gap-6">
                    {(['Residential', 'Commercial'] as const).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setSector(option)}
                        className={`pb-2 font-display font-extrabold text-lg uppercase tracking-wide border-b-2 transition-colors cursor-pointer ${
                          sector === option
                            ? 'border-[#B5DB25] text-[#B5DB25]'
                            : `border-transparent ${mutedText} hover:text-[#B5DB25]`
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-bold uppercase tracking-[0.12em] text-[#838B94]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className={inputStyle}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-bold uppercase tracking-[0.12em] text-[#838B94]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(832) 000-0000"
                      className={inputStyle}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-bold uppercase tracking-[0.12em] text-[#838B94]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={inputStyle}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="location"
                      className="block text-xs font-bold uppercase tracking-[0.12em] text-[#838B94]"
                    >
                      Project Location (City / Zip) *
                    </label>
                    <input
                      id="location"
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Porter, TX / North Houston"
                      className={inputStyle}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-xs font-bold uppercase tracking-[0.12em] text-[#838B94]"
                    >
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className={`${inputStyle} cursor-pointer ${
                        dark ? '[&>option]:bg-[#191C1F]' : '[&>option]:bg-white'
                      }`}
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="approxArea"
                      className="block text-xs font-bold uppercase tracking-[0.12em] text-[#838B94]"
                    >
                      Approximate Floor Area (Sq Ft)
                    </label>
                    <input
                      id="approxArea"
                      type="text"
                      value={approxArea}
                      onChange={(e) => setApproxArea(e.target.value)}
                      placeholder="e.g. 450 sq ft (2-car garage)"
                      className={inputStyle}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="description"
                    className="block text-xs font-bold uppercase tracking-[0.12em] text-[#838B94]"
                  >
                    Project Description *
                  </label>
                  <textarea
                    id="description"
                    rows={3}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Tell us about your current concrete condition, preferred finish (Flake, Metallic, Expansion Joints), and timeline..."
                    className={inputStyle}
                  />
                </div>

                {/* Optional Photo Upload */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <label
                      htmlFor="projectPhotos"
                      className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#838B94] hover:text-[#B5DB25] cursor-pointer transition-colors"
                    >
                      <ImagePlus className="w-4 h-4 text-[#B5DB25]" />
                      <span>Attach Concrete Photos (Optional · Up to 5 JPG/PNG/WEBP)</span>
                    </label>
                    <input
                      id="projectPhotos"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      onChange={handlePhotoChange}
                      className="sr-only"
                    />
                  </div>

                  {photos.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-4 text-xs">
                      {photos.map((file, idx) => (
                        <li
                          key={`${file.name}-${idx}`}
                          className={`flex items-center gap-2 py-1 border-b ${borderHairline}`}
                        >
                          <span className="truncate max-w-[180px]">{file.name}</span>
                          <button
                            type="button"
                            onClick={() => removePhoto(idx)}
                            aria-label={`Remove ${file.name}`}
                            className="text-[#838B94] hover:text-[#B5DB25] cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {errorMsg && (
                  <p role="alert" className="text-sm font-semibold text-red-500">
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-6">
                  <button
                    type="submit"
                    disabled={submitting}
                    className={`mules-cta text-base sm:text-lg ${
                      dark ? 'text-[#B5DB25] hover:text-[#C9ED36]' : 'text-[#101113] hover:text-[#4D6105]'
                    } disabled:opacity-50`}
                  >
                    <span>
                      {submitting
                        ? 'Submitting Request...'
                        : 'Get Your Free On-Site Estimate'}
                    </span>
                    <ArrowRight className="w-5 h-5" />
                  </button>

                  <span className="inline-flex items-center gap-2 text-xs text-[#838B94]">
                    <ShieldCheck className="w-4 h-4 text-[#B5DB25]" />
                    <span>Validated &amp; CSRF-protected submission</span>
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
