import React from 'react';
import { ArrowRight } from 'lucide-react';
import { EstimateSection } from '../components/EstimateSection';
import { MediaFrame } from '../components/MediaFrame';
import { ASSETS, BRAND, type PageRoute } from '../data/brandData';

interface PageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const ResidentialPage: React.FC<PageProps> = ({ onNavigate }) => {
  const go = (e: React.MouseEvent, route: PageRoute, hash?: string) => {
    e.preventDefault();
    onNavigate(route, hash);
  };

  return (
    <div>
      {/* 1. AUTHENTIC RESIDENTIAL GARAGE HERO */}
      <section className="relative min-h-[82vh] flex items-end bg-[#101113] text-white overflow-hidden">
        <div data-gsap="parallax" className="absolute inset-0">
          <img
            src={ASSETS.residential.heroGarageReal}
            alt="Authentic Mules Epoxy Coatings multi-bay Texas residential garage floor"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#101113] via-[#101113]/55 to-black/40" />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 pt-36 pb-16 lg:pb-24">
          <p
            data-gsap="hero"
            className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#B5DB25] mb-4"
          >
            Residential Epoxy Flooring · {BRAND.locationLabel}
          </p>
          <h1
            data-gsap="hero"
            className="font-display font-black text-5xl sm:text-7xl lg:text-[82px] uppercase tracking-[-0.02em] leading-[0.92] max-w-4xl text-balance"
          >
            Transform Your{' '}
            <span className="text-[#B5DB25]">Garage Today.</span>
          </h1>
          <p
            data-gsap="hero"
            className="mt-6 text-base sm:text-xl leading-relaxed text-[#D1D6DA] max-w-2xl"
          >
            Genuine Texas two-car garages, three-car bays, covered patios, and stone porches coated
            with Mules Epoxy Coatings&apos; verified Flake and Metallic systems.
          </p>
          <div data-gsap="hero" className="mt-10 flex flex-wrap gap-10">
            <a
              href="/our-work#estimate-form"
              onClick={(e) => go(e, '/our-work', 'estimate-form')}
              className="mules-cta text-base sm:text-lg text-[#B5DB25] hover:text-[#C9ED36]"
            >
              <span>Get Your Free On-Site Estimate</span>
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href={BRAND.phoneHref}
              className="mules-cta text-base sm:text-lg text-white hover:text-[#B5DB25]"
            >
              <span>Call {BRAND.phoneDisplay}</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. METALLIC EPOXY SYSTEMS (PREMIUM BLACK) */}
      <section id="metallic-epoxy" className="bg-[#101113] text-white py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div data-gsap="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B5DB25] mb-3">
                Metallic Epoxy Systems
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.95] text-balance">
                Liquid Mineral Depth.{' '}
                <span className="text-[#B5DB25]">Mirror Gloss Finish.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base leading-relaxed text-[#B7BEC5]">
                Every metallic epoxy floor is hand-worked on site for one-of-a-kind movement,
                high-gloss depth, and seamless residential drama.
              </p>
            </div>
          </div>

          <div data-gsap="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <MediaFrame
                src={ASSETS.residential.metallicReal}
                alt="Authentic Mules Epoxy Coatings charcoal and silver swirling metallic garage floor installation"
                className="aspect-[16/10]"
                label="Authentic Mules Epoxy Installation · High-Gloss Silver & Charcoal Metallic Floor"
              />
            </div>
            <div className="lg:col-span-5">
              <MediaFrame
                src={ASSETS.residential.metallicConceptual}
                alt="Architectural close-up of mirror-gloss obsidian and titanium metallic epoxy floor reflections"
                className="aspect-[16/10]"
                label="Metallic Surface Reflection Study"
                isConceptual
              />
              <div className="mt-8">
                <a
                  href="/our-work#estimate-form"
                  onClick={(e) => go(e, '/our-work', 'estimate-form')}
                  className="mules-cta text-base text-[#B5DB25] hover:text-[#C9ED36]"
                >
                  <span>Make Your Floor Stand Out</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PATIOS, PORCHES & OUTDOOR LIVING (PURE WHITE) */}
      <section id="patios-porches" className="bg-white text-[#101113] py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div data-gsap="reveal" className="max-w-3xl mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#545B63] mb-3">
              Patios, Porches &amp; Exterior Concrete
            </p>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.95] text-balance">
              Outdoor Spaces Built For{' '}
              <span className="underline decoration-[#B5DB25] decoration-4 underline-offset-8">
                Texas Weather.
              </span>
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#424850]">
              From front entry porches with natural limestone facades to expansive backyard covered
              patios, our decorative flake coatings add texture, slip-resistant grip, and cohesive
              curb appeal.
            </p>
          </div>

          <div data-gsap="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6">
              <MediaFrame
                src={ASSETS.residential.patioReal}
                alt="Authentic Mules Epoxy Coatings sandstone flake coating on Texas brick-column covered patio"
                className="aspect-[4/3]"
                label="Authentic Mules Epoxy Installation · Brick-Column Covered Patio"
              />
            </div>
            <div className="lg:col-span-6 lg:mt-14">
              <MediaFrame
                src={ASSETS.residential.stonePorchReal}
                alt="Authentic Mules Epoxy Coatings warm flake finish on Texas stone-front residential porch"
                className="aspect-[4/3]"
                label="Authentic Mules Epoxy Installation · Ranch Entry Porch Flake System"
              />
            </div>
          </div>

          <div data-gsap="reveal" className="mt-12">
            <a
              href="/our-work#estimate-form"
              onClick={(e) => go(e, '/our-work', 'estimate-form')}
              className="mules-cta text-base text-[#101113] hover:text-[#4D6105]"
            >
              <span>Transform Your Patio Or Porch</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* 4. STEMWALLS, SIDEBOARDS & PRECISION DETAIL (DEEP CHARCOAL) */}
      <section id="craftsmanship" className="bg-[#191C1F] text-white py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div data-gsap="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B5DB25] mb-3">
                Detail &amp; Edge Craftsmanship
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight leading-[0.96] text-balance">
                Our Sideboards Are Taken Care With Attention Too.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#D1D6DA]">
                Inspect the difference up close: vertical garage stemwalls and sideboards are
                prepped, broadcast cleanly to full coverage, and sealed seamlessly alongside the
                main floor slab — with our Mules rig parked right outside on site.
              </p>
              <div className="mt-10">
                <a
                  href="/our-work#estimate-form"
                  onClick={(e) => go(e, '/our-work', 'estimate-form')}
                  className="mules-cta text-base text-[#B5DB25] hover:text-[#C9ED36]"
                >
                  <span>Bring Your Garage Back To Life</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <MediaFrame
                src={ASSETS.residential.sideboardReal}
                alt="Authentic Mules Epoxy Coatings coated garage sideboard with wrapped trailer rig visible in driveway"
                className="aspect-[4/3]"
                label="Authentic On-Site Photo · Sideboard &amp; Mules Trailer"
              />
              <MediaFrame
                src={ASSETS.residential.stemwallReal}
                alt="Close-up of Mules Epoxy Coatings crisp vertical stemwall flake finish"
                className="aspect-[4/3]"
                label="Authentic Detail · Vertical Stemwall Finish"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. COMPLETED TWO-CAR GARAGE TRANSFORMATIONS (COOL WHITE) */}
      <section id="garage-epoxy" className="bg-[#F6F7F7] text-[#101113] py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div data-gsap="reveal" className="flex flex-wrap items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#545B63] mb-3">
                Verified Residential Garages
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight leading-[0.96]">
                Finished Two-Car Bays Across Texas.
              </h2>
            </div>
            <a
              href="/our-work#estimate-form"
              onClick={(e) => go(e, '/our-work', 'estimate-form')}
              className="mules-cta text-base text-[#101113] hover:text-[#4D6105]"
            >
              <span>Transform Your Garage Today</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          <div data-gsap="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6">
              <MediaFrame
                src={ASSETS.residential.twoCarBayReal}
                alt="Authentic Mules Epoxy Coatings two-car residential garage in silver-grey flake"
                className="aspect-[4/3]"
                label="Authentic Mules Epoxy Installation · Silver Granite Flake Two-Car Garage"
              />
            </div>
            <div className="lg:col-span-6">
              <MediaFrame
                src={ASSETS.residential.apronGarageReal}
                alt="Authentic Mules Epoxy Coatings three-car residential garage with crisp concrete apron transition"
                className="aspect-[4/3]"
                label="Authentic Mules Epoxy Installation · Charcoal Slate Multi-Bay Garage"
              />
            </div>
          </div>
        </div>
      </section>

      <EstimateSection id="residential-estimate" dark />
    </div>
  );
};
