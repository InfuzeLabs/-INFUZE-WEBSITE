import React, { useState } from 'react';
import {
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  Copy,
  Lock,
  RefreshCw,
} from 'lucide-react';
import {
  INSTALL_STEPS,
  LatestReleaseInfo,
  RELEASE_METADATA,
  SITE_CONFIG,
} from '../config/site';
import { InfuzeLogo } from './InfuzeLogo';
import { trackDownload } from '../utils/tracking';

interface ReleaseAndInstallSectionProps {
  downloadHref: string;
  downloadFilename: string;
  onDownloadClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  release: LatestReleaseInfo | null;
  releaseLoading: boolean;
  releaseError: string | null;
  onRetryRelease: () => void;
}

export const ReleaseAndInstallSection: React.FC<
  ReleaseAndInstallSectionProps
> = ({
  downloadHref,
  downloadFilename,
  onDownloadClick,
  release,
  releaseLoading,
  releaseError,
  onRetryRelease,
}) => {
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

  const githubReleasesTarget =
    release?.htmlUrl || SITE_CONFIG.githubReleasesUrl;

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
                  <span>{RELEASE_METADATA.platformLabel}</span>
                  {release?.releaseDateLabel ? (
                    <>
                      <span className="text-neutral-600" aria-hidden="true">
                        ·
                      </span>
                      <span>{release.releaseDateLabel}</span>
                    </>
                  ) : releaseLoading ? (
                    <>
                      <span className="text-neutral-600" aria-hidden="true">
                        ·
                      </span>
                      <span className="inline-block h-3 w-24 rounded bg-white/[0.08] animate-pulse" />
                    </>
                  ) : null}
                </div>

                {release ? (
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                    {release.versionLabel}
                  </h3>
                ) : releaseLoading ? (
                  <div
                    aria-label="Loading latest release version"
                    className="h-8 sm:h-9 w-48 rounded-lg bg-white/[0.08] animate-pulse"
                  />
                ) : (
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                    {SITE_CONFIG.name} Latest Release
                  </h3>
                )}

                <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
                  {release?.apkSizeLabel
                    ? `Direct signed APK package for Android devices (${release.apkSizeLabel}).`
                    : 'Direct signed APK package for Android devices from official GitHub Releases.'}
                </p>

                {/* Direct APK package asset readout */}
                <div className="mt-6 pt-5 border-t border-white/[0.08]">
                  <p className="text-xs text-neutral-500 mb-1.5">
                    Release Package
                  </p>
                  {release?.apkFilename ? (
                    <p className="font-mono text-xs text-neutral-300 break-all">
                      {release.apkFilename}
                    </p>
                  ) : releaseLoading ? (
                    <div className="h-4 w-40 rounded bg-white/[0.08] animate-pulse" />
                  ) : (
                    <p className="font-mono text-xs text-neutral-400">
                      Official signed Android APK
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row lg:flex-col gap-3">
                <a
                  href={downloadHref}
                  download={downloadFilename}
                  onClick={onDownloadClick ?? trackDownload}
                  className="inline-flex items-center justify-center gap-2.5 w-full px-6 py-3.5 text-sm font-semibold text-black bg-white rounded-xl hover:bg-neutral-200 active:scale-[0.98] transition-all duration-150 whitespace-nowrap"
                >
                  <ArrowDownToLine className="w-4 h-4" aria-hidden="true" />
                  <span>Download APK</span>
                </a>

                <a
                  href={githubReleasesTarget}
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
                  {release?.shortVersionLabel ? (
                    <span className="font-mono text-xs text-neutral-500 tabular-nums">
                      {release.shortVersionLabel}
                    </span>
                  ) : releaseLoading ? (
                    <span className="inline-block h-4 w-14 rounded bg-white/[0.08] animate-pulse" />
                  ) : null}
                </div>

                {releaseLoading && !release ? (
                  <ul className="divide-y divide-white/[0.08]" aria-label="Loading release notes">
                    {[1, 2, 3].map((item) => (
                      <li key={item} className="py-5 first:pt-6 last:pb-2">
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono text-xs text-neutral-600 tabular-nums shrink-0">
                            0{item}.
                          </span>
                          <div className="flex-1 space-y-2">
                            <div className="h-4 w-3/4 rounded bg-white/[0.08] animate-pulse" />
                            <div className="h-3.5 w-1/2 rounded bg-white/[0.05] animate-pulse" />
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : releaseError && !release ? (
                  <div className="py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-neutral-200">
                        Unable to load release notes right now.
                      </p>
                      <p className="mt-1 text-xs text-neutral-500">
                        You can still download the latest APK or view changelog details on GitHub.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onRetryRelease}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white border border-white/[0.12] rounded-lg hover:bg-white/[0.06] transition-colors shrink-0 self-start sm:self-auto"
                    >
                      <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Retry</span>
                    </button>
                  </div>
                ) : release && release.whatsNew.length > 0 ? (
                  <ul className="divide-y divide-white/[0.08]">
                    {release.whatsNew.map((entry, idx) => (
                      <li key={entry.id} className="py-5 first:pt-6 last:pb-2">
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono text-xs text-neutral-500 tabular-nums shrink-0">
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          <div>
                            <h4 className="font-display text-base font-medium text-white">
                              {entry.title}
                            </h4>
                            {entry.detail && (
                              <p className="mt-1.5 text-sm text-neutral-400 leading-relaxed">
                                {entry.detail}
                              </p>
                            )}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="py-8">
                    <p className="text-sm text-neutral-400">
                      Release notes for this build are published on GitHub Releases.
                    </p>
                  </div>
                )}
              </div>

              {(release?.sha256 || release?.apkSizeLabel) && (
                <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-neutral-500">
                  {release.sha256 ? (
                    <span className="truncate">
                      SHA-256:{' '}
                      <code className="font-mono text-neutral-400">
                        {release.sha256}
                      </code>
                    </span>
                  ) : (
                    <span>Verified GitHub Release Asset</span>
                  )}
                  {release.apkSizeLabel && (
                    <span className="font-mono text-neutral-400 whitespace-nowrap tabular-nums">
                      {release.apkSizeLabel}
                    </span>
                  )}
                </div>
              )}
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
