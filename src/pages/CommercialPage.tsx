import React from 'react';
import { ArrowRight } from 'lucide-react';
import { EstimateSection } from '../components/EstimateSection';
import { MediaFrame } from '../components/MediaFrame';
import { ASSETS, BRAND, type PageRoute } from '../data/brandData';

interface PageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const CommercialPage: React.FC<PageProps> = ({ onNavigate }) => {
  const go = (e: React.MouseEvent, route: PageRoute, hash?: string) => {
    e.preventDefault();
    onNavigate(route, hash);
  };

  return (
    <div>
      {/* 1. COMMERCIAL ARCHITECTURAL HERO */}
      <section className="relative min-h-[82vh] flex items-end bg-[#101113] text-white overflow-hidden">
        <div data-gsap="parallax" className="absolute inset-0">
          <img
            src={ASSETS.commercial.heroShowroomConceptual}
            alt="Modern Texas commercial showroom with seamless steel-grey epoxy floor and expansion joints"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#101113] via-[#101113]/55 to-black/35" />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 pt-36 pb-16 lg:pb-24">
          <p
            data-gsap="hero"
            className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#B5DB25] mb-4"
          >
            Commercial Epoxy &amp; Concrete Coatings · Texas
          </p>
          <h1
            data-gsap="hero"
            className="font-display font-black text-5xl sm:text-7xl lg:text-[82px] uppercase tracking-[-0.02em] leading-[0.92] max-w-4xl text-balance"
          >
            Commercial Floors{' '}
            <span className="text-[#B5DB25]">Built For Work.</span>
          </h1>
          <p
            data-gsap="hero"
            className="mt-6 text-base sm:text-xl leading-relaxed text-[#D1D6DA] max-w-2xl"
          >
            Professional commercial epoxy flooring, steel work bays, and expansion joint systems
            across Porter, Houston, and surrounding Texas business corridors.
          </p>
          <div data-gsap="hero" className="mt-10 flex flex-wrap items-center justify-between gap-8">
            <div className="flex flex-wrap gap-10">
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
            <span className="text-xs text-[#838B94]">
              Backdrop: Conceptual Architectural Visualization
            </span>
          </div>
        </div>
      </section>

      {/* 2. COMMERCIAL BAYS & CONCRETE COATINGS (PURE WHITE) */}
      <section id="commercial-epoxy" className="bg-white text-[#101113] py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div data-gsap="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#545B63] mb-3">
                Commercial Epoxy &amp; Shops
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight leading-[0.95] text-balance">
                Clean Concrete Surfaces For{' '}
                <span className="underline decoration-[#B5DB25] decoration-4 underline-offset-8">
                  Active Facilities.
                </span>
              </h2>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#424850]">
                Whether outfitting a commercial service bay, showroom, or multi-door workshop,
                Mules Epoxy Coatings delivers uniform, bright, easy-to-maintain flake and metallic
                concrete coatings tailored to your layout.
              </p>
              <div className="mt-10">
                <a
                  href="/our-work#estimate-form"
                  onClick={(e) => go(e, '/our-work', 'estimate-form')}
                  className="mules-cta text-base text-[#101113] hover:text-[#4D6105]"
                >
                  <span>Discover Premium Concrete Coatings</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <MediaFrame
                src={ASSETS.commercial.commercialBayReal}
                alt="Authentic Mules Epoxy Coatings large bay interior finished in cool slate flake epoxy"
                className="aspect-[4/3]"
                label="Authentic Mules Epoxy Installation · Full-Bay Slate Coating"
              />
              <MediaFrame
                src={ASSETS.commercial.slabPrepReal}
                alt="Authentic Mules Epoxy Coatings clean threshold transition from raw apron concrete into coated bay"
                className="aspect-[4/3]"
                label="Authentic Mules Epoxy Installation · Clean Threshold Transition"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXPANSION JOINT SYSTEMS (PREMIUM BLACK) */}
      <section id="expansion-joints" className="bg-[#101113] text-white py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div data-gsap="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <MediaFrame
                src={ASSETS.commercial.expansionJointReal}
                alt="Authentic Mules Epoxy Coatings concrete expansion joint work on wide Texas concrete slab"
                className="aspect-[16/11]"
                label="Authentic Mules Epoxy Project · Expansion Joint System"
              />
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B5DB25] mb-3">
                Expansion Joint Systems
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.95] text-balance">
                Concrete Movement Managed{' '}
                <span className="text-[#B5DB25]">The Right Way.</span>
              </h2>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#D1D6DA]">
                Large commercial slabs and long driveways expand and contract with Texas heat.
                Mules Epoxy Coatings provides dedicated expansion joint solutions designed to
                handle slab movement cleanly and help protect edges from chipping and cracking.
              </p>
              <div className="mt-10">
                <a
                  href="/our-work#estimate-form"
                  onClick={(e) => go(e, '/our-work', 'estimate-form')}
                  className="mules-cta text-base text-[#B5DB25] hover:text-[#C9ED36]"
                >
                  <span>Let&apos;s Transform Your Concrete</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MOBILE RIGS & TEXAS JOBSITE READINESS (ICE GREY) */}
      <section id="concrete-coatings" className="bg-[#EDF0F2] text-[#101113] py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div data-gsap="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#545B63] mb-3">
                On-Site Fleet &amp; Equipment
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight leading-[0.96] text-balance">
                Equipped &amp; Rolling Across Houston &amp; Porter.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <a
                href={BRAND.phoneHref}
                className="mules-cta text-base text-[#101113] hover:text-[#4D6105]"
              >
                <span>Call Mules Epoxy Now: {BRAND.phoneDisplay}</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div data-gsap="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <MediaFrame
                src={ASSETS.commercial.trailerRigReal}
                alt="Authentic Mules Epoxy Coatings open work trailer on site displaying Flake, Metallic, Expansion Joints, Free On-Site Estimates, and 832-858-0083"
                className="aspect-[3/4]"
                label="Verified Instagram Post (@mulesepoxy) · On-Site Trailer Rig"
              />
            </div>
            <div className="lg:col-span-7">
              <MediaFrame
                src={ASSETS.commercial.fleetOnSiteReal}
                alt="Authentic Mules Epoxy Coatings wrapped white pickup truck and black/neon-lime trailer across Houston commercial parking lot"
                className="aspect-[16/10]"
                label="Verified Instagram Post (@mulesepoxy) · Wrapped Mules Service Fleet"
              />
              <div className="mt-10 pt-8 border-t border-[#C4CCD2] grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <p className="font-display font-extrabold text-xl uppercase">Flake Systems</p>
                  <p className="text-sm text-[#545B63] mt-1">
                    Full-coverage commercial &amp; residential concrete coatings.
                  </p>
                </div>
                <div>
                  <p className="font-display font-extrabold text-xl uppercase">Metallic Systems</p>
                  <p className="text-sm text-[#545B63] mt-1">
                    Seamless architectural gloss for showrooms and studios.
                  </p>
                </div>
                <div>
                  <p className="font-display font-extrabold text-xl uppercase">Expansion Joints</p>
                  <p className="text-sm text-[#545B63] mt-1">
                    Concrete movement joints filled and finished cleanly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EstimateSection id="commercial-estimate" dark={false} />
    </div>
  );
};
