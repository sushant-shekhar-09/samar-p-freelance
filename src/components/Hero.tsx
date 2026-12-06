import { restaurantConfig } from '../data/restaurant';
import { Navbar } from './Navbar';

export function Hero() {
  const { brand } = restaurantConfig;

  return (
    <section
      id="home"
      aria-label="Samar Punjabi Hero"
      className="hero-section relative flex min-h-[78vh] flex-col justify-between overflow-hidden bg-espresso sm:min-h-[82vh] md:min-h-[88vh] lg:h-[89vh]"
    >
      {/* Layer 5: Top Navigation */}
      <Navbar />

      {/* Central Hero Stage */}
      <div className="hero-stage relative flex flex-1 flex-col justify-between px-4 pb-7 pt-2 sm:px-8 sm:pb-10 lg:px-12 lg:pb-11">
        {/* Unified Mobile Composition Wrapper (transparent on md+ desktop via md:contents) */}
        <div className="hero-mobile-group my-auto flex flex-col items-center justify-center py-4 md:contents">
          {/* Layer 2: Oversized Typography (Behind foreground chaap platter) */}
          <div
            aria-hidden="false"
            className="hero-title-block pointer-events-none relative z-10 flex w-full flex-col items-center justify-center text-center select-none md:mt-3 lg:mt-4"
          >
            <h1 className="w-full font-display font-extrabold uppercase">
              <span className="hero-title-primary block text-[clamp(3.6rem,17.5vw,5.4rem)] leading-[0.86] tracking-[0.06em] text-cream sm:tracking-[0.08em] md:text-[clamp(3.4rem,13vw,10.8rem)]">
                {brand.primaryTitle}
              </span>
              <span className="hero-title-secondary mt-1.5 block text-[clamp(2.45rem,11.8vw,3.7rem)] leading-[0.9] tracking-[0.11em] text-ivory/92 sm:mt-2 sm:tracking-[0.14em] md:text-[clamp(2.3rem,8.8vw,7.4rem)]">
                {brand.secondaryTitle}
              </span>
            </h1>
          </div>

          {/* Layer 3: Foreground Transparent Chaap Platter (Overlapping lower typography) */}
          <div
            className="
              hero-platter-wrap
              pointer-events-none relative z-20 mx-auto -mt-12
              w-[106%] max-w-[465px]
              sm:-mt-14 sm:w-[92%] sm:max-w-[520px]
              md:absolute md:left-1/2 md:top-[56%] md:mt-0 md:w-[66%] md:max-w-[570px] md:-translate-x-1/2 md:-translate-y-[44%]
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
        </div>

        {/* Layer 4: Lower-Left Understated Tagline & Supporting Description */}
        <div className="hero-tagline relative z-30 mt-auto max-w-xs pt-2 sm:pt-0">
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
