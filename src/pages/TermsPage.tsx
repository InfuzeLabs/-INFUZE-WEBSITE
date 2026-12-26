import React, { useEffect } from 'react';
import { AlertCircle, ArrowLeft, CheckCircle2, Download, FileCheck, Layers, Scale, ShieldAlert } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface TermsPageProps {
  onNavigate: (href: string) => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigate }) => {
  useEffect(() => {
    document.title = `Terms & Conditions — ${SITE_CONFIG.name} | Android Media Player`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        {/* Navigation Breadcrumb */}
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 text-xs font-medium text-neutral-400 hover:text-white transition-colors mb-8 group"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
          <span>Back to Home</span>
        </button>

        {/* Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.1] bg-white/[0.03] text-xs font-mono text-neutral-400 mb-4">
            <Scale className="w-3 h-3 text-white" />
            <span>Usage Agreement &amp; Disclaimers</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-400 leading-relaxed max-w-2xl">
            Please review these terms governing the download, installation, and use of the INFUZE Android application and website.
          </p>
          <p className="mt-3 text-xs font-mono text-neutral-500">
            Last Updated: December 26, 2026 · Effective Immediately
          </p>
        </div>

        {/* Terms Content */}
        <div className="space-y-10 text-neutral-300">
          {/* Section 1: Acceptance */}
          <section className="glass-surface rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4 text-white">
              <CheckCircle2 className="w-5 h-5 text-white" />
              <h2 className="font-display text-xl font-semibold">1. Acceptance of Terms</h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              By accessing this website (<code className="font-mono text-xs text-neutral-300">{SITE_CONFIG.canonicalUrl}</code>), downloading the INFUZE installation package (<code className="font-mono text-xs text-neutral-300">.apk</code>), or launching the application on any device, you agree to be bound by these Terms &amp; Conditions and our Privacy Policy. If you do not agree to these terms, please do not download, install, or use the application.
            </p>
          </section>

          {/* Section 2: APK Distribution & Sideloading */}
          <section className="glass-surface rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4 text-white">
              <Download className="w-5 h-5 text-white" />
              <h2 className="font-display text-xl font-semibold">2. Direct APK Downloads &amp; Sideloading</h2>
            </div>
            <div className="space-y-4 text-sm sm:text-base text-neutral-400 leading-relaxed">
              <p>
                INFUZE is distributed directly as an official signed Android Application Package (<code className="font-mono text-xs text-neutral-300">.apk</code>) hosted on GitHub Releases:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-neutral-400">
                <li>
                  <strong className="text-neutral-200">Official Channel:</strong> Only download INFUZE directly through our official website or our verified repository (<code className="font-mono text-xs text-neutral-300">{SITE_CONFIG.githubRepo}</code>). We cannot attest to the safety, integrity, or authenticity of APKs downloaded from unverified third-party mirrors or re-packaging sites.
                </li>
                <li>
                  <strong className="text-neutral-200">Android Unknown Apps Permission:</strong> Sideloading an APK outside the Google Play Store requires enabling &ldquo;Install unknown apps&rdquo; in Android device settings. You acknowledge that you install APK packages at your own discretion.
                </li>
                <li>
                  <strong className="text-neutral-200">Integrity Verification:</strong> We publish official SHA-256 cryptographic digests on release cards so users can independently verify that their downloaded file matches our official signed release.
                </li>
              </ul>
            </div>
          </section>

          {/* Section 3: App Usage & Media Disclaimer */}
          <section className="glass-surface rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4 text-white">
              <AlertCircle className="w-5 h-5 text-white" />
              <h2 className="font-display text-xl font-semibold">3. Media Playback &amp; Non-Hosting Disclaimer</h2>
            </div>
            <div className="space-y-4 text-sm sm:text-base text-neutral-400 leading-relaxed">
              <div className="p-4 rounded-xl border border-white/[0.1] bg-white/[0.02]">
                <p className="text-sm font-medium text-white mb-1">
                  INFUZE is a standalone offline playback tool.
                </p>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  INFUZE does NOT host, stream, provide, broadcast, license, or sell any movies, TV shows, music, or video files. The application contains no pre-loaded video catalog.
                </p>
              </div>
              <ul className="list-disc pl-5 space-y-2 text-neutral-400">
                <li>
                  <strong className="text-neutral-200">Personal Media Only:</strong> The software is engineered strictly to decode and render media files that you legitimately own or have lawful permission to view (such as personal home videos, uncopyrighted content, or personal digital copies stored on your device).
                </li>
                <li>
                  <strong className="text-neutral-200">User Responsibility:</strong> You are solely responsible for all content opened or rendered within the application and must comply with all applicable copyright and intellectual property laws in your jurisdiction.
                </li>
              </ul>
            </div>
          </section>

          {/* Section 4: Intellectual Property */}
          <section className="glass-surface rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4 text-white">
              <Layers className="w-5 h-5 text-white" />
              <h2 className="font-display text-xl font-semibold">4. Intellectual Property Rights</h2>
            </div>
            <div className="space-y-4 text-sm sm:text-base text-neutral-400 leading-relaxed">
              <p>
                The INFUZE name, visual identity, website layout, original logo assets, and custom player interface designs are the intellectual property of INFUZE and its creators.
              </p>
              <p>
                Underlying third-party libraries, decoding frameworks, and open-source packages utilized in the project remain governed by their respective licenses (e.g. Apache-2.0, MIT, LGPL). You may not rebrand, repackage with malicious payloads, or redistribute counterfeit binaries of INFUZE.
              </p>
            </div>
          </section>

          {/* Section 5: Warranty Disclaimer */}
          <section className="glass-surface rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4 text-white">
              <ShieldAlert className="w-5 h-5 text-white" />
              <h2 className="font-display text-xl font-semibold">5. Disclaimer of Warranties (&ldquo;As Is&rdquo;)</h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              THE WEBSITE, APPLICATION, AND ALL DOWNLOADABLE PACKAGES ARE PROVIDED ON AN &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo; BASIS WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, COMPATIBILITY WITH ALL ANDROID CHIPSETS OR OPERATING SYSTEM VERSIONS, OR UNINTERRUPTED OPERATION.
            </p>
            <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
              While we continuously test and improve hardware-accelerated playback across popular Android phones and tablets, playback performance depends on device hardware decoding capabilities, container types (e.g., MKV, MP4), and video codecs (e.g., HEVC, AV1, H.264).
            </p>
          </section>

          {/* Section 6: Limitation of Liability */}
          <section className="glass-surface rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4 text-white">
              <Scale className="w-5 h-5 text-white" />
              <h2 className="font-display text-xl font-semibold">6. Limitation of Liability</h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              TO THE FULLEST EXTENT PERMITTED BY LAW, INFUZE AND ITS DEVELOPERS SHALL NOT BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR EXEMPLARY DAMAGES RESULTING FROM THE USE OF, OR INABILITY TO USE, THE WEBSITE OR APPLICATION, INCLUDING DATA LOSS, DEVICE INCOMPATIBILITY, OR MISUSE OF MEDIA FILES.
            </p>
          </section>

          {/* Section 7: Updates to Terms */}
          <section className="glass-surface rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4 text-white">
              <FileCheck className="w-5 h-5 text-white" />
              <h2 className="font-display text-xl font-semibold">7. Modifications to Terms</h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed mb-4">
              We reserve the right to revise or update these Terms &amp; Conditions periodically to reflect updates in app functionality, platform changes, or legal requirements. Updated terms will be published on this page with an updated effective date.
            </p>
            <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-neutral-500">Legal &amp; Policy Inquiries</p>
                <a
                  href={`mailto:${SITE_CONFIG.supportEmail}`}
                  className="font-mono text-sm text-white hover:text-neutral-300 transition-colors"
                >
                  {SITE_CONFIG.supportEmail}
                </a>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-black bg-white rounded-lg hover:bg-neutral-200 transition-colors whitespace-nowrap self-start sm:self-auto"
              >
                Go to Contact Us
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
