import { restaurantConfig } from '../data/restaurant';
import { Navbar } from './Navbar';

export function Hero() {
  const { brand } = restaurantConfig;

  return (
    <section
      id="home"
      aria-label="Samar Punjabi Hero"
      className="relative flex min-h-[84vh] flex-col justify-between overflow-hidden bg-espresso md:min-h-[88vh] lg:h-[89vh]"
    >
      {/* Layer 5: Top Navigation */}
      <Navbar />

      {/* Central Hero Stage */}
      <div className="relative flex flex-1 flex-col justify-between px-4 pb-7 pt-2 sm:px-8 sm:pb-10 lg:px-12 lg:pb-11">
        {/* Layer 2: Oversized Typography (Positioned slightly above the platter) */}
        <div
          aria-hidden="false"
          className="pointer-events-none relative z-10 mt-1 flex w-full flex-col items-center justify-center text-center select-none sm:mt-2 md:mt-3 lg:mt-4"
        >
          <h1 className="w-full font-display font-extrabold uppercase">
            <span className="block text-[clamp(3.4rem,13vw,10.8rem)] leading-[0.86] tracking-[0.06em] text-cream sm:tracking-[0.08em]">
              {brand.primaryTitle}
            </span>
            <span className="mt-1.5 block text-[clamp(2.3rem,8.8vw,7.4rem)] leading-[0.9] tracking-[0.12em] text-ivory/92 sm:mt-2 sm:tracking-[0.14em]">
              {brand.secondaryTitle}
            </span>
          </h1>
        </div>

        {/* Layer 3: Foreground Transparent Chaap Platter (Centered, scaled down ~10%, clear of bottom edge) */}
        <div
          className="
            pointer-events-none absolute left-1/2 z-20 -translate-x-1/2
            top-[56%] -translate-y-[44%]
            w-[88%] max-w-[390px]
            sm:top-[55%] sm:w-[78%] sm:max-w-[480px]
            md:top-[56%] md:w-[66%] md:max-w-[570px]
            lg:top-[58%] lg:w-[59%] lg:max-w-[680px]
            xl:max-w-[730px]
          "
        >
          <img
            src="/images/hero-chaap-platter.png"
            alt="Creamy malai soya chaap served on a sculpted white platter with fresh green chutney"
            className="h-auto w-full object-contain contrast-[1.03] brightness-[0.98] saturate-[1.03] drop-shadow-[0_28px_42px_rgba(16,11,8,0.72)]"
          />
        </div>

        {/* Layer 4: Lower-Left Understated Tagline & Supporting Description */}
        <div className="relative z-30 mt-auto max-w-xs pt-6 sm:pt-0">
          <p className="font-display text-base font-medium tracking-[0.04em] text-cream sm:text-lg">
            {brand.tagline}
          </p>
          <p className="mt-1.5 text-[11px] font-normal tracking-[0.18em] text-sandstone uppercase sm:text-xs">
            {brand.supportingDescription}
          </p>
        </div>
      </div>
    </section>
  );
}
