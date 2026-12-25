import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownToLine, Film } from 'lucide-react';
import { InfuzeLogo } from './InfuzeLogo';
import { ExperienceSection } from './ExperienceSection';
import { HERO_BACKDROP_IMAGE, SITE_CONFIG } from '../config/site';
import { trackDownload } from '../utils/tracking';

interface HeroSectionProps {
  downloadHref: string;
  downloadFilename: string;
  onDownloadClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  downloadHref,
  downloadFilename,
  onDownloadClick,
}) => {
  const [backdropFailed, setBackdropFailed] = useState(false);

  return (
    <>
      <section
        id="top"
        aria-labelledby="hero-heading"
        className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden"
      >
        {/* Subtle radial cinema illumination */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 cinema-vignette"
        />

        <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
            {/* Pure geometric INFUZE logo mark (zero text inside logo) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mb-7"
            >
              <InfuzeLogo
                size="hero"
                className="shadow-[0_20px_70px_rgba(255,255,255,0.08)] rounded-[22px]"
              />
            </motion.div>

            {/* Quiet unboxed brand metadata */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm font-medium tracking-[0.22em] text-neutral-400 mb-4"
            >
              {SITE_CONFIG.name}
              <span className="mx-2.5 text-neutral-600" aria-hidden="true">
                ·
              </span>
              <span className="tracking-normal text-neutral-400">
                Media Player for Android
              </span>
            </motion.p>

            {/* Hero Tagline */}
            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-semibold tracking-tight text-white leading-[1.04]"
              style={{ fontSize: 'clamp(2.5rem, 5.6vw, 4.5rem)' }}
            >
              {SITE_CONFIG.tagline}
            </motion.h1>

            {/* Concise value proposition */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-base sm:text-lg text-neutral-400 leading-relaxed max-w-xl"
            >
              A clean, cinematic media player crafted for Android. Engineered on a
              pure black OLED canvas for effortless playback, quiet elegance, and
              uninterrupted viewing.
            </motion.p>

            {/* Primary CTA */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex items-center justify-center"
            >
              <a
                href={downloadHref}
                download={downloadFilename}
                onClick={onDownloadClick ?? trackDownload}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-black bg-white rounded-xl hover:bg-neutral-200 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0"
              >
                <ArrowDownToLine className="w-4 h-4" aria-hidden="true" />
                <span>Download APK</span>
              </a>
            </motion.div>
          </div>

          {/* Cinematic 16:9 Architectural Showcase Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16 sm:mt-20 relative rounded-3xl overflow-hidden glass-surface p-2 sm:p-2.5"
          >
            <div className="relative aspect-[16/9] w-full rounded-[18px] overflow-hidden bg-[#060606]">
              {!backdropFailed ? (
                <img
                  src={HERO_BACKDROP_IMAGE}
                  alt="Minimalist dark architectural private cinema aesthetic representing INFUZE"
                  referrerPolicy="no-referrer"
                  onError={() => setBackdropFailed(true)}
                  className="w-full h-full object-cover object-center opacity-85"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-b from-neutral-950 to-black text-neutral-500">
                  <Film className="w-8 h-8 text-neutral-600" aria-hidden="true" />
                  <span className="text-sm">INFUZE Cinema Stage</span>
                </div>
              )}

              {/* Measured bottom scrim for crisp legibility */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent"
              />

              {/* Subtle floating theater caption bar */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-neutral-400 mb-1">
                    Pure Black OLED Interface
                    <span className="mx-2 text-neutral-600" aria-hidden="true">
                      ·
                    </span>
                    Android Native
                  </p>
                  <p className="font-display text-lg sm:text-xl font-medium text-white tracking-tight">
                    Every pixel outside the frame fades to true black.
                  </p>
                </div>

                <a
                  href="#screenshots"
                  className="text-xs font-medium text-neutral-300 hover:text-white transition-colors whitespace-nowrap shrink-0 underline underline-offset-4 decoration-white/25 hover:decoration-white/70"
                >
                  Explore interface previews
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 2: Short Introduction about INFUZE */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="py-20 sm:py-28 border-t border-white/[0.08]"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-neutral-500 mb-4">
                About INFUZE
              </p>
              <h2
                id="about-heading"
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-[1.12]"
              >
                Designed for the screen, not the chrome.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-base sm:text-lg text-neutral-300 leading-[1.7] max-w-2xl">
                INFUZE brings the calm, gallery-like refinement of dedicated cinema
                software to Android. Whether you are watching high-bitrate local films
                or catching up on a personal series collection, INFUZE removes visual
                noise so the cinematography commands your full attention.
              </p>
              <p className="text-base text-neutral-400 leading-[1.7] max-w-2xl">
                Built to feel lightweight, immediate, and intentional, every transition,
                gesture, and frosted glass surface stays unobtrusive—delivering a
                focused media experience without accounts, advertisements, or bloated
                menus.
              </p>

              {/* Quiet unboxed metadata strip */}
              <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm text-neutral-400">
                <span>Android Native</span>
                <span className="text-neutral-700" aria-hidden="true">
                  ·
                </span>
                <span>True #000000 OLED Theme</span>
                <span className="text-neutral-700" aria-hidden="true">
                  ·
                </span>
                <span>Direct APK Distribution</span>
                <span className="text-neutral-700" aria-hidden="true">
                  ·
                </span>
                <span>No Accounts Required</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
