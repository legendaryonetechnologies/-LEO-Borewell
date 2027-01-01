import React from 'react';
import { JOURNEY_STAGES } from '../data/content';

export const JourneySection: React.FC = () => {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="bg-earth-900 py-16 text-sand-50 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cobalt-100">
            03 · Site Enquiry Journey
          </p>
          <h2
            id="journey-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-sand-50 sm:text-4xl"
          >
            From initial enquiry to a written contractor review.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-sand-200 sm:text-base">
            An illustrative four-step sequence showing how landowner and
            commercial enquiries typically move from broad site context to an
            offline quote discussion.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNEY_STAGES.map((stage, idx) => (
            <li
              key={stage.step}
              className="relative flex flex-col justify-between border-t-2 border-cobalt-600/80 pt-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-bold tracking-tight text-cobalt-100 tabular-nums">
                    {stage.step}
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-sand-300">
                    Stage {idx + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-sand-50">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-sand-200/90">
                  {stage.description}
                </p>
              </div>

              <p className="mt-5 border-t border-sand-50/15 pt-3 text-xs font-medium text-sand-300">
                {stage.typicalExchange}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
