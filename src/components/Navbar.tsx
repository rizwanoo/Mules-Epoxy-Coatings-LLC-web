import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { BRAND, type PageRoute } from '../data/brandData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'residential' | 'commercial' | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [currentRoute]);

  const openDropdown = (menu: 'residential' | 'commercial') => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenu(menu);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 180);
  };

  const navLinkColor = scrolled
    ? 'text-[#101113] hover:text-[#191C1F]'
    : 'text-white hover:text-[#C9ED36]';

  const handleLink = (e: React.MouseEvent, route: PageRoute, hash?: string) => {
    e.preventDefault();
    setOpenMenu(null);
    setMobileOpen(false);
    onNavigate(route, hash);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#D1D6DA] text-[#101113] shadow-sm'
          : 'bg-gradient-to-b from-black/75 via-black/40 to-transparent text-white'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-4 lg:gap-8 h-20 lg:h-24">
          {/* Zone 1: Extra-Large & Prominent Original Brand Logo + Mascot Emblem */}
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            aria-label="Mules Epoxy Coatings LLC — Home"
            className="flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-[#B5DB25]"
          >
            <img
              src={BRAND.logoPrimary}
              alt="Mules Epoxy Coatings LLC Logo"
              className="h-12 sm:h-14 lg:h-[72px] w-auto object-contain block"
            />
            <img
              src={BRAND.mascotEmblem}
              alt="Mules Epoxy Coatings Porter TX Mule Mascot"
              className={`hidden sm:block h-11 lg:h-14 w-auto object-contain transition-all duration-300 ${
                scrolled ? '' : 'bg-white/90 p-1'
              }`}
            />
          </a>

          {/* Zone 2: Single-Line Navigation Links with Gap-Free Dropdown Menus */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-7 text-xs font-bold uppercase tracking-[0.09em]"
          >
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              data-active={currentRoute === '/'}
              className={`mules-nav-link whitespace-nowrap shrink-0 transition-colors ${navLinkColor}`}
            >
              Home
            </a>

            {/* Residential Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => openDropdown('residential')}
              onMouseLeave={scheduleCloseDropdown}
            >
              <a
                href="/residential"
                onClick={(e) => handleLink(e, '/residential')}
                onFocus={() => openDropdown('residential')}
                data-active={currentRoute === '/residential'}
                aria-expanded={openMenu === 'residential'}
                className={`mules-nav-link whitespace-nowrap shrink-0 transition-colors ${navLinkColor}`}
              >
                Residential
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === 'residential' ? 'rotate-180' : ''
                  }`}
                />
              </a>

              {openMenu === 'residential' && (
                <div
                  onMouseEnter={() => openDropdown('residential')}
                  onMouseLeave={scheduleCloseDropdown}
                  className="absolute left-0 top-full pt-2 w-64 z-50"
                >
                  <div className="bg-[#101113] border border-[#2C3136] py-3 px-5 shadow-2xl">
                    <a
                      href="/residential#garage-epoxy"
                      onClick={(e) => handleLink(e, '/residential', 'garage-epoxy')}
                      className="block py-2 text-xs font-semibold tracking-wide text-white hover:text-[#B5DB25] transition-colors whitespace-nowrap"
                    >
                      Garage Epoxy Flooring
                    </a>
                    <a
                      href="/residential#metallic-epoxy"
                      onClick={(e) => handleLink(e, '/residential', 'metallic-epoxy')}
                      className="block py-2 text-xs font-semibold tracking-wide text-white hover:text-[#B5DB25] transition-colors whitespace-nowrap"
                    >
                      Metallic Epoxy Systems
                    </a>
                    <a
                      href="/residential#patios-porches"
                      onClick={(e) => handleLink(e, '/residential', 'patios-porches')}
                      className="block py-2 text-xs font-semibold tracking-wide text-white hover:text-[#B5DB25] transition-colors whitespace-nowrap"
                    >
                      Patios, Porches & Driveways
                    </a>
                    <a
                      href="/residential#craftsmanship"
                      onClick={(e) => handleLink(e, '/residential', 'craftsmanship')}
                      className="block py-2 text-xs font-semibold tracking-wide text-white hover:text-[#B5DB25] transition-colors whitespace-nowrap"
                    >
                      Clean Front Cuts & Stemwalls
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Commercial Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => openDropdown('commercial')}
              onMouseLeave={scheduleCloseDropdown}
            >
              <a
                href="/commercial"
                onClick={(e) => handleLink(e, '/commercial')}
                onFocus={() => openDropdown('commercial')}
                data-active={currentRoute === '/commercial'}
                aria-expanded={openMenu === 'commercial'}
                className={`mules-nav-link whitespace-nowrap shrink-0 transition-colors ${navLinkColor}`}
              >
                Commercial
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === 'commercial' ? 'rotate-180' : ''
                  }`}
                />
              </a>

              {openMenu === 'commercial' && (
                <div
                  onMouseEnter={() => openDropdown('commercial')}
                  onMouseLeave={scheduleCloseDropdown}
                  className="absolute left-0 top-full pt-2 w-64 z-50"
                >
                  <div className="bg-[#101113] border border-[#2C3136] py-3 px-5 shadow-2xl">
                    <a
                      href="/commercial#commercial-epoxy"
                      onClick={(e) => handleLink(e, '/commercial', 'commercial-epoxy')}
                      className="block py-2 text-xs font-semibold tracking-wide text-white hover:text-[#B5DB25] transition-colors whitespace-nowrap"
                    >
                      Commercial Epoxy Flooring
                    </a>
                    <a
                      href="/commercial#concrete-coatings"
                      onClick={(e) => handleLink(e, '/commercial', 'concrete-coatings')}
                      className="block py-2 text-xs font-semibold tracking-wide text-white hover:text-[#B5DB25] transition-colors whitespace-nowrap"
                    >
                      Industrial Bays & Shops
                    </a>
                    <a
                      href="/commercial#expansion-joints"
                      onClick={(e) => handleLink(e, '/commercial', 'expansion-joints')}
                      className="block py-2 text-xs font-semibold tracking-wide text-white hover:text-[#B5DB25] transition-colors whitespace-nowrap"
                    >
                      Expansion Joint Systems
                    </a>
                  </div>
                </div>
              )}
            </div>

            <a
              href="/our-work"
              onClick={(e) => handleLink(e, '/our-work')}
              data-active={currentRoute === '/our-work'}
              className={`mules-nav-link whitespace-nowrap shrink-0 transition-colors ${navLinkColor}`}
            >
              Our Work
            </a>

            <a
              href="/our-work#estimate-form"
              onClick={(e) => handleLink(e, '/our-work', 'estimate-form')}
              className={`mules-nav-link whitespace-nowrap shrink-0 transition-colors ${navLinkColor}`}
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: Single Primary Borderless Action */}
          <div className="flex items-center gap-4 shrink-0">
            <a
              href="/our-work#estimate-form"
              onClick={(e) => handleLink(e, '/our-work', 'estimate-form')}
              className={`hidden md:inline-flex mules-cta text-xs sm:text-sm whitespace-nowrap shrink-0 ${
                scrolled ? 'text-[#101113] hover:text-[#4D6105]' : 'text-[#B5DB25] hover:text-[#C9ED36]'
              }`}
            >
              <span>Get a Free Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`lg:hidden p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors ${
                scrolled ? 'text-[#101113]' : 'text-white'
              }`}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#101113] text-white border-t border-[#262A2E] px-6 py-8">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="font-display font-extrabold text-2xl uppercase tracking-wide text-white hover:text-[#B5DB25]"
            >
              Home
            </a>
            <a
              href="/residential"
              onClick={(e) => handleLink(e, '/residential')}
              className="font-display font-extrabold text-2xl uppercase tracking-wide text-white hover:text-[#B5DB25]"
            >
              Residential Epoxy
            </a>
            <a
              href="/commercial"
              onClick={(e) => handleLink(e, '/commercial')}
              className="font-display font-extrabold text-2xl uppercase tracking-wide text-white hover:text-[#B5DB25]"
            >
              Commercial Epoxy
            </a>
            <a
              href="/our-work"
              onClick={(e) => handleLink(e, '/our-work')}
              className="font-display font-extrabold text-2xl uppercase tracking-wide text-white hover:text-[#B5DB25]"
            >
              Our Work & About
            </a>
            <a
              href="/our-work#estimate-form"
              onClick={(e) => handleLink(e, '/our-work', 'estimate-form')}
              className="font-display font-extrabold text-2xl uppercase tracking-wide text-[#B5DB25]"
            >
              Free On-Site Estimate →
            </a>

            <div className="pt-5 mt-2 border-t border-[#262A2E] flex flex-col gap-3">
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-3 font-display font-extrabold text-xl text-white hover:text-[#B5DB25]"
              >
                <Phone className="w-5 h-5 text-[#B5DB25]" />
                <span>Call Now: {BRAND.phoneDisplay}</span>
              </a>
              <p className="text-xs text-[#B7BEC5]">{BRAND.locationLabel}</p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
