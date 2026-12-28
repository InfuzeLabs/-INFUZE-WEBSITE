import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FeaturesSection } from './components/FeaturesSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ReleaseAndInstallSection } from './components/ReleaseAndInstallSection';
import { AdminModal } from './components/AdminModal';
import { Footer } from './components/Footer';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { ContactPage } from './pages/ContactPage';
import { SITE_CONFIG } from './config/site';
import { useLatestRelease } from './hooks/useLatestRelease';
import { usePopunder } from './hooks/usePopunder';
import { trackDownload } from './utils/tracking';

const POPUNDER_URL =
  'https://pleased-report.com/b.3gVr0pPS3PpZv/bqmCV/JCZ/DA0G3QNbzskg0zMGzAIS1QLwT-cp3gOsT/Q/ztMcjYkF';

type AppRoute = '/' | '/privacy' | '/terms' | '/contact';

function getNormalizedRoute(): AppRoute {
  const pathname = window.location.pathname.toLowerCase().replace(/\/$/, '') || '/';
  const hash = window.location.hash.toLowerCase();

  if (pathname === '/privacy' || hash === '#privacy' || hash === '#/privacy') {
    return '/privacy';
  }
  if (pathname === '/terms' || hash === '#terms' || hash === '#/terms') {
    return '/terms';
  }
  if (pathname === '/contact' || hash === '#contact-us' || hash === '#/contact' || hash === '#contact') {
    return '/contact';
  }
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(getNormalizedRoute());
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const { release, loading, error, refetch } = useLatestRelease();
  usePopunder(POPUNDER_URL, route === '/' && !adminModalOpen);

  useEffect(() => {
    const handleUrlChange = () => {
      if (window.location.hash === '#admin') {
        setAdminModalOpen(true);
      }
      const newRoute = getNormalizedRoute();
      setRoute(newRoute);
    };

    if (window.location.hash === '#admin') {
      setAdminModalOpen(true);
    }

    window.addEventListener('popstate', handleUrlChange);
    window.addEventListener('hashchange', handleUrlChange);
    return () => {
      window.removeEventListener('popstate', handleUrlChange);
      window.removeEventListener('hashchange', handleUrlChange);
    };
  }, []);

  const handleCloseAdmin = () => {
    setAdminModalOpen(false);
    if (window.location.hash === '#admin') {
      history.pushState(
        '',
        document.title,
        window.location.pathname + window.location.search
      );
    }
  };

  const navigate = useCallback((target: string) => {
    if (target === '#admin') {
      setAdminModalOpen(true);
      return;
    }

    // Anchor on Home page or cross-page anchor
    if (target.startsWith('#') || target.startsWith('/#')) {
      const hash = target.startsWith('/#') ? target.slice(1) : target;
      if (route !== '/') {
        window.history.pushState({}, '', '/' + hash);
        setRoute('/');
        setTimeout(() => {
          const el = document.querySelector(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 60);
      } else {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
      return;
    }

    // Direct path navigation
    const targetPath = (target.toLowerCase().replace(/\/$/, '') || '/') as AppRoute;
    if (targetPath === '/privacy' || targetPath === '/terms' || targetPath === '/contact' || targetPath === '/') {
      window.history.pushState({}, '', targetPath);
      setRoute(targetPath);
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    // Fallback
    window.location.assign(target);
  }, [route]);

  // Update document title dynamically based on active route
  useEffect(() => {
    if (route === '/privacy') {
      document.title = `Privacy Policy — ${SITE_CONFIG.name} | Android Media Player`;
    } else if (route === '/terms') {
      document.title = `Terms & Conditions — ${SITE_CONFIG.name} | Android Media Player`;
    } else if (route === '/contact') {
      document.title = `Contact Us — ${SITE_CONFIG.name} | Android Media Player`;
    } else {
      document.title = `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline} | Android Media Player`;
    }
  }, [route]);

  const downloadHref =
    release?.apkDownloadUrl || SITE_CONFIG.githubLatestReleaseUrl;
  const downloadFilename = release?.apkFilename || '';

  const handleDownloadClick = useCallback(
    async (e: React.MouseEvent<HTMLAnchorElement>) => {
      trackDownload();

      // If direct APK URL is already resolved, let the native <a download> handle it
      if (release?.apkDownloadUrl) {
        return;
      }

      // Otherwise resolve live APK URL on-demand before navigating
      e.preventDefault();
      const latest = await refetch();
      if (latest?.apkDownloadUrl) {
        const link = document.createElement('a');
        link.href = latest.apkDownloadUrl;
        link.download = latest.apkFilename || '';
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        link.remove();
      } else {
        window.location.assign(
          latest?.htmlUrl || SITE_CONFIG.githubLatestReleaseUrl
        );
      }
    },
    [release, refetch]
  );

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black flex flex-col justify-between">
      <Navbar
        downloadHref={downloadHref}
        downloadFilename={downloadFilename}
        onDownloadClick={handleDownloadClick}
        currentPath={route}
        onNavigate={navigate}
      />

      <main className="flex-1">
        {route === '/privacy' ? (
          <>
            <PrivacyPolicyPage onNavigate={navigate} />
            <Footer onNavigate={navigate} />
          </>
        ) : route === '/terms' ? (
          <>
            <TermsPage onNavigate={navigate} />
            <Footer onNavigate={navigate} />
          </>
        ) : route === '/contact' ? (
          <>
            <ContactPage onNavigate={navigate} />
            <Footer onNavigate={navigate} />
          </>
        ) : (
          <>
            <HeroSection
              downloadHref={downloadHref}
              downloadFilename={downloadFilename}
              onDownloadClick={handleDownloadClick}
            />
            <ExperienceSection />
            <FeaturesSection />
            <ReviewsSection />
            <ReleaseAndInstallSection
              downloadHref={downloadHref}
              downloadFilename={downloadFilename}
              onDownloadClick={handleDownloadClick}
              release={release}
              releaseLoading={loading}
              releaseError={error}
              onRetryRelease={refetch}
              onNavigate={navigate}
            />
          </>
        )}
      </main>

      <AdminModal isOpen={adminModalOpen} onClose={handleCloseAdmin} />
    </div>
  );
}
