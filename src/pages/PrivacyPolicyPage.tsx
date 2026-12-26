import React, { useEffect } from 'react';
import { ArrowLeft, Cookie, Download, EyeOff, FileText, Lock, MessageSquare, Shield, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface PrivacyPolicyPageProps {
  onNavigate: (href: string) => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onNavigate }) => {
  useEffect(() => {
    document.title = `Privacy Policy — ${SITE_CONFIG.name} | Android Media Player`;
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
            <Shield className="w-3 h-3 text-white" />
            <span>Privacy &amp; Data Transparency</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            Privacy Policy
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-400 leading-relaxed max-w-2xl">
            At INFUZE, privacy is an architectural principle, not an afterthought. This policy provides complete transparency regarding download start tracking, user reviews, cookies, and local media playback.
          </p>
          <p className="mt-3 text-xs font-mono text-neutral-500">
            Last Updated: December 26, 2026 · Effective Immediately
          </p>
        </div>

        {/* Content Cards */}
        <div className="space-y-10 text-neutral-300">
          {/* Section 1: Core Philosophy */}
          <section className="glass-surface rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4 text-white">
              <EyeOff className="w-5 h-5 text-white" />
              <h2 className="font-display text-xl font-semibold">1. Zero-Telemetry App Philosophy</h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              The INFUZE Android application does not require you to create an account, register an email address, or link third-party profiles. It operates strictly as an offline-capable, local media player. We do not track, collect, or transmit your watch history, media filenames, personal video libraries, or playback habits to our servers or any third-party advertising network.
            </p>
          </section>

          {/* Section 2: Download Analytics */}
          <section className="glass-surface rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4 text-white">
              <Download className="w-5 h-5 text-white" />
              <h2 className="font-display text-xl font-semibold">2. APK Download Analytics</h2>
            </div>
            <div className="space-y-4 text-sm sm:text-base text-neutral-400 leading-relaxed">
              <p>
                When you click the <strong className="text-white font-medium">Download APK</strong> button on our website, a lightweight download start event is recorded via our backend endpoint (<code className="font-mono text-xs text-neutral-300 bg-white/[0.05] px-1.5 py-0.5 rounded">/api/downloads/track</code>).
              </p>
              <ul className="list-disc pl-5 space-y-2 text-neutral-400">
                <li>
                  <strong className="text-neutral-200">What is recorded:</strong> An anonymous event timestamp and standard browser <code className="font-mono text-xs text-neutral-300">User-Agent</code> string.
                </li>
                <li>
                  <strong className="text-neutral-200">What is NOT recorded:</strong> We do not associate downloads with your personal name, email address, physical location, or device identifiers.
                </li>
                <li>
                  <strong className="text-neutral-200">Purpose:</strong> These events are used solely by the website owner to measure release adoption rates across days and weeks, and to prevent abusive traffic automation.
                </li>
                <li>
                  <strong className="text-neutral-200">Important distinction:</strong> We track <em className="text-white not-italic font-medium">download starts</em>, not completed installations, because web browsers cannot verify whether a file finished downloading or was installed on your Android device.
                </li>
              </ul>
            </div>
          </section>

          {/* Section 3: Ratings & Reviews */}
          <section className="glass-surface rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4 text-white">
              <MessageSquare className="w-5 h-5 text-white" />
              <h2 className="font-display text-xl font-semibold">3. Community Ratings &amp; Reviews</h2>
            </div>
            <div className="space-y-4 text-sm sm:text-base text-neutral-400 leading-relaxed">
              <p>
                Visitors have the option to voluntarily share feedback about their experience with INFUZE. When submitting a review, the following data is processed:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-neutral-400">
                <li>
                  <strong className="text-neutral-200">Display Name:</strong> A chosen name or alias (max 50 characters) displayed publicly alongside your comment.
                </li>
                <li>
                  <strong className="text-neutral-200">Rating &amp; Comment:</strong> A 1–5 star rating and your written feedback (max 500 characters).
                </li>
                <li>
                  <strong className="text-neutral-200">IP Address for Spam Prevention:</strong> Client IP headers (<code className="font-mono text-xs text-neutral-300">CF-Connecting-IP</code>) are checked temporarily on the server to enforce our 60-second submission rate limit and protect our community from automated bots and abusive spam flooding.
                </li>
                <li>
                  <strong className="text-neutral-200">Content Moderation:</strong> Reviews pass automated filter rules for restricted spam words and abusive language before publication. Valid reviews are published immediately.
                </li>
              </ul>
              <p>
                If you wish to remove a review you previously submitted, you can request its deletion at any time by contacting us with your display name and review details.
              </p>
            </div>
          </section>

          {/* Section 4: Cookies & Storage */}
          <section className="glass-surface rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4 text-white">
              <Cookie className="w-5 h-5 text-white" />
              <h2 className="font-display text-xl font-semibold">4. Cookies &amp; Browser Storage</h2>
            </div>
            <div className="space-y-4 text-sm sm:text-base text-neutral-400 leading-relaxed">
              <p>
                <strong className="text-white">General Visitors: Zero Tracking Cookies.</strong> The public INFUZE website does not store tracking cookies, third-party marketing pixels, social media beacons, or behavioral identifiers on your browser.
              </p>
              <p>
                <strong className="text-white">Admin Dashboard Session:</strong> Only when the website administrator securely logs in to view download statistics or manage reviews is a single strictly necessary <code className="font-mono text-xs text-neutral-300 bg-white/[0.05] px-1.5 py-0.5 rounded">infuze_admin_session</code> cookie issued with <code className="font-mono text-xs text-neutral-300">HttpOnly</code>, <code className="font-mono text-xs text-neutral-300">SameSite=Lax</code>, and secure attributes. Public visitors never receive this cookie.
              </p>
              <p>
                <strong className="text-white">Edge &amp; In-Memory Caching:</strong> Public release metadata from the GitHub Releases API is temporarily cached on our edge/server for 5 minutes to prevent GitHub API rate limiting and ensure rapid page delivery.
              </p>
            </div>
          </section>

          {/* Section 5: Android App Device Permissions */}
          <section className="glass-surface rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4 text-white">
              <Lock className="w-5 h-5 text-white" />
              <h2 className="font-display text-xl font-semibold">5. Android Application Device Permissions</h2>
            </div>
            <div className="space-y-4 text-sm sm:text-base text-neutral-400 leading-relaxed">
              <p>
                When installing and using the INFUZE APK on your Android device:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-neutral-400">
                <li>
                  <strong className="text-neutral-200">Media &amp; Storage Access:</strong> The app requests storage/media read access solely to index, thumbnail, and play video and subtitle files stored on your local device or SD card.
                </li>
                <li>
                  <strong className="text-neutral-200">Hardware Acceleration:</strong> The app utilizes Android media codecs and GPU rendering for smooth playback with zero network transmission.
                </li>
                <li>
                  <strong className="text-neutral-200">No Background Tracking:</strong> The application does not run hidden background services, track your geolocation, access your contacts, or read your personal communications.
                </li>
              </ul>
            </div>
          </section>

          {/* Section 6: Infrastructure & Third-Party Services */}
          <section className="glass-surface rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4 text-white">
              <ShieldCheck className="w-5 h-5 text-white" />
              <h2 className="font-display text-xl font-semibold">6. Infrastructure &amp; Distribution</h2>
            </div>
            <div className="space-y-4 text-sm sm:text-base text-neutral-400 leading-relaxed">
              <p>
                INFUZE relies on trusted developer platforms:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-neutral-400">
                <li>
                  <strong className="text-neutral-200">Cloudflare Pages:</strong> Hosts the landing website, providing global edge caching, DDoS protection, and SSL termination.
                </li>
                <li>
                  <strong className="text-neutral-200">GitHub Releases (<code className="font-mono text-xs text-neutral-300">InfuzeLabs/INFUZE</code>):</strong> Stores and distributes signed release packages (`.apk`) and changelog notes. When you download an APK, your browser connects directly to GitHub&apos;s release CDN.
                </li>
                <li>
                  <strong className="text-neutral-200">Google Search Console:</strong> A verification token (<code className="font-mono text-xs text-neutral-300">googleb7bf346cccf7e8fb.html</code>) is hosted on the domain to confirm domain ownership for search indexing and crawl health.
                </li>
              </ul>
            </div>
          </section>

          {/* Section 7: Contact & Rights */}
          <section className="glass-surface rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4 text-white">
              <FileText className="w-5 h-5 text-white" />
              <h2 className="font-display text-xl font-semibold">7. Contact &amp; Data Subject Inquiries</h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed mb-4">
              If you have any questions about this Privacy Policy, wish to request review removal, or have feedback regarding our privacy practices, please contact us directly:
            </p>
            <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-neutral-500">Official Support Email</p>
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
