import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '../data/content';

interface ServicesSectionProps {
  onSelectService: (serviceValue: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
}) => {
  const [featured, ...secondary] = SERVICES;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-sand-100 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-sand-300 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cobalt-600">
              02 · Enquiry Categories
            </p>
            <h2
              id="services-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-earth-900 sm:text-4xl"
            >
              Services framed for clear contractor enquiries.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-earth-700">
            Informational categories only. No pricing, groundwater prediction,
            or operational drilling instructions are published online.
          </p>
        </div>

        {/* Asymmetric editorial layout: 1 featured lead card + 3 structured horizontal rows */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Featured primary offering */}
          <article className="flex flex-col justify-between rounded-xl border border-sand-300 bg-earth-900 p-7 text-sand-50 shadow-sm lg:col-span-5 lg:p-9">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-semibold tracking-widest text-cobalt-100 tabular-nums">
                  {featured.code} / 04
                </span>
                {featured.tamilHint && (
                  <span className="text-xs font-medium text-sand-200/80">
                    {featured.tamilHint}
                  </span>
                )}
              </div>

              <h3 className="mt-6 font-display text-2xl font-bold leading-snug text-sand-50 sm:text-3xl">
                {featured.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-sand-200 sm:text-base">
                {featured.summary}
              </p>

              <ul className="mt-6 space-y-3 border-t border-sand-50/15 pt-6">
                {featured.includedDetails.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2.5 text-sm text-sand-100/90"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-100"
                      aria-hidden="true"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-2">
              <button
                type="button"
                onClick={() => onSelectService(featured.enquiryValue)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-cobalt-600 px-5 py-3 text-sm font-semibold text-sand-50 transition-colors hover:bg-cobalt-700 focus-visible:outline-sand-50 sm:w-auto"
              >
                {featured.actionLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Secondary offerings stacked cleanly */}
          <div className="flex flex-col divide-y divide-sand-300 overflow-hidden rounded-xl border border-sand-300 bg-sand-50 lg:col-span-7">
            {secondary.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between gap-5 p-6 transition-colors hover:bg-sand-100/60 sm:flex-row sm:items-start sm:p-7"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-mono text-xs font-semibold tracking-widest text-earth-600 tabular-nums">
                      {service.code}
                    </span>
                    <h3 className="font-display text-xl font-bold text-earth-900">
                      {service.title}
                    </h3>
                    {service.tamilHint && (
                      <span className="text-xs font-medium text-earth-600">
                        · {service.tamilHint}
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-earth-700">
                    {service.summary}
                  </p>

                  <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs font-medium text-earth-700">
                    {service.includedDetails.map((detail) => (
                      <li key={detail} className="inline-flex items-center gap-1.5">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-cobalt-600"
                          aria-hidden="true"
                        />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(service.enquiryValue)}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md border border-cobalt-600/30 bg-cobalt-50 px-4 py-2.5 text-sm font-semibold text-cobalt-700 transition-colors hover:bg-cobalt-600 hover:text-sand-50 sm:self-center"
                >
                  {service.actionLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
