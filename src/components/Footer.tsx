import React from 'react';
import { Lock } from 'lucide-react';
import { InfuzeLogo } from './InfuzeLogo';
import { SITE_CONFIG } from '../config/site';

interface FooterProps {
  onNavigate?: (href: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith('http://') || href.startsWith('https://')) {
      return; // External links open normally
    }
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <footer className="border-t border-white/[0.08] py-12 bg-black text-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-3 group"
          aria-label="INFUZE Home"
        >
          <InfuzeLogo
            size="sm"
            className="transition-transform duration-200 group-hover:scale-[1.05]"
          />
          <div>
            <p className="font-display text-sm font-semibold tracking-[0.14em] text-white">
              {SITE_CONFIG.name}
            </p>
            <p className="text-xs text-neutral-500">{SITE_CONFIG.tagline}</p>
          </div>
        </a>

        {/* Primary and Policy links */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-neutral-400">
          <a
            href="/#about"
            onClick={(e) => handleLinkClick(e, '#about')}
            className="hover:text-white transition-colors"
          >
            Overview
          </a>
          <a
            href="/#screenshots"
            onClick={(e) => handleLinkClick(e, '#screenshots')}
            className="hover:text-white transition-colors"
          >
            Screenshots
          </a>
          <a
            href="/#features"
            onClick={(e) => handleLinkClick(e, '#features')}
            className="hover:text-white transition-colors"
          >
            Features
          </a>
          <a
            href="/#releases"
            onClick={(e) => handleLinkClick(e, '#releases')}
            className="hover:text-white transition-colors"
          >
            Releases
          </a>
          <a
            href="/#install"
            onClick={(e) => handleLinkClick(e, '#install')}
            className="hover:text-white transition-colors"
          >
            Install
          </a>
          <a
            href="/privacy"
            onClick={(e) => handleLinkClick(e, '/privacy')}
            className="hover:text-white transition-colors text-neutral-300 font-medium"
          >
            Privacy Policy
          </a>
          <a
            href="/terms"
            onClick={(e) => handleLinkClick(e, '/terms')}
            className="hover:text-white transition-colors text-neutral-300 font-medium"
          >
            Terms &amp; Conditions
          </a>
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="hover:text-white transition-colors text-neutral-300 font-medium"
          >
            Contact Us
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
            onClick={(e) => handleLinkClick(e, '#admin')}
            className="hover:text-white transition-colors inline-flex items-center gap-1 text-neutral-500 hover:text-neutral-300"
            title="Download Analytics Dashboard"
          >
            <Lock className="w-3 h-3" />
            <span>Admin</span>
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 mt-8 pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-neutral-500">
        <p>
          &copy; {SITE_CONFIG.year} {SITE_CONFIG.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-4 text-neutral-500 font-mono">
          <span>Official Android Media Player</span>
          <span className="text-neutral-700">·</span>
          <span>{SITE_CONFIG.canonicalUrl}</span>
        </div>
      </div>
    </footer>
  );
};
