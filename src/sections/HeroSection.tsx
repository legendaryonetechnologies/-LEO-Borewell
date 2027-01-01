import React from 'react';
import { ArrowDownRight, ArrowRight, Compass, Building2, Tractor } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { LegendaryLogo } from '../components/LegendaryLogo';

interface HeroSectionProps {
  onRequestVisit: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onRequestVisit }) => {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-earth-950 text-sand-50"
    >
      {/* Full-bleed background photography with deliberate contrast-safe earth scrim */}
      <div className="absolute inset-0">
        <img
          src={siteConfig.hero.image}
          alt={siteConfig.hero.imageAlt}
          width={1600}
          height={900}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-center lg:object-[72%_center]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-earth-950/92 via-earth-950/78 to-earth-950/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-earth-950/80 via-transparent to-earth-950/35"
        />
      </div>

      {/* Main editorial hero content */}
      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="max-w-2xl">
          {/* Uploaded Legendary One logo positioned right above the hero title */}
          <div className="mb-6 flex items-center gap-3">
            <LegendaryLogo size="md" decorative={false} />
            <div className="h-8 w-px bg-sand-50/25" aria-hidden="true" />
            <div className="leading-snug">
              <p className="font-display text-sm font-semibold tracking-wide text-sand-50">
                {siteConfig.brand.name}
              </p>
              <p className="text-xs font-medium text-sand-200/90">
                {siteConfig.hero.eyebrow}
              </p>
            </div>
          </div>

          <h1
            id="hero-heading"
            className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-sand-50 sm:text-5xl lg:text-6xl"
          >
            {siteConfig.hero.headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-sand-200 sm:text-lg">
            {siteConfig.hero.subheadline}
          </p>

          <p className="mt-3 text-sm font-medium text-cobalt-100/90">
            {siteConfig.brand.tamilSub}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onRequestVisit}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-cobalt-600 px-6 py-3.5 text-sm font-semibold text-sand-50 shadow-sm transition-colors hover:bg-cobalt-700 focus-visible:outline-sand-50 sm:text-base"
            >
              {siteConfig.hero.primaryCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-sand-200/35 bg-earth-900/55 px-6 py-3.5 text-sm font-semibold text-sand-50 backdrop-blur-xs transition-colors hover:border-sand-100/60 hover:bg-earth-900/80 sm:text-base"
            >
              {siteConfig.hero.secondaryCta}
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom contextual strip */}
        <div className="mt-14 border-t border-sand-50/20 pt-6 sm:mt-16">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-8">
              <div className="flex items-start gap-2.5">
                <Compass
                  className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-100"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-sand-200">
                    Landowners
                  </dt>
                  <dd className="text-sm text-sand-100/90">
                    Residential plot &amp; boundary access enquiries
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Building2
                  className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-100"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-sand-200">
                    Commercial sites
                  </dt>
                  <dd className="text-sm text-sand-100/90">
                    Project staging &amp; written quote discussions
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Tractor
                  className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-100"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-sand-200">
                    Rural facilities
                  </dt>
                  <dd className="text-sm text-sand-100/90">
                    Agricultural parcel &amp; service enquiries
                  </dd>
                </div>
              </div>
            </dl>

            <p className="text-xs text-sand-200/80 lg:text-right">
              {siteConfig.brand.demoNotice}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
