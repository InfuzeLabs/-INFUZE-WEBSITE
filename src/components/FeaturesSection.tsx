import React from 'react';
import { FEATURES } from '../config/site';

export const FeaturesSection: React.FC = () => {
  const getColSpanClass = (index: number): string => {
    // Balanced 6-column asymmetric editorial Bento layout:
    // Row 1: 4 + 2, Row 2: 2 + 4, Row 3: 3 + 3
    if (index === 0 || index === 3) return 'md:col-span-4';
    if (index === 1 || index === 2) return 'md:col-span-2';
    return 'md:col-span-3';
  };

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="py-20 sm:py-28 border-t border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-medium text-neutral-500 mb-3">
            Key Features
          </p>
          <h2
            id="features-heading"
            className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white"
          >
            Everything essential. Nothing in the way.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-neutral-400 leading-relaxed">
            Built with disciplined restraint so playback starts fast, looks true to
            the source, and stays completely quiet in the dark.
          </p>
        </div>

        {/* Asymmetric Bento Grid — single elevation, hairline borders, zero pills */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {FEATURES.map((feature, index) => (
            <article
              key={feature.number}
              className={`${getColSpanClass(
                index
              )} glass-surface rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200 hover:bg-white/[0.045] hover:border-white/[0.14]`}
            >
              <div>
                <div className="flex items-center gap-2.5 text-xs text-neutral-500 mb-5">
                  <span className="font-mono tabular-nums text-neutral-400">
                    {feature.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{feature.meta}</span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white tracking-tight">
                  {feature.title}
                </h3>

                <p className="mt-3.5 text-sm sm:text-[15px] text-neutral-400 leading-[1.65] max-w-xl">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
