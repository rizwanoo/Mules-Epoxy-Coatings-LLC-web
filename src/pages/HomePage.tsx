import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { EstimateSection } from '../components/EstimateSection';
import { MediaFrame } from '../components/MediaFrame';
import { ASSETS, BRAND, type PageRoute } from '../data/brandData';

interface PageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const HomePage: React.FC<PageProps> = ({ onNavigate }) => {
  const go = (e: React.MouseEvent, route: PageRoute, hash?: string) => {
    e.preventDefault();
    onNavigate(route, hash);
  };

  return (
    <div>
      {/* 1. FULL-BLEED CINEMATIC HERO */}
      <section className="relative min-h-[92vh] lg:min-h-screen flex items-end bg-[#101113] text-white overflow-hidden">
        <div data-gsap="parallax" className="absolute inset-0">
          <img
            src={ASSETS.home.heroConceptual}
            alt="Luxury two-car Texas garage with dark obsidian and silver metallic epoxy floor"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>
        {/* Measured scrim keeping floor reflections crisp while ensuring strong text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#101113] via-[#101113]/50 to-black/35" />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 pt-36 pb-16 lg:pb-24">
          <div className="max-w-4xl">
            <p
              data-gsap="hero"
              className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#D1D6DA] mb-5"
            >
              {BRAND.locationLabel} · {BRAND.hashtag}
            </p>
            <h1
              data-gsap="hero"
              className="font-display font-black text-5xl sm:text-7xl lg:text-[88px] uppercase tracking-[-0.02em] leading-[0.92] text-white text-balance"
            >
              Your Concrete.{' '}
              <span className="block text-[#B5DB25]">Our Canvas.</span>
              <span className="block">A Flawless Finish.</span>
            </h1>
            <p
              data-gsap="hero"
              className="mt-7 text-base sm:text-xl leading-relaxed text-[#D1D6DA] max-w-2xl"
            >
              Premium residential and commercial epoxy concrete coatings designed to transform
              ordinary concrete into exceptional flooring.
            </p>

            <div data-gsap="hero" className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5">
              <a
                href="/our-work#estimate-form"
                onClick={(e) => go(e, '/our-work', 'estimate-form')}
                className="mules-cta text-base sm:text-lg text-[#B5DB25] hover:text-[#C9ED36]"
              >
                <span>Get Your Free On-Site Estimate</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href="/our-work"
                onClick={(e) => go(e, '/our-work')}
                className="mules-cta text-base sm:text-lg text-white hover:text-[#B5DB25]"
              >
                <span>Explore Our Floor Transformations</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Unboxed bottom architectural metadata bar */}
          <div
            data-gsap="hero"
            className="mt-14 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#B7BEC5]"
          >
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-2 font-display font-extrabold text-base sm:text-lg text-white hover:text-[#B5DB25] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#B5DB25]" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-white">Free On-Site Estimates</span>
              <span aria-hidden="true">·</span>
              <span>Flake · Metallic · Expansion Joints</span>
            </div>
            <span className="text-xs text-[#838B94]">
              Hero Backdrop: Conceptual Architectural Visualization
            </span>
          </div>
        </div>
      </section>

      {/* 2. BRAND INTRODUCTION & MULES IDENTITY (PURE WHITE) */}
      <section className="bg-white text-[#101113] py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div data-gsap="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-5 mb-8">
                <img
                  src={BRAND.mascotEmblem}
                  alt="Mules Epoxy Coatings Porter TX Mule Mascot Emblem"
                  className="h-24 sm:h-28 w-auto object-contain"
                />
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#545B63]">
                  <p className="text-[#101113]">{BRAND.legalName}</p>
                  <p className="mt-1">Porter, Texas · {BRAND.handle}</p>
                </div>
              </div>

              <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.95] text-balance">
                Mule Tough.{' '}
                <span className="underline decoration-[#B5DB25] decoration-4 underline-offset-8">
                  Epoxy Strong.
                </span>
              </h2>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#424850] max-w-xl">
                {BRAND.officialBio} Serving homeowners and commercial property operators across
                Porter, Houston, and surrounding Texas areas with tailored flake, metallic, and
                expansion joint floor systems.
              </p>

              {/* Editorial 3-Step Process — Zero Boxes */}
              <div className="mt-10 border-t border-[#D1D6DA]">
                <div className="py-5 border-b border-[#D1D6DA] flex items-baseline gap-6">
                  <span className="font-display font-black text-2xl text-[#101113] tabular-nums">
                    01
                  </span>
                  <div>
                    <h3 className="font-display font-extrabold text-lg uppercase tracking-wide">
                      Consultation &amp; Design
                    </h3>
                    <p className="text-sm text-[#545B63] mt-1">
                      Free on-site slab inspection and finish selection tailored to your space.
                    </p>
                  </div>
                </div>
                <div className="py-5 border-b border-[#D1D6DA] flex items-baseline gap-6">
                  <span className="font-display font-black text-2xl text-[#101113] tabular-nums">
                    02
                  </span>
                  <div>
                    <h3 className="font-display font-extrabold text-lg uppercase tracking-wide">
                      Expert Application
                    </h3>
                    <p className="text-sm text-[#545B63] mt-1">
                      Thorough concrete preparation, clean front cuts, and coated stemwalls.
                    </p>
                  </div>
                </div>
                <div className="py-5 border-b border-[#D1D6DA] flex items-baseline gap-6">
                  <span className="font-display font-black text-2xl text-[#101113] tabular-nums">
                    03
                  </span>
                  <div>
                    <h3 className="font-display font-extrabold text-lg uppercase tracking-wide">
                      Final Review
                    </h3>
                    <p className="text-sm text-[#545B63] mt-1">
                      Detailed walkthrough verifying finish uniformity and crisp edge work.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <a
                  href="/our-work#estimate-form"
                  onClick={(e) => go(e, '/our-work', 'estimate-form')}
                  className="mules-cta text-base text-[#101113] hover:text-[#4D6105]"
                >
                  <span>Let&apos;s Transform Your Concrete</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <MediaFrame
                src={ASSETS.home.brandIntroPatioReal}
                alt="Authentic Mules Epoxy Coatings residential covered patio and outdoor living concrete transformation"
                className="aspect-[4/5]"
                label="Authentic Mules Epoxy Installation · Outdoor Covered Patio Flake System"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. RESIDENTIAL EPOXY FLOORING SHOWCASE (DEEP CHARCOAL) */}
      <section className="bg-[#191C1F] text-white py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div data-gsap="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <MediaFrame
                src={ASSETS.home.residentialGarageReal}
                alt="Completed Texas residential two-car garage coated in full-broadcast tan and charcoal flake epoxy by Mules Epoxy"
                className="aspect-[16/11]"
                label="Authentic Mules Epoxy Installation · Residential 2-Car Garage &amp; Stemwalls"
              />
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B5DB25] mb-4">
                Residential Epoxy Flooring
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.95] text-balance">
                Floors Built To{' '}
                <span className="text-[#B5DB25]">Make An Impression.</span>
              </h2>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#D1D6DA]">
                From two-car and three-car residential garages to covered patios and driveways,
                Mules Epoxy turns dusty bare slabs into seamless flake or liquid metallic surfaces
                engineered for everyday Texas living.
              </p>

              <div className="mt-8 pt-6 border-t border-white/10 space-y-2 text-sm text-[#B7BEC5]">
                <p>Full-Broadcast Decorative Flake Systems</p>
                <p>Custom High-Gloss Metallic Epoxy Floors</p>
                <p>Garages · Patios · Porches · Driveways</p>
              </div>

              <div className="mt-10 flex flex-wrap gap-8">
                <a
                  href="/residential"
                  onClick={(e) => go(e, '/residential')}
                  className="mules-cta text-base text-[#B5DB25] hover:text-[#C9ED36]"
                >
                  <span>Upgrade Your Garage Floor Today</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMMERCIAL EPOXY & CONCRETE COATINGS (COOL WHITE) */}
      <section className="bg-[#F6F7F7] text-[#101113] py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div data-gsap="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#545B63] mb-4">
                Commercial &amp; Concrete Coatings
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.95] text-balance">
                Commercial Spaces &amp;{' '}
                <span className="underline decoration-[#B5DB25] decoration-4 underline-offset-8">
                  Steel Bays.
                </span>
              </h2>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#424850]">
                From commercial work bays and steel-framed shops to retail concrete floors and
                expansion joint systems, we deliver clean, professional concrete coatings built for
                working Texas environments.
              </p>

              <div className="mt-10 flex flex-wrap gap-8">
                <a
                  href="/commercial"
                  onClick={(e) => go(e, '/commercial')}
                  className="mules-cta text-base text-[#101113] hover:text-[#4D6105]"
                >
                  <span>Discover Premium Concrete Coatings</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <MediaFrame
                src={ASSETS.home.commercialBayReal}
                alt="Authentic Mules Epoxy Coatings commercial steel shop bay floor installation"
                className="aspect-[16/11]"
                label="Authentic Mules Epoxy Installation · Commercial &amp; Shop Bay Coating"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. BEFORE & AFTER TRANSFORMATION + SIGNATURE FRONT CUT (PREMIUM BLACK) */}
      <section className="bg-[#101113] text-white py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div data-gsap="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B5DB25] mb-3">
                Concrete Transformation
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.95] text-balance">
                Bring Your Garage{' '}
                <span className="text-[#B5DB25]">Back To Life.</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-sm text-[#B7BEC5]">
                Interactive comparison below illustrates raw weathered concrete versus a
                full-broadcast decorative flake floor (Conceptual Visualization).
              </p>
            </div>
          </div>

          <div data-gsap="reveal">
            <BeforeAfterSlider
              beforeSrc={ASSETS.home.beforeBareConcreteConceptual}
              beforeAlt="Conceptual bare cracked and oil-stained residential concrete garage floor before coating"
              afterSrc={ASSETS.home.afterFlakeGarageConceptual}
              afterAlt="Conceptual luxury residential three-car garage finished in granite flake epoxy"
            />
          </div>

          {/* Authentic Mules Clean Front Cut Detail */}
          <div
            data-gsap="reveal"
            className="mt-20 pt-16 border-t border-[#262A2E] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
          >
            <div className="lg:col-span-6">
              <MediaFrame
                src={ASSETS.home.cleanCutDetailReal}
                alt="Authentic Mules Epoxy signature clean front cut at concrete garage threshold"
                className="aspect-[4/3]"
                label="Authentic Mules Epoxy Detail · Signature Clean Front Cut"
              />
            </div>
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B5DB25] mb-4">
                Verified Workmanship
              </p>
              <h3 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight leading-[0.98]">
                Every Edge, Stemwall &amp; Threshold Cut Clean.
              </h3>
              <p className="mt-5 text-base leading-relaxed text-[#B7BEC5] max-w-xl">
                Great epoxy flooring shows up at the edges. Mules Epoxy Coatings gives full
                attention to front apron cuts, vertical garage stemwalls, and expansion joints so the
                transition into your driveway looks crisp from every angle.
              </p>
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

      {/* 6. WHY CHOOSE MULES EPOXY — EDITORIAL LIST (ICE GREY) */}
      <section className="bg-[#EDF0F2] text-[#101113] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div data-gsap="reveal" className="max-w-3xl mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#545B63] mb-3">
              Why Texas Chooses Mules
            </p>
            <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight leading-[0.96] text-balance">
              Straightforward Craft. Zero Shortcuts.
            </h2>
          </div>

          <div data-gsap="reveal" className="border-t border-[#C4CCD2]">
            {[
              {
                num: '01',
                title: 'Free On-Site Estimates',
                detail:
                  'We inspect your slab in person, measure square footage accurately, and walk through flake or metallic samples before work begins.',
              },
              {
                num: '02',
                title: 'Specialized Flake, Metallic & Expansion Joint Systems',
                detail:
                  'Dedicated residential and commercial coating systems engineered for garages, patios, driveways, and commercial concrete.',
              },
              {
                num: '03',
                title: 'Veteran & Senior Discount',
                detail:
                  'Proudly offering dedicated Veteran and Senior discounts across our Porter, Houston, and surrounding Texas service area.',
              },
              {
                num: '04',
                title: 'Porter, Houston & Surrounding Texas Coverage',
                detail:
                  'Local Texas crew operating wrapped Mules service rigs directly to your home or commercial property — call 832-858-0083.',
              },
            ].map((item) => (
              <div
                key={item.num}
                className="py-8 border-b border-[#C4CCD2] grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
              >
                <span className="md:col-span-2 font-display font-black text-3xl text-[#101113] tabular-nums">
                  {item.num}
                </span>
                <h3 className="md:col-span-4 font-display font-extrabold text-xl sm:text-2xl uppercase tracking-tight">
                  {item.title}
                </h3>
                <p className="md:col-span-6 text-sm sm:text-base leading-relaxed text-[#424850]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div data-gsap="reveal" className="mt-12 flex flex-wrap items-center gap-10">
            <a
              href={BRAND.phoneHref}
              className="mules-cta text-base sm:text-lg text-[#101113] hover:text-[#4D6105]"
            >
              <span>Call Mules Epoxy Now: {BRAND.phoneDisplay}</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* 7. FREE ON-SITE ESTIMATE FORM */}
      <EstimateSection id="home-estimate" dark={false} />
    </div>
  );
};
