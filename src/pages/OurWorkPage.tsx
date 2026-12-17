import React from 'react';
import { ArrowRight, ExternalLink, Instagram, Phone } from 'lucide-react';
import { EstimateSection } from '../components/EstimateSection';
import { MediaFrame } from '../components/MediaFrame';
import { ASSETS, BRAND, INSTAGRAM_POSTS, type PageRoute } from '../data/brandData';

interface PageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const OurWorkPage: React.FC<PageProps> = () => {
  return (
    <div>
      {/* 1. HERO — OUR WORK & ABOUT */}
      <section className="relative min-h-[75vh] flex items-end bg-[#101113] text-white overflow-hidden">
        <div data-gsap="parallax" className="absolute inset-0">
          <img
            src={ASSETS.ourWork.heroGarageReal}
            alt="Authentic Mules Epoxy Coatings finished residential two-car flake garage floor"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#101113] via-[#101113]/60 to-black/45" />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 pt-36 pb-16 lg:pb-24">
          <p
            data-gsap="hero"
            className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#B5DB25] mb-4"
          >
            Our Work · About · Contact
          </p>
          <h1
            data-gsap="hero"
            className="font-display font-black text-5xl sm:text-7xl lg:text-[82px] uppercase tracking-[-0.02em] leading-[0.92] max-w-4xl text-balance"
          >
            Real Texas Concrete.{' '}
            <span className="text-[#B5DB25]">Verified Results.</span>
          </h1>
          <p
            data-gsap="hero"
            className="mt-6 text-base sm:text-xl leading-relaxed text-[#D1D6DA] max-w-2xl"
          >
            Explore authentic Mules Epoxy Coatings installations, verified Instagram dispatches,
            and request your free on-site estimate in Porter, Houston, and surrounding Texas areas.
          </p>
          <div data-gsap="hero" className="mt-10 flex flex-wrap gap-10">
            <a
              href="#estimate-form"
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

      {/* 2. BRAND IDENTITY & TEXAS COVERAGE (PURE WHITE) */}
      <section className="bg-white text-[#101113] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div data-gsap="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#545B63] mb-3">
                About {BRAND.legalName}
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight leading-[0.96] text-balance">
                Built In Porter.{' '}
                <span className="underline decoration-[#B5DB25] decoration-4 underline-offset-8">
                  Trusted Across Houston.
                </span>
              </h2>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#424850]">
                Based in the Porter &amp; Houston, Texas area, Mules Epoxy Coatings LLC (
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline decoration-[#B5DB25] underline-offset-4"
                >
                  {BRAND.handle}
                </a>
                ) specializes exclusively in residential and commercial epoxy concrete coatings —
                from custom residential garages and outdoor patios to commercial spaces and expansion
                joint solutions.
              </p>

              <div className="mt-8 pt-8 border-t border-[#D1D6DA] grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div>
                  <p className="font-display font-extrabold text-base uppercase text-[#101113]">
                    Service Coverage
                  </p>
                  <p className="text-[#545B63] mt-1">
                    Porter, TX · Houston &amp; Surrounding Texas Areas ({BRAND.hashtag})
                  </p>
                </div>
                <div>
                  <p className="font-display font-extrabold text-base uppercase text-[#101113]">
                    Verified Offerings
                  </p>
                  <p className="text-[#545B63] mt-1">
                    Free On-Site Estimates · Veteran &amp; Senior Discount
                  </p>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-8 items-center">
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-3 font-display font-black text-2xl text-[#101113] hover:text-[#4D6105]"
                >
                  <Phone className="w-6 h-6" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mules-cta text-sm sm:text-base text-[#101113] hover:text-[#4D6105]"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Follow {BRAND.handle}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <MediaFrame
                src={ASSETS.ourWork.brandShowcaseGraphic}
                alt="Official Mules Epoxy Coatings LLC promotional banner showing logo, 832-858-0083, Free On-Site Estimates, Garages, Patios, Commercial, Residential"
                className="aspect-[3/2]"
                label="Official Mules Epoxy Coatings Brand Showcase"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. VERIFIED INSTAGRAM SHOWCASE — ALL 4 POSTS (DEEP CHARCOAL) */}
      <section className="bg-[#191C1F] text-white py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div data-gsap="reveal" className="flex flex-wrap items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B5DB25] mb-3">
                Official @mulesepoxy Feed
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.95]">
                Verified Instagram Highlights.
              </h2>
            </div>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mules-cta text-sm sm:text-base text-[#B5DB25] hover:text-[#C9ED36]"
            >
              <span>Open @mulesepoxy on Instagram</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Open Asymmetric Editorial Grid — Zero Boxed Cards */}
          <div data-gsap="reveal" className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            {INSTAGRAM_POSTS.map((post, idx) => (
              <article
                key={post.id}
                className={`pb-10 border-b border-[#2F353C] ${idx % 2 === 1 ? 'md:mt-12' : ''}`}
              >
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View Instagram post ${post.title}`}
                  className="block group"
                >
                  <MediaFrame
                    src={post.image}
                    alt={`${post.title} — ${post.caption}`}
                    className="aspect-[4/4] sm:aspect-[5/4]"
                    imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </a>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B5DB25]">
                    {post.category}
                  </span>
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D1D6DA] hover:text-[#B5DB25]"
                  >
                    <span>View Post</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight text-white mt-2">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#B7BEC5]">
                  {post.caption}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CRAFTSMANSHIP QUALITY DETAIL (ICE GREY) */}
      <section className="bg-[#EDF0F2] text-[#101113] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div data-gsap="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <MediaFrame
                src={ASSETS.ourWork.edgeComparisonReal}
                alt="Close-up showing why poor edge prep fails on other companies' coatings vs Mules Epoxy attention to detail"
                className="aspect-[16/10]"
                label="Authentic Field Comparison · Why Thorough Edge Prep Matters"
              />
            </div>
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#545B63] mb-3">
                Inspection Standard
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight leading-[0.96] text-balance">
                Spot The Difference In Every Corner.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#424850]">
                Poor prep and rushed edge work leave uneven flake buildup and exposed concrete along
                stemwalls. Mules Epoxy Coatings finishes every board, corner, and joint cleanly.
              </p>
              <div className="mt-9">
                <a
                  href="#estimate-form"
                  className="mules-cta text-base text-[#101113] hover:text-[#4D6105]"
                >
                  <span>Your Next Floor Starts Here</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FULL ESTIMATE ENQUIRY FORM */}
      <EstimateSection id="estimate-form" dark={false} />
    </div>
  );
};
