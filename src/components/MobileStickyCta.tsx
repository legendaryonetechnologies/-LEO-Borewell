import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface MobileStickyCtaProps {
  onSelectQuote: () => void;
}

export const MobileStickyCta: React.FC<MobileStickyCtaProps> = ({
  onSelectQuote,
}) => {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-sand-300 bg-sand-50/95 px-4 py-2.5 backdrop-blur-md shadow-[0_-4px_16px_rgba(42,31,25,0.08)] sm:hidden">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-semibold text-earth-900">
            {siteConfig.brand.name}
          </p>
          <p className="truncate text-[11px] text-earth-700">
            Demo enquiry preview only
          </p>
        </div>
        <button
          type="button"
          onClick={onSelectQuote}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-cobalt-600 px-3.5 py-2 text-xs font-semibold text-sand-50 transition-colors hover:bg-cobalt-700"
        >
          {siteConfig.hero.primaryCta}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
