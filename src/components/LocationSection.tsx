import { restaurantConfig } from '../data/restaurant';

export function LocationSection() {
  const { location } = restaurantConfig;

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="bg-cream px-5 py-20 text-espresso sm:px-8 sm:py-24 lg:px-14 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Address & Directions */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-[11px] font-medium tracking-[0.26em] text-terracotta uppercase">
              03 / Visit
            </p>
            <h2
              id="location-heading"
              className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-espresso uppercase sm:text-4xl lg:text-5xl"
            >
              {location.heading}
            </h2>

            <div className="mt-8 border-t border-sandstone/35 pt-6">
              <p className="text-[11px] font-medium tracking-[0.22em] text-espresso/60 uppercase">
                Address
              </p>
              <address className="mt-3 not-italic">
                {location.addressLines.map((line) => (
                  <span
                    key={line}
                    className="block font-display text-lg font-medium text-espresso"
                  >
                    {line}
                  </span>
                ))}
              </address>
            </div>

            <div className="mt-6 border-t border-sandstone/35 pt-6">
              <p className="text-[11px] font-medium tracking-[0.22em] text-espresso/60 uppercase">
                Hours
              </p>
              <p className="mt-2 text-sm text-espresso/80">{location.hoursNote}</p>
            </div>
          </div>

          <div className="mt-8">
            {location.directionsUrl ? (
              <a
                href={location.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 border-b border-terracotta pb-1.5 text-xs font-medium tracking-[0.22em] text-espresso uppercase transition-colors duration-200 hover:text-terracotta"
              >
                Get Directions
                <span aria-hidden="true">-&gt;</span>
              </a>
            ) : (
              <span className="inline-block border-b border-sandstone/50 pb-1.5 text-xs font-medium tracking-[0.2em] text-espresso/55 uppercase">
                Directions Link Pending Verification
              </span>
            )}
          </div>
        </div>

        {/* Right: Map Embed or Architectural Placeholder */}
        <div className="lg:col-span-7">
          {location.mapEmbedUrl ? (
            <div className="aspect-16/10 w-full overflow-hidden border border-sandstone/35">
              <iframe
                title="Samar Punjabi Location Map"
                src={location.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          ) : (
            <div className="flex aspect-16/10 w-full flex-col items-center justify-center border border-sandstone/40 bg-ivory/40 p-8 text-center">
              <span className="text-[11px] font-medium tracking-[0.26em] text-terracotta uppercase">
                Map Placeholder
              </span>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-espresso/75">
                {location.placeholderNote}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
