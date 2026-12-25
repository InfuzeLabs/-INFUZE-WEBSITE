import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FeaturesSection } from './components/FeaturesSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ReleaseAndInstallSection } from './components/ReleaseAndInstallSection';
import { AdminModal } from './components/AdminModal';
import { SITE_CONFIG } from './config/site';
import { useLatestRelease } from './hooks/useLatestRelease';
import { trackDownload } from './utils/tracking';

export default function App() {
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const { release, loading, error, refetch } = useLatestRelease();

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#admin') {
        setAdminModalOpen(true);
      }
    };
    if (window.location.hash === '#admin') {
      setAdminModalOpen(true);
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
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
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Navbar
        downloadHref={downloadHref}
        downloadFilename={downloadFilename}
        onDownloadClick={handleDownloadClick}
      />

      <main>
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
        />
      </main>

      <AdminModal isOpen={adminModalOpen} onClose={handleCloseAdmin} />
    </div>
  );
}
