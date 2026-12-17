import React, { useEffect, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PAGE_META, type PageRoute } from './data/brandData';
import { CommercialPage } from './pages/CommercialPage';
import { HomePage } from './pages/HomePage';
import { OurWorkPage } from './pages/OurWorkPage';
import { ResidentialPage } from './pages/ResidentialPage';
import { initPageRevealAnimations } from './utils/gsapAnimations';

function normalizeRoute(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/residential') return '/residential';
  if (clean === '/commercial') return '/commercial';
  if (clean === '/our-work' || clean === '/contact' || clean === '/about') {
    return '/our-work';
  }
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    normalizeRoute(window.location.pathname),
  );
  const pageContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update dynamic document title and meta description per route
  useEffect(() => {
    const meta = PAGE_META[route];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
  }, [route]);

  // Trigger GSAP ScrollTrigger animations cleanly on route change
  useEffect(() => {
    const cleanup = initPageRevealAnimations(pageContainerRef.current);
    return cleanup;
  }, [route]);

  const handleNavigate = (targetRoute: PageRoute, hash?: string) => {
    const nextUrl = hash ? `${targetRoute}#${hash}` : targetRoute;
    if (targetRoute !== route) {
      window.history.pushState({}, '', nextUrl);
      setRoute(targetRoute);
      if (hash) {
        window.setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (hash) {
      window.history.replaceState({}, '', nextUrl);
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#101113]">
      <Navbar currentRoute={route} onNavigate={handleNavigate} />

      <main ref={pageContainerRef} className="flex-1">
        {route === '/' && <HomePage onNavigate={handleNavigate} />}
        {route === '/residential' && <ResidentialPage onNavigate={handleNavigate} />}
        {route === '/commercial' && <CommercialPage onNavigate={handleNavigate} />}
        {route === '/our-work' && <OurWorkPage onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
