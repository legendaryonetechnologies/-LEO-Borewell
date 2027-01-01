import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { LegendaryLogo } from './LegendaryLogo';

interface HeaderProps {
  onSelectQuote: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onSelectQuote }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-sand-300 bg-sand-50/95 backdrop-blur-md shadow-xs'
          : 'border-b border-sand-300/70 bg-sand-50/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand lockup with Legendary One logo placed prominently at the top/beside the LEO Borewell title */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-cobalt-600 rounded-lg pr-2"
          aria-label={`${siteConfig.brand.name} — Back to top`}
        >
          <LegendaryLogo size="sm" decorative={false} />
          <div className="flex flex-col leading-tight">
            <span className="font-display text-lg font-bold tracking-tight text-earth-900 group-hover:text-cobalt-700 transition-colors sm:text-xl">
              {siteConfig.brand.name}
            </span>
            <span className="text-[11px] font-medium tracking-wide text-earth-600 uppercase">
              {siteConfig.brand.shortTag}
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-earth-700 transition-colors hover:bg-sand-200/80 hover:text-earth-900"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onSelectQuote}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-cobalt-600 px-4 py-2.5 text-sm font-semibold text-sand-50 shadow-xs transition-colors hover:bg-cobalt-700 focus-visible:outline-cobalt-600"
          >
            {siteConfig.hero.primaryCta}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-sand-300 bg-sand-100 text-earth-900 transition-colors hover:bg-sand-200 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible mobile menu */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-sand-300 bg-sand-50 px-4 py-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="rounded-md px-3 py-2.5 text-base font-medium text-earth-800 transition-colors hover:bg-sand-200"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onSelectQuote();
              }}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-md bg-cobalt-600 px-4 py-3 text-sm font-semibold text-sand-50 transition-colors hover:bg-cobalt-700"
            >
              {siteConfig.hero.primaryCta}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
          <p className="mt-3 border-t border-sand-200 pt-3 text-xs text-earth-700">
            {siteConfig.brand.demoNotice}
          </p>
        </div>
      )}
    </header>
  );
};
