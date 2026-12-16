import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FeaturesSection } from './components/FeaturesSection';
import { ReleaseAndInstallSection } from './components/ReleaseAndInstallSection';
import { RELEASE_CONFIG } from './config/site';

export default function App() {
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
        <ReleaseAndInstallSection
          downloadHref={RELEASE_CONFIG.apkDownloadUrl}
          downloadFilename={RELEASE_CONFIG.apkFilename}
        />
      </main>
    </div>
  );
}
