import React, { useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, Check, Copy, Lock } from 'lucide-react';
import {
  INSTALL_STEPS,
  RELEASE_CONFIG,
  SITE_CONFIG,
} from '../config/site';
import { InfuzeLogo } from './InfuzeLogo';
import { trackDownload } from '../utils/tracking';

interface ReleaseAndInstallSectionProps {
  downloadHref: string;
  downloadFilename: string;
}

export const ReleaseAndInstallSection: React.FC<
  ReleaseAndInstallSectionProps
> = ({ downloadHref, downloadFilename }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contactEmailPlaceholder);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <>
      {/* Section 5: Latest Version & What's New */}
      <section
        id="releases"
        aria-labelledby="releases-heading"
        className="py-20 sm:py-28 border-t border-white/[0.08]"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-medium text-neutral-500 mb-3">
              Latest Version &amp; What&apos;s New
            </p>
            <h2
              id="releases-heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white"
            >
              Direct Android APK release.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-neutral-400 leading-relaxed">
              Download the latest signed Android APK directly or review what&apos;s
              new in the current build.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Download APK Card */}
            <div className="lg:col-span-5 glass-surface-elevated rounded-2xl p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-neutral-400 mb-4">
                  <span>{RELEASE_CONFIG.platformLabel}</span>
                  <span className="text-neutral-600" aria-hidden="true">
                    ·
                  </span>
                  <span>{RELEASE_CONFIG.releaseDateLabel}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                  {RELEASE_CONFIG.versionLabel}
                </h3>

                <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
                  Direct signed APK package for Android devices ({RELEASE_CONFIG.apkSizeLabel}).
                </p>

                {/* Direct APK package asset readout */}
                <div className="mt-6 pt-5 border-t border-white/[0.08]">
                  <p className="text-xs text-neutral-500 mb-1.5">
                    Release Package
                  </p>
                  <p className="font-mono text-xs text-neutral-300 break-all">
                    {RELEASE_CONFIG.apkFilename}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row lg:flex-col gap-3">
                <a
                  href={downloadHref}
                  download={downloadFilename}
                  onClick={trackDownload}
                  className="inline-flex items-center justify-center gap-2.5 w-full px-6 py-3.5 text-sm font-semibold text-black bg-white rounded-xl hover:bg-neutral-200 active:scale-[0.98] transition-all duration-150 whitespace-nowrap"
                >
                  <ArrowDownToLine className="w-4 h-4" aria-hidden="true" />
                  <span>Download APK</span>
                </a>

                <a
                  href={SITE_CONFIG.githubReleasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 text-sm font-medium text-neutral-200 border border-white/[0.12] rounded-xl hover:bg-white/[0.06] transition-colors whitespace-nowrap"
                >
                  <span>GitHub Releases</span>
                  <ArrowUpRight className="w-4 h-4 text-neutral-400" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right: What's New Changelog Panel */}
            <div className="lg:col-span-7 glass-surface rounded-2xl p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
                  <h3 className="font-display text-lg font-semibold text-white">
                    What&apos;s New
                  </h3>
                  <span className="font-mono text-xs text-neutral-500 tabular-nums">
                    v2.8.5
                  </span>
                </div>

                <ul className="divide-y divide-white/[0.08]">
                  {RELEASE_CONFIG.whatsNew.map((entry, idx) => (
                    <li key={entry.id} className="py-5 first:pt-6 last:pb-2">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs text-neutral-500 tabular-nums shrink-0">
                          0{idx + 1}.
                        </span>
                        <div>
                          <h4 className="font-display text-base font-medium text-white">
                            {entry.title}
                          </h4>
                          <p className="mt-1.5 text-sm text-neutral-400 leading-relaxed">
                            {entry.detail}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-neutral-500">
                <span className="truncate">
                  SHA-256:{' '}
                  <code className="font-mono text-neutral-400">
                    {RELEASE_CONFIG.sha256}
                  </code>
                </span>
                <span className="font-mono text-neutral-400 whitespace-nowrap tabular-nums">
                  {RELEASE_CONFIG.apkSizeLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Simple APK Installation Instructions */}
      <section
        id="install"
        aria-labelledby="install-heading"
        className="py-20 sm:py-28 border-t border-white/[0.08]"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-medium text-neutral-500 mb-3">
              Installation Guide
            </p>
            <h2
              id="install-heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white"
            >
              Install on Android in four steps.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-neutral-400 leading-relaxed">
              Installing an official APK outside an app store takes less than a
              minute on modern Android devices.
            </p>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {INSTALL_STEPS.map((item) => (
              <li
                key={item.step}
                className="border-t border-white/[0.14] pt-6 flex flex-col"
              >
                <span className="font-mono text-sm text-neutral-500 tabular-nums mb-4">
                  {item.step}
                </span>
                <h3 className="font-display text-lg font-semibold text-white tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-neutral-400 leading-relaxed">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Section 7: Contact & Open Repository */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="py-20 sm:py-24 border-t border-white/[0.08]"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="glass-surface rounded-3xl p-8 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-neutral-500 mb-3">
                  Contact &amp; Project
                </p>
                <h2
                  id="contact-heading"
                  className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white"
                >
                  Questions, feedback, or bug reports.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-neutral-400 leading-relaxed">
                  INFUZE is developed openly on GitHub. Follow release updates,
                  report playback issues, or get in touch directly.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6 lg:pl-6">
                <div className="border-t border-white/[0.1] pt-4">
                  <p className="text-xs text-neutral-500 mb-2">Repository</p>
                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-neutral-300 transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
                  </a>
                  <p className="mt-1.5 text-xs text-neutral-500">
                    Source &amp; official releases
                  </p>
                </div>

                <div className="border-t border-white/[0.1] pt-4">
                  <p className="text-xs text-neutral-500 mb-2">Support</p>
                  <a
                    href={SITE_CONFIG.githubIssuesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-neutral-300 transition-colors"
                  >
                    <span>Report an Issue</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
                  </a>
                  <p className="mt-1.5 text-xs text-neutral-500">
                    Bugs &amp; feature requests
                  </p>
                </div>

                <div className="border-t border-white/[0.1] pt-4">
                  <p className="text-xs text-neutral-500 mb-2">Email (Placeholder)</p>
                  <div className="flex items-center gap-2">
                    <a
                      href={`mailto:${SITE_CONFIG.contactEmailPlaceholder}`}
                      className="text-sm font-medium text-white hover:text-neutral-300 transition-colors truncate"
                    >
                      {SITE_CONFIG.contactEmailPlaceholder}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy contact email address"
                      className="inline-flex items-center justify-center w-7 h-7 rounded-md text-neutral-400 hover:text-white hover:bg-white/[0.08] transition-colors shrink-0"
                    >
                      {copiedEmail ? (
                        <Check className="w-3.5 h-3.5 text-white" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                  <p className="mt-1.5 text-xs text-neutral-500">
                    {copiedEmail ? 'Email copied' : 'General inquiries'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Minimal Footer */}
      <footer className="border-t border-white/[0.08] py-12">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <InfuzeLogo size="sm" />
            <div>
              <p className="font-display text-sm font-semibold tracking-[0.14em] text-white">
                {SITE_CONFIG.name}
              </p>
              <p className="text-xs text-neutral-500">{SITE_CONFIG.tagline}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-neutral-500">
            <a href="#about" className="hover:text-white transition-colors">
              Overview
            </a>
            <a href="#screenshots" className="hover:text-white transition-colors">
              Screenshots
            </a>
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#releases" className="hover:text-white transition-colors">
              Releases
            </a>
            <a href="#install" className="hover:text-white transition-colors">
              Install
            </a>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="#admin"
              className="hover:text-white transition-colors inline-flex items-center gap-1 text-neutral-500 hover:text-neutral-300"
              title="Download Analytics Dashboard"
            >
              <Lock className="w-3 h-3" />
              <span>Admin</span>
            </a>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-5 sm:px-8 mt-8 pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-neutral-600">
          <p>
            &copy; {SITE_CONFIG.year} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="font-mono">{SITE_CONFIG.canonicalUrl}</p>
        </div>
      </footer>
    </>
  );
};
