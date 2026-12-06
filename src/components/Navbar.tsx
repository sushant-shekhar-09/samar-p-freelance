import { useState, useEffect } from 'react';
import { restaurantConfig } from '../data/restaurant';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { brand, navigation } = restaurantConfig;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const allLinks = [...navigation.centerLinks, navigation.rightLink];

  return (
    <header className="relative z-40 w-full">
      <nav
        aria-label="Primary navigation"
        className="nav-bar flex items-center justify-between px-5 py-5 sm:px-8 sm:py-6 lg:px-12 lg:py-7"
      >
        {/* Left: Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-xs font-semibold tracking-[0.28em] text-cream uppercase transition-opacity duration-300 hover:opacity-75 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-cream sm:text-[13px]"
        >
          {brand.shortName}
        </a>

        {/* Centre: Navigation Links (Desktop & Tablet) */}
        <ul className="nav-desktop-links hidden items-center gap-7 md:flex lg:gap-11">
          {navigation.centerLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-[11px] font-medium tracking-[0.24em] text-cream/95 uppercase transition-colors duration-300 hover:text-ivory focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-cream sm:text-xs"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Contact Link (Desktop & Tablet) */}
        <div className="nav-desktop-contact hidden md:block">
          <a
            href={navigation.rightLink.href}
            className="text-[11px] font-medium tracking-[0.24em] text-cream/95 uppercase transition-colors duration-300 hover:text-sandstone focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-cream sm:text-xs"
          >
            {navigation.rightLink.label}
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="nav-mobile-trigger text-xs font-medium tracking-[0.22em] text-cream uppercase transition-opacity duration-200 hover:opacity-75 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-cream md:hidden"
        >
          {mobileMenuOpen ? 'CLOSE' : 'MENU'}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="nav-mobile-drawer absolute inset-x-0 top-full z-50 border-t border-sandstone/20 bg-espresso/98 px-6 py-7 backdrop-blur-sm md:hidden"
        >
          <ul className="flex flex-col gap-5">
            {allLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block font-display text-sm font-medium tracking-[0.24em] text-cream/95 uppercase transition-colors duration-200 hover:text-sandstone"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
