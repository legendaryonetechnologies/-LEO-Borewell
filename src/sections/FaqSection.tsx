import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-sand-100 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cobalt-600">
            07 · Practical FAQ
          </p>
          <h2
            id="faq-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-earth-900 sm:text-4xl"
          >
            Questions about this enquiry demo.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-earth-700">
            Clear answers about what this website demo includes, how local form
            previews work, and what information stays offline.
          </p>
        </div>

        <div className="mt-10 divide-y divide-sand-300 overflow-hidden rounded-xl border border-sand-300 bg-sand-50">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    onClick={() => toggle(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-sand-100/70"
                  >
                    <span className="font-display text-base font-bold text-earth-900 sm:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-cobalt-600 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={`${item.id}-panel`}
                    role="region"
                    className="px-6 pb-5 pt-0 text-sm leading-relaxed text-earth-700"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
