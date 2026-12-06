import { useEffect } from 'react';
import Lenis from 'lenis';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { AboutSection } from './components/AboutSection';
import { LocationSection } from './components/LocationSection';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const section = document.querySelector(href) as HTMLElement | null;
      if (!section) return;

      event.preventDefault();
      lenis.scrollTo(section, { duration: 1.1 });
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    /* Warm Ivory (#EAD9C5) Outer Website Frame */
    <div className="min-h-screen bg-ivory p-2.5 sm:p-5 md:p-7 lg:p-10">
      <div className="mx-auto max-w-360 overflow-hidden shadow-[0_24px_70px_-24px_rgba(52,43,38,0.28)]">
        <main>
          <Hero />
          <MenuSection />
          <AboutSection />
          <LocationSection />
          <ContactFooter />
        </main>
      </div>
    </div>
  );
}

export default App;
