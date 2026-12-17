import React from 'react';
import { ArrowRight, Instagram, MapPin, Phone } from 'lucide-react';
import { BRAND, type PageRoute } from '../data/brandData';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const go = (e: React.MouseEvent, route: PageRoute, hash?: string) => {
    e.preventDefault();
    onNavigate(route, hash);
  };

  return (
    <footer className="bg-[#101113] text-white border-t border-[#262A2E]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-16 lg:py-24">
        {/* Top editorial brand + massive CTA band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#262A2E] items-center">
          <div className="lg:col-span-6 flex flex-col sm:flex-row sm:items-center gap-6">
            <img
              src={BRAND.logoPrimary}
              alt="Mules Epoxy Coatings LLC"
              className="h-20 sm:h-24 w-auto object-contain self-start"
            />
            <div className="bg-white p-2.5 self-start">
              <img
                src={BRAND.mascotEmblem}
                alt="Mules Epoxy Coatings Twin Mule Mascot Porter TX"
                className="h-20 sm:h-24 w-auto object-contain"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:text-right">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B7BEC5] mb-3">
              {BRAND.offerHighlight}
            </p>
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-white text-balance">
              Your Next Floor <span className="text-[#B5DB25]">Starts Here.</span>
            </h2>
            <div className="mt-6 flex flex-wrap lg:justify-end gap-8">
              <a
                href="/our-work#estimate-form"
                onClick={(e) => go(e, '/our-work', 'estimate-form')}
                className="mules-cta text-base text-[#B5DB25] hover:text-[#C9ED36]"
              >
                <span>Get Your Free On-Site Estimate</span>
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href={BRAND.phoneHref}
                className="mules-cta text-base text-white hover:text-[#B5DB25]"
              >
                <span>Call {BRAND.phoneDisplay}</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Navigation & verified Texas info */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-14 border-b border-[#262A2E]">
          <div className="md:col-span-5">
            <p className="font-display font-extrabold text-xl uppercase tracking-wide text-white mb-3">
              {BRAND.legalName}
            </p>
            <p className="text-sm leading-relaxed text-[#B7BEC5] max-w-md">
              Epoxy Concrete Coatings — Residential &amp; Commercial. Flake systems, metallic epoxy
              systems, and expansion joint solutions built for Texas garages, patios, driveways,
              and commercial spaces.
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#B5DB25]">
              {BRAND.slogan} · {BRAND.hashtag}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-display font-bold text-xs uppercase tracking-[0.14em] text-[#838B94] mb-4">
              Explore Pages
            </p>
            <ul className="space-y-3 text-sm font-medium text-[#D1D6DA]">
              <li>
                <a href="/" onClick={(e) => go(e, '/')} className="hover:text-[#B5DB25] transition-colors">
                  Home Overview
                </a>
              </li>
              <li>
                <a
                  href="/residential"
                  onClick={(e) => go(e, '/residential')}
                  className="hover:text-[#B5DB25] transition-colors"
                >
                  Residential Epoxy Flooring
                </a>
              </li>
              <li>
                <a
                  href="/commercial"
                  onClick={(e) => go(e, '/commercial')}
                  className="hover:text-[#B5DB25] transition-colors"
                >
                  Commercial Epoxy &amp; Concrete Coatings
                </a>
              </li>
              <li>
                <a
                  href="/our-work"
                  onClick={(e) => go(e, '/our-work')}
                  className="hover:text-[#B5DB25] transition-colors"
                >
                  Our Work, About &amp; Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-display font-bold text-xs uppercase tracking-[0.14em] text-[#838B94] mb-4">
              Direct Texas Contact
            </p>
            <div className="space-y-4 text-sm text-[#D1D6DA]">
              <a
                href={BRAND.phoneHref}
                className="flex items-center gap-3 font-display font-extrabold text-2xl text-white hover:text-[#B5DB25] transition-colors"
              >
                <Phone className="w-5 h-5 text-[#B5DB25] shrink-0" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
              <div className="flex items-start gap-3 text-[#B7BEC5]">
                <MapPin className="w-4 h-4 text-[#B5DB25] shrink-0 mt-1" />
                <span>Porter, TX · Serving Houston &amp; Surrounding Texas Areas</span>
              </div>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-[#D1D6DA] hover:text-[#B5DB25] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#B5DB25] shrink-0" />
                <span>Instagram {BRAND.handle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom baseline */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#838B94]">
          <p>© {new Date().getFullYear()} {BRAND.legalName}. All rights reserved.</p>
          <p>{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
