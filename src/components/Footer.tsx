import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { LegendaryLogo } from './LegendaryLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-earth-950 pb-20 pt-14 text-sand-200 sm:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-sand-50/15 pb-10 md:grid-cols-12">
          {/* Fictional business identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <LegendaryLogo size="sm" decorative={true} />
              <div>
                <p className="font-display text-lg font-bold text-sand-50">
                  {siteConfig.brand.name}
                </p>
                <p className="text-xs text-sand-300">
                  {siteConfig.brand.shortTag} · {siteConfig.brand.tamilSub}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-sand-300">
              {siteConfig.brand.demoNotice} All service examples, equipment
              views, and portfolio scenarios shown on this page are illustrative
              demonstration content — not verified real-world offers.
            </p>
          </div>

          {/* Section navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-sand-100">
              Sections
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sand-300 transition-colors hover:text-sand-50"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#quote"
                  className="text-cobalt-100 transition-colors hover:text-sand-50"
                >
                  Quote Request
                </a>
              </li>
            </ul>
          </div>

          {/* Privacy & demo note */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-sand-100">
              Local-only privacy notice
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-sand-300">
              No backend server, database, analytics tracker, or external form
              integration is connected to this site. Values typed into the quote
              request form remain solely in your browser memory for local
              preview and are cleared when you reset or reload.
            </p>
          </div>
        </div>

        {/* Exact required Legendary One footer credit */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <a
            href={siteConfig.brand.developerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 text-xs text-sand-300 transition-colors hover:text-sand-50"
          >
            <LegendaryLogo size="xs" decorative={false} />
            <span>
              Designed by{' '}
              <strong className="font-semibold text-sand-50 group-hover:underline">
                {siteConfig.brand.developerName}
              </strong>{' '}
              — {siteConfig.brand.developerTagline}
            </span>
          </a>

          <p className="text-xs text-sand-400">
            Demo website #076 · Static build ready for owner configuration
          </p>
        </div>
      </div>
    </footer>
  );
};
