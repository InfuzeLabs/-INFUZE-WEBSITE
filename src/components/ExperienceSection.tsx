import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Image as ImageIcon,
  X,
} from 'lucide-react';
import {
  EXPERIENCE_SCREENSHOTS,
  type ExperienceScreenshot,
} from '../config/site';

export const ExperienceSection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectedItem: ExperienceScreenshot | null =
    selectedIndex !== null ? EXPERIENCE_SCREENSHOTS[selectedIndex] : null;

  const markFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const scrollToSlide = (index: number) => {
    const clamped =
      (index + EXPERIENCE_SCREENSHOTS.length) % EXPERIENCE_SCREENSHOTS.length;
    setActiveSlide(clamped);
    const target = slideRefs.current[clamped];
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  };

  const handleCarouselScroll = () => {
    const container = carouselRef.current;
    if (!container) return;
    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIdx = 0;
    let minDist = Infinity;

    slideRefs.current.forEach((el, idx) => {
      if (!el) return;
      const elCenter = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(containerCenter - elCenter);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });

    setActiveSlide(closestIdx);
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + EXPERIENCE_SCREENSHOTS.length) %
              EXPERIENCE_SCREENSHOTS.length
        );
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % EXPERIENCE_SCREENSHOTS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  const homeShot = EXPERIENCE_SCREENSHOTS[0];
  const portraitShots = EXPERIENCE_SCREENSHOTS.slice(1);

  return (
    <section
      id="screenshots"
      aria-labelledby="experience-heading"
      className="py-20 sm:py-28 border-t border-white/[0.08] relative"
    >
      <div id="experience" className="absolute -top-16 left-0" aria-hidden="true" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-neutral-500 mb-3">
              App Showcase
            </p>
            <h2
              id="experience-heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white"
            >
              Experience INFUZE
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-400 leading-relaxed">
              Real Android screenshots across Home, Library, Movie Details,
              Video Player, and Settings. Tap any screen to inspect it at full
              size.
            </p>
          </div>

          {/* Mobile carousel navigation controls */}
          <div className="flex md:hidden items-center justify-between gap-4">
            <span className="font-mono text-xs text-neutral-400 tabular-nums">
              0{activeSlide + 1} / 0{EXPERIENCE_SCREENSHOTS.length} ·{' '}
              <span className="text-white">
                {EXPERIENCE_SCREENSHOTS[activeSlide].label}
              </span>
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide - 1)}
                aria-label="Previous screenshot"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/[0.12] text-neutral-300 hover:text-white hover:bg-white/[0.06] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide + 1)}
                aria-label="Next screenshot"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/[0.12] text-neutral-300 hover:text-white hover:bg-white/[0.06] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile: Horizontal Snap Carousel */}
        <div className="md:hidden">
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="flex items-end gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-5 px-5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {EXPERIENCE_SCREENSHOTS.map((shot, idx) => (
              <button
                key={shot.id}
                ref={(el) => {
                  slideRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Open ${shot.label} screenshot in full size`}
                className={`snap-center shrink-0 group text-left glass-surface rounded-2xl p-2.5 transition-all duration-200 hover:border-white/[0.2] active:scale-[0.99] ${
                  shot.orientation === 'landscape'
                    ? 'w-[86vw] max-w-[440px]'
                    : 'w-[66vw] max-w-[270px]'
                }`}
              >
                <div className="rounded-xl overflow-hidden bg-black border border-white/[0.08]">
                  {!failedImages[shot.id] ? (
                    <img
                      src={shot.imageUrl}
                      alt={shot.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => markFailed(shot.id)}
                      className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                  ) : (
                    <div className="py-16 flex flex-col items-center justify-center gap-2 text-neutral-500">
                      <ImageIcon className="w-6 h-6" aria-hidden="true" />
                      <span className="text-xs">{shot.label}</span>
                    </div>
                  )}
                </div>

                <div className="mt-3 px-1 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[11px] text-neutral-500 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-medium text-white truncate">
                      {shot.label}
                    </span>
                  </div>
                  <Expand
                    className="w-3.5 h-3.5 text-neutral-400 shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Interactive slide selector dots/bars */}
          <div className="mt-2 flex items-center justify-center gap-2">
            {EXPERIENCE_SCREENSHOTS.map((shot, idx) => (
              <button
                key={shot.id}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`Go to ${shot.label} screenshot`}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  activeSlide === idx
                    ? 'w-7 bg-white'
                    : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop: Responsive Grid preserving original proportions */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Featured Landscape Home Screenshot spanning full row */}
          <button
            type="button"
            onClick={() => setSelectedIndex(0)}
            aria-label={`Open ${homeShot.label} screenshot in full size`}
            className="md:col-span-2 lg:col-span-4 group text-left glass-surface rounded-2xl p-3 sm:p-4 transition-all duration-200 hover:bg-white/[0.045] hover:border-white/[0.18]"
          >
            <div className="rounded-xl overflow-hidden bg-black border border-white/[0.08]">
              {!failedImages[homeShot.id] ? (
                <img
                  src={homeShot.imageUrl}
                  alt={homeShot.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => markFailed(homeShot.id)}
                  className="w-full h-auto block transition-transform duration-300 ease-out group-hover:scale-[1.01]"
                />
              ) : (
                <div className="py-24 flex flex-col items-center justify-center gap-2 text-neutral-500">
                  <ImageIcon className="w-7 h-7" aria-hidden="true" />
                  <span className="text-sm">{homeShot.label}</span>
                </div>
              )}
            </div>

            <div className="mt-3.5 px-1 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-sm">
                <span className="font-mono text-xs text-neutral-500 tabular-nums">
                  01
                </span>
                <span className="text-neutral-600" aria-hidden="true">
                  ·
                </span>
                <span className="font-medium text-white">{homeShot.label}</span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs text-neutral-400 group-hover:text-white transition-colors">
                <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View full size</span>
              </span>
            </div>
          </button>

          {/* 4 Portrait Screenshots in Responsive Columns */}
          {portraitShots.map((shot, offsetIdx) => {
            const actualIndex = offsetIdx + 1;
            return (
              <button
                key={shot.id}
                type="button"
                onClick={() => setSelectedIndex(actualIndex)}
                aria-label={`Open ${shot.label} screenshot in full size`}
                className="group text-left glass-surface rounded-2xl p-3 flex flex-col justify-between transition-all duration-200 hover:bg-white/[0.045] hover:border-white/[0.18]"
              >
                <div className="flex-1 w-full rounded-xl overflow-hidden bg-black border border-white/[0.08] flex items-center justify-center">
                  {!failedImages[shot.id] ? (
                    <img
                      src={shot.imageUrl}
                      alt={shot.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => markFailed(shot.id)}
                      className="w-full h-auto block transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                    />
                  ) : (
                    <div className="py-24 flex flex-col items-center justify-center gap-2 text-neutral-500">
                      <ImageIcon className="w-6 h-6" aria-hidden="true" />
                      <span className="text-xs">{shot.label}</span>
                    </div>
                  )}
                </div>

                <div className="mt-3 px-1 flex items-center justify-between gap-2 w-full">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-xs text-neutral-500 tabular-nums">
                      0{actualIndex + 1}
                    </span>
                    <span className="text-sm font-medium text-white truncate">
                      {shot.label}
                    </span>
                  </div>
                  <Expand
                    className="w-3.5 h-3.5 text-neutral-500 group-hover:text-white transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Size Lightbox Modal */}
      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedItem.label} full-size screenshot`}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[92vh] glass-surface-elevated rounded-2xl p-4 sm:p-6 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs text-neutral-400 tabular-nums">
                  0{selectedIndex + 1} / 0{EXPERIENCE_SCREENSHOTS.length}
                </span>
                <span className="text-neutral-600" aria-hidden="true">
                  ·
                </span>
                <p className="font-display text-base font-semibold text-white truncate">
                  {selectedItem.label}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close full-size screenshot"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/[0.12] text-neutral-300 hover:text-white hover:bg-white/[0.08] transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 min-h-0 rounded-xl overflow-hidden bg-black border border-white/[0.08] flex items-center justify-center p-2">
              {!failedImages[selectedItem.id] ? (
                <img
                  src={selectedItem.imageUrl}
                  alt={selectedItem.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[72vh] max-w-full w-auto h-auto object-contain rounded-lg"
                />
              ) : (
                <div className="py-20 text-neutral-500 text-sm">
                  Unable to load {selectedItem.label} screenshot.
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between gap-4 shrink-0">
              <p className="text-xs sm:text-sm text-neutral-400 truncate">
                {selectedItem.alt}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + EXPERIENCE_SCREENSHOTS.length) %
                        EXPERIENCE_SCREENSHOTS.length
                    )
                  }
                  aria-label="Previous screenshot"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/[0.12] text-neutral-300 hover:text-white hover:bg-white/[0.08] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex + 1) % EXPERIENCE_SCREENSHOTS.length
                    )
                  }
                  aria-label="Next screenshot"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/[0.12] text-neutral-300 hover:text-white hover:bg-white/[0.08] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
