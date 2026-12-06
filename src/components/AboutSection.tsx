import { restaurantConfig } from '../data/restaurant';

export function AboutSection() {
  const { about } = restaurantConfig;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-espresso px-5 py-20 text-cream sm:px-8 sm:py-24 lg:px-14 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Editorial Copy */}
        <div className="lg:col-span-6">
          <p className="text-[11px] font-medium tracking-[0.26em] text-sandstone uppercase">
            02 / Philosophy
          </p>
          <h2
            id="about-heading"
            className="mt-4 font-display text-3xl font-bold tracking-[-0.02em] text-cream uppercase sm:text-4xl lg:text-5xl"
          >
            {about.heading}
          </h2>
          <div className="mt-7 h-px w-16 bg-terracotta" aria-hidden="true" />
          <p className="mt-7 font-display text-xl leading-relaxed font-normal text-ivory sm:text-2xl">
            {about.copy}
          </p>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-cream/75 sm:text-base">
            {about.secondaryCopy}
          </p>
        </div>

        {/* Right: Single Supporting Editorial Photograph */}
        <div className="lg:col-span-6">
          <div className="group relative aspect-3/2 overflow-hidden bg-[#261F1B]">
            <img
              src={about.image}
              alt={about.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-103"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
