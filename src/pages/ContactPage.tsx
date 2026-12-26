import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Bug,
  Check,
  Copy,
  Github,
  Mail,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface ContactPageProps {
  onNavigate: (href: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = `Contact Us — ${SITE_CONFIG.name} | Android Media Player`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.supportEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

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
            <Mail className="w-3 h-3 text-white" />
            <span>Developer Support &amp; Inquiries</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            Contact Us
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-400 leading-relaxed max-w-2xl">
            Have questions, feedback, or a bug to report? Connect directly with the developer through verified support channels or our open GitHub repository.
          </p>
        </div>

        {/* Primary Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Card 1: Direct Support Email */}
          <div className="glass-surface-elevated rounded-2xl p-7 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-white/[0.08] flex items-center justify-center text-white mb-5">
                <Mail className="w-5 h-5" />
              </div>
              <p className="text-xs font-medium text-neutral-500 mb-1">
                Official Support Email
              </p>
              <h2 className="font-display text-xl font-semibold text-white tracking-tight mb-2">
                Direct Developer Email
              </h2>
              <p className="text-sm text-neutral-400 leading-relaxed">
                For general questions, review removal requests, or direct correspondence with the developer.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-white/[0.08]">
              <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                <a
                  href={`mailto:${SITE_CONFIG.supportEmail}`}
                  className="font-mono text-xs sm:text-sm text-white hover:text-neutral-300 transition-colors truncate"
                >
                  {SITE_CONFIG.supportEmail}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy support email address"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-neutral-400 hover:text-white hover:bg-white/[0.08] transition-colors shrink-0"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-white" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-neutral-500">
                  {copied ? 'Copied to clipboard' : 'Click to copy or compose'}
                </span>
                <a
                  href={`mailto:${SITE_CONFIG.supportEmail}`}
                  className="text-xs font-medium text-white hover:text-neutral-300 transition-colors underline underline-offset-4"
                >
                  Open in Mail app
                </a>
              </div>
            </div>
          </div>

          {/* Card 2: GitHub Repository & Issues */}
          <div className="glass-surface-elevated rounded-2xl p-7 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-white/[0.08] flex items-center justify-center text-white mb-5">
                <Github className="w-5 h-5" />
              </div>
              <p className="text-xs font-medium text-neutral-500 mb-1">
                Open Source &amp; Issue Tracker
              </p>
              <h2 className="font-display text-xl font-semibold text-white tracking-tight mb-2">
                GitHub Repository
              </h2>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Report playback bugs, suggest new capabilities, or check release commit logs on the official repository.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-white/[0.08] space-y-2.5">
              <a
                href={SITE_CONFIG.githubIssuesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl border border-white/[0.12] text-xs sm:text-sm font-medium text-white hover:bg-white/[0.06] transition-colors"
              >
                <span>Report an Issue on GitHub</span>
                <ArrowUpRight className="w-4 h-4 text-neutral-400" />
              </a>

              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl border border-white/[0.08] text-xs sm:text-sm font-medium text-neutral-300 hover:text-white hover:bg-white/[0.04] transition-colors"
              >
                <span>Browse {SITE_CONFIG.githubRepo}</span>
                <ArrowUpRight className="w-4 h-4 text-neutral-500" />
              </a>
            </div>
          </div>
        </div>

        {/* Structured Support Guidance */}
        <div className="glass-surface rounded-2xl p-7 sm:p-8 space-y-8">
          <div>
            <h2 className="font-display text-xl font-semibold text-white mb-2">
              Helpful Guidelines for Bug Reports
            </h2>
            <p className="text-sm text-neutral-400 leading-relaxed">
              To help us diagnose playback issues quickly, please include these details when opening an issue or writing to us:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white text-sm font-medium">
                <Bug className="w-4 h-4 text-neutral-400" />
                <span>1. Device &amp; OS</span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Android device model, manufacturer, and Android version (e.g. Samsung Galaxy S23, Android 14).
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white text-sm font-medium">
                <Sparkles className="w-4 h-4 text-neutral-400" />
                <span>2. Video Format</span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Container format and codec (e.g. MKV with HEVC/H.265 or MP4 with AAC audio, embedded ASS subtitles).
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white text-sm font-medium">
                <MessageSquare className="w-4 h-4 text-neutral-400" />
                <span>3. Reproduction</span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                A brief description of the steps that lead to the issue (e.g. audio track switching, subtitle offset, seek scrub).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
