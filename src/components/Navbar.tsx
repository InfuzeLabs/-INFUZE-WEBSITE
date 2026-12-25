import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { InfuzeLogo } from './InfuzeLogo';
import { trackDownload } from '../utils/tracking';
import { SITE_CONFIG } from '../config/site';

interface NavbarProps {
  downloadHref: string;
  downloadFilename: string;
  onDownloadClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

const NAV_LINKS = [
  { label: 'Overview', href: '#about' },
  { label: 'Screenshots', href: '#screenshots' },
  { label: 'Features', href: '#features' },
  { label: 'Releases', href: '#releases' },
  { label: 'Install', href: '#install' },
] as const;

export const Navbar: React.FC<NavbarProps> = ({
  downloadHref,
  downloadFilename,
  onDownloadClick,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-black/80 backdrop-blur-xl border-b border-white/[0.08]'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Zone (logo mark + wordmark, no subtext) */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-white whitespace-nowrap shrink-0 group"
          aria-label="INFUZE Home"
        >
          <InfuzeLogo
            size="sm"
            className="transition-transform duration-200 group-hover:scale-[1.03]"
          />
          <span className="font-display text-base font-semibold tracking-[0.16em]">
            {SITE_CONFIG.name}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-neutral-400 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-white/70 hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action (+ mobile menu toggle on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={downloadHref}
            download={downloadFilename}
            onClick={onDownloadClick ?? trackDownload}
            className="px-4 py-2 text-xs font-semibold text-black bg-white rounded-lg hover:bg-neutral-200 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0"
          >
            Download APK
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-neutral-300 hover:text-white hover:bg-white/[0.06] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Minimal mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden bg-black/95 backdrop-blur-xl border-b border-white/[0.08] px-5 py-4"
        >
          <ul className="flex flex-col divide-y divide-white/[0.06]">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3.5 text-sm font-medium text-neutral-300 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3.5 text-sm font-medium text-neutral-300 hover:text-white transition-colors"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};
