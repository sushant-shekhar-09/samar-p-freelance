import { useState } from 'react';
import { menuCategories, menuSectionMeta } from '../data/restaurant';

export function MenuSection() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(menuCategories[0].id);

  const activeCategory =
    menuCategories.find((cat) => cat.id === activeCategoryId) ?? menuCategories[0];

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="bg-cream px-5 py-20 text-espresso sm:px-8 sm:py-24 lg:px-14 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-sandstone/35 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.26em] text-terracotta uppercase">
              01 / Selection
            </p>
            <h2
              id="menu-heading"
              className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-espresso uppercase sm:text-4xl lg:text-5xl"
            >
              {menuSectionMeta.heading}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-espresso/75 sm:text-base">
            {menuSectionMeta.supportingText}
          </p>
        </div>

        {/* Category Navigation */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-8 flex flex-wrap gap-x-7 gap-y-3 border-b border-sandstone/25 pb-4"
        >
          {menuCategories.map((category) => {
            const isActive = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                id={`tab-${category.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${category.id}`}
                onClick={() => setActiveCategoryId(category.id)}
                className={`relative pb-2 text-xs font-medium tracking-[0.2em] uppercase transition-colors duration-300 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-terracotta sm:text-[13px] ${
                  isActive
                    ? 'text-espresso'
                    : 'text-espresso/55 hover:text-terracotta'
                }`}
              >
                {category.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-terracotta"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Editorial Split Content */}
        <div
          role="tabpanel"
          id={`panel-${activeCategory.id}`}
          aria-labelledby={`tab-${activeCategory.id}`}
          className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14"
        >
          {/* Left: Curated Category Photograph */}
          <div className="lg:col-span-5">
            <div className="group relative aspect-4/3 overflow-hidden bg-espresso">
              <img
                key={activeCategory.image}
                src={activeCategory.image}
                alt={activeCategory.imageAlt}
                loading="lazy"
                className="reveal-fade h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-103"
              />
            </div>
            <p className="mt-4 text-xs leading-relaxed tracking-[0.04em] text-espresso/70">
              {activeCategory.subtitle}
            </p>
          </div>

          {/* Right: Restrained Typographic Menu List */}
          <div className="lg:col-span-7">
            <ul className="divide-y divide-sandstone/30 border-t border-b border-sandstone/30">
              {activeCategory.items.map((item) => (
                <li
                  key={item.id}
                  className="group flex flex-col justify-between gap-1.5 py-5 transition-colors duration-200 hover:bg-ivory/25 sm:flex-row sm:items-baseline sm:px-3"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="font-display text-lg font-semibold tracking-[-0.01em] text-espresso transition-colors duration-200 group-hover:text-terracotta sm:text-xl">
                        {item.name}
                      </h3>
                      {item.signature && (
                        <span className="text-[10px] font-medium tracking-[0.2em] text-terracotta uppercase">
                          House Special
                        </span>
                      )}
                    </div>
                    {item.note && (
                      <p className="mt-1 text-sm text-espresso/70">{item.note}</p>
                    )}
                  </div>
                  {item.price && (
                    <span className="font-display text-sm font-medium tracking-[0.06em] text-espresso">
                      {item.price}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
