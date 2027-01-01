import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { EQUIPMENT_GALLERY } from '../data/content';
import type { EquipmentCategory, EquipmentItem } from '../types/site';

const FILTER_OPTIONS: { value: EquipmentCategory; label: string }[] = [
  { value: 'all', label: 'All stationary views' },
  { value: 'vehicles', label: 'Vehicles' },
  { value: 'casing', label: 'Casing inventory' },
  { value: 'support', label: 'Support units' },
];

export const EquipmentSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<EquipmentCategory>('all');
  const [lightboxItem, setLightboxItem] = useState<EquipmentItem | null>(null);

  const visibleItems =
    activeFilter === 'all'
      ? EQUIPMENT_GALLERY
      : EQUIPMENT_GALLERY.filter((item) => item.category === activeFilter);

  const currentIndex = lightboxItem
    ? visibleItems.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  const showPrev = () => {
    if (!visibleItems.length || currentIndex === -1) return;
    const nextIdx = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    setLightboxItem(visibleItems[nextIdx]);
  };

  const showNext = () => {
    if (!visibleItems.length || currentIndex === -1) return;
    const nextIdx = (currentIndex + 1) % visibleItems.length;
    setLightboxItem(visibleItems[nextIdx]);
  };

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section
      id="equipment"
      aria-labelledby="equipment-heading"
      className="bg-sand-200/70 py-16 sm:py-24 sand-grid"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cobalt-600">
              04 · Equipment Gallery
            </p>
            <h2
              id="equipment-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-earth-900 sm:text-4xl"
            >
              Stationary contractor vehicles &amp; depot materials.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-earth-700">
              Illustrative original visuals depicting parked equipment and yard
              inventory only — no active drilling procedures or safety claims.
            </p>
          </div>

          {/* Filter pills */}
          <div
            role="group"
            aria-label="Filter equipment gallery"
            className="flex flex-wrap gap-2"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isActive = activeFilter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(opt.value)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? 'bg-earth-900 text-sand-50 shadow-xs'
                      : 'border border-sand-300 bg-sand-50 text-earth-800 hover:bg-sand-100'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery grid */}
        {visibleItems.length === 0 ? (
          <div className="mt-10 rounded-xl border border-sand-300 bg-sand-50 p-10 text-center">
            <p className="text-sm text-earth-700">
              No gallery items match the selected category.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className="mt-4 rounded-md bg-cobalt-600 px-4 py-2 text-sm font-semibold text-sand-50 hover:bg-cobalt-700"
            >
              Reset filter
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleItems.map((item) => (
              <figure
                key={item.id}
                className="group overflow-hidden rounded-xl border border-sand-300 bg-sand-50 shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-sand-200">
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    aria-label={`Inspect ${item.title} in larger view`}
                    className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-earth-950/80 px-3 py-1.5 text-xs font-medium text-sand-50 backdrop-blur-xs transition-colors hover:bg-cobalt-600"
                  >
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    Inspect
                  </button>
                </div>

                <figcaption className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-earth-600">
                    {item.label}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-earth-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-earth-700">
                    {item.caption}
                  </p>

                  <dl className="mt-4 grid grid-cols-1 gap-2 border-t border-sand-200 pt-4 sm:grid-cols-3">
                    {item.specs.map((spec) => (
                      <div key={spec.label}>
                        <dt className="text-[10px] font-semibold uppercase tracking-wider text-earth-600">
                          {spec.label}
                        </dt>
                        <dd className="text-xs font-medium text-earth-900">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>

      {/* Accessible Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-earth-950/88 p-4 backdrop-blur-xs"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-xl border border-sand-50/15 bg-earth-900 text-sand-50 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-sand-50/15 px-5 py-3.5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-cobalt-100">
                  {lightboxItem.label}
                </p>
                <h3
                  id="lightbox-title"
                  className="font-display text-lg font-bold text-sand-50"
                >
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close gallery preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-sand-50/20 text-sand-100 transition-colors hover:bg-sand-50/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[4/3] max-h-[65vh] w-full bg-earth-950">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                className="h-full w-full object-contain"
              />
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous equipment image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-earth-950/75 text-sand-50 ring-1 ring-sand-50/25 transition-colors hover:bg-cobalt-600"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next equipment image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-earth-950/75 text-sand-50 ring-1 ring-sand-50/25 transition-colors hover:bg-cobalt-600"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-sm text-sand-200">{lightboxItem.caption}</p>
              <span className="shrink-0 font-mono text-xs text-sand-300 tabular-nums">
                {currentIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
