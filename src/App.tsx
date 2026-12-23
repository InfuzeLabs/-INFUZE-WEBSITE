import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FeaturesSection } from './components/FeaturesSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ReleaseAndInstallSection } from './components/ReleaseAndInstallSection';
import { AdminModal } from './components/AdminModal';
import { RELEASE_CONFIG } from './config/site';

export default function App() {
  const [adminModalOpen, setAdminModalOpen] = useState(false);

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

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Navbar
        downloadHref={RELEASE_CONFIG.apkDownloadUrl}
        downloadFilename={RELEASE_CONFIG.apkFilename}
      />

      <main>
        <HeroSection
          downloadHref={RELEASE_CONFIG.apkDownloadUrl}
          downloadFilename={RELEASE_CONFIG.apkFilename}
        />
        <ExperienceSection />
        <FeaturesSection />
        <ReviewsSection />
        <ReleaseAndInstallSection
          downloadHref={RELEASE_CONFIG.apkDownloadUrl}
          downloadFilename={RELEASE_CONFIG.apkFilename}
        />
      </main>

      <AdminModal isOpen={adminModalOpen} onClose={handleCloseAdmin} />
    </div>
  );
}
