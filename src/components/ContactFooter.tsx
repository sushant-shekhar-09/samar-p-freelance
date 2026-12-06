import { restaurantConfig } from '../data/restaurant';

export function ContactFooter() {
  const { contact } = restaurantConfig;

  const whatsappHref = contact.whatsappNumber
    ? `https://wa.me/${contact.whatsappNumber.replace(/[^0-9]/g, '')}`
    : null;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-sandstone/30 bg-cream px-5 py-20 text-espresso sm:px-8 sm:py-24 lg:px-14"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-6">
          <p className="text-[11px] font-medium tracking-[0.26em] text-terracotta uppercase">
            04 / Enquiries
          </p>
          <h2
            id="contact-heading"
            className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-espresso uppercase sm:text-4xl lg:text-5xl"
          >
            {contact.heading}
          </h2>
        </div>

        <div className="flex flex-col gap-6 md:col-span-6">
          <div className="grid grid-cols-1 gap-6 border-t border-sandstone/35 pt-6 sm:grid-cols-2">
            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] text-espresso/60 uppercase">
                Phone
              </p>
              {contact.phoneDisplay && contact.phoneHref ? (
                <a
                  href={contact.phoneHref}
                  className="mt-2 inline-block font-display text-lg font-medium text-espresso transition-colors duration-200 hover:text-terracotta"
                >
                  {contact.phoneDisplay}
                </a>
              ) : (
                <p className="mt-2 text-sm text-espresso/65">To be confirmed</p>
              )}
            </div>

            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] text-espresso/60 uppercase">
                WhatsApp
              </p>
              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block border-b border-terracotta pb-0.5 text-sm font-medium tracking-[0.14em] text-espresso uppercase transition-colors duration-200 hover:text-terracotta"
                >
                  Message on WhatsApp
                </a>
              ) : (
                <p className="mt-2 text-sm text-espresso/65">Available once verified</p>
              )}
            </div>
          </div>

          {!contact.phoneDisplay && !whatsappHref && (
            <p className="text-xs leading-relaxed text-espresso/60">{contact.note}</p>
          )}
        </div>
      </div>
    </section>
  );
}
