import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/content';

interface PortfolioSectionProps {
  onSelectSiteType: (siteType: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onSelectSiteType,
}) => {
  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="bg-sand-100 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-sand-300 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cobalt-600">
              05 · Project Portfolio (Illustrative)
            </p>
            <h2
              id="portfolio-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-earth-900 sm:text-4xl"
            >
              Illustrative site scenarios for demo context.
            </h2>
          </div>
          <p className="max-w-sm rounded-md border border-earth-600/25 bg-sand-200/70 px-3.5 py-2 text-xs leading-relaxed text-earth-800">
            Notice: Fictional site scenarios only. No completed real-world
            projects, client endorsements, or water yield results are claimed.
          </p>
        </div>

        <div className="mt-10 space-y-10">
          {PORTFOLIO_ITEMS.map((item, idx) => (
            <article
              key={item.id}
              className="grid grid-cols-1 overflow-hidden rounded-xl border border-sand-300 bg-sand-50 shadow-xs lg:grid-cols-12"
            >
              <div
                className={`relative aspect-[4/3] lg:col-span-6 lg:aspect-auto ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  width={900}
                  height={675}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>

              <div
                className={`flex flex-col justify-between p-7 sm:p-9 lg:col-span-6 ${
                  idx % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-earth-600">
                      {item.referenceCode}
                    </span>
                    <span className="rounded-sm bg-sand-200 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-earth-800">
                      {item.illustrativeTag}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-earth-900 sm:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-earth-600">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.regionLabel} · {item.siteType}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-earth-700 sm:text-base">
                    {item.scopeSummary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-sand-200 pt-4 text-xs text-earth-700">
                    {item.notes.map((note) => (
                      <li key={note} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-earth-600"
                          aria-hidden="true"
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onSelectSiteType(item.siteType)}
                    className="inline-flex items-center gap-2 rounded-md border border-earth-900/20 bg-sand-100 px-4 py-2.5 text-sm font-semibold text-earth-900 transition-colors hover:border-cobalt-600 hover:bg-cobalt-50 hover:text-cobalt-700"
                  >
                    Use “{item.siteType}” in quote form
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
