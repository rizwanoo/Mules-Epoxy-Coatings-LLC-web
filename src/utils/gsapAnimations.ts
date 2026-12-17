import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initPageRevealAnimations(container: HTMLElement | null) {
  if (!container) return () => {};

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    const heroTargets = container.querySelectorAll<HTMLElement>('[data-gsap="hero"]');
    if (heroTargets.length > 0) {
      gsap.fromTo(
        heroTargets,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
      );
    }

    const revealTargets = container.querySelectorAll<HTMLElement>('[data-gsap="reveal"]');
    revealTargets.forEach((el) => {
      gsap.fromTo(
        el,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        },
      );
    });

    const parallaxTargets = container.querySelectorAll<HTMLElement>('[data-gsap="parallax"]');
    parallaxTargets.forEach((el) => {
      gsap.to(el, {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    });
  }, container);

  return () => {
    ctx.revert();
  };
}
