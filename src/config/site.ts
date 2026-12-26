export const SITE_CONFIG = {
  name: 'INFUZE',
  tagline: 'Your Cinema. Your Way.',
  canonicalUrl: 'https://infuze-website.pages.dev',
  githubRepo: 'InfuzeLabs/INFUZE',
  githubUrl: 'https://github.com/InfuzeLabs/INFUZE',
  githubReleasesUrl: 'https://github.com/InfuzeLabs/INFUZE/releases',
  githubLatestReleaseUrl: 'https://github.com/InfuzeLabs/INFUZE/releases/latest',
  githubIssuesUrl: 'https://github.com/InfuzeLabs/INFUZE/issues',
  supportEmail: 'ansarirafea97@gmail.com',
  contactEmailPlaceholder: 'ansarirafea97@gmail.com',
  year: 2026,
} as const;

export const RELEASE_METADATA = {
  platformLabel: 'Android Signed APK',
  fallbackReleasesUrl: SITE_CONFIG.githubLatestReleaseUrl,
} as const;

export interface WhatsNewItem {
  id: string;
  title: string;
  detail?: string;
}

export interface LatestReleaseInfo {
  tagName: string;
  versionNumber: string;
  shortVersionLabel: string;
  versionLabel: string;
  releaseDateLabel: string;
  publishedAt: string;
  htmlUrl: string;
  apkDownloadUrl: string | null;
  apkFilename: string | null;
  apkSizeBytes: number | null;
  apkSizeLabel: string | null;
  sha256: string | null;
  whatsNew: WhatsNewItem[];
}

export interface FeatureItem {
  number: string;
  title: string;
  description: string;
  meta: string;
  span: 'wide' | 'normal';
}

export const FEATURES: FeatureItem[] = [
  {
    number: '01.',
    title: 'Pure Black OLED Cinema Canvas',
    description:
      'Built from the ground up on true #000000 surfaces. On AMOLED Android screens, interface chrome and letterbox bars vanish completely into the bezel so only the frame remains.',
    meta: 'True #000000 · Zero Glare',
    span: 'wide',
  },
  {
    number: '02.',
    title: 'Broad Format Playback',
    description:
      'Hardware-accelerated decoding engineered for smooth playback across MKV, MP4, HEVC, AV1, and high-bitrate personal video libraries.',
    meta: 'Hardware Accelerated',
    span: 'normal',
  },
  {
    number: '03.',
    title: 'Cinematic Library Browsing',
    description:
      'Clean poster walls and thoughtfully paced typography keep your films and series organized without noisy recommendations or ads.',
    meta: 'Local Media Ready',
    span: 'normal',
  },
  {
    number: '04.',
    title: 'Precision Subtitles & Multi-Track Audio',
    description:
      'Switch audio streams instantly, load external subtitle files, refine font scale and placement, and adjust timing offset with millisecond clarity.',
    meta: 'Audio & Subtitles',
    span: 'wide',
  },
  {
    number: '05.',
    title: 'Fluid Gesture Controls',
    description:
      'Subtle touch gestures for screen brightness, volume, double-tap seeking, and smooth timeline scrubbing—designed for one-handed or landscape viewing.',
    meta: 'Touch First',
    span: 'normal',
  },
  {
    number: '06.',
    title: 'Lightweight & Private',
    description:
      'No mandatory account creation, no subscription paywalls, and no background tracking. Just a focused, fast-loading Android media player.',
    meta: 'Zero Clutter',
    span: 'normal',
  },
];

export interface InstallStep {
  step: string;
  title: string;
  description: string;
}

export const INSTALL_STEPS: InstallStep[] = [
  {
    step: '01',
    title: 'Download the APK',
    description:
      'Tap the Download APK button on this page to save the official INFUZE installation file to your Android phone or tablet.',
  },
  {
    step: '02',
    title: 'Allow Unknown Apps',
    description:
      'Open Android Settings, select Security or Apps → Special app access → Install unknown apps, and allow your browser or file manager.',
  },
  {
    step: '03',
    title: 'Install INFUZE',
    description:
      'Open the downloaded INFUZE APK from your notification shade or Downloads folder and tap Install when prompted.',
  },
  {
    step: '04',
    title: 'Open & Watch',
    description:
      'Launch INFUZE, grant local storage access for your video library, and enjoy your cinema on Android.',
  },
];

export const HERO_BACKDROP_IMAGE =
  '/src/assets/images/hero_cinema_backdrop_1797345339026.jpg';

export interface ExperienceScreenshot {
  id: string;
  label: string;
  imageUrl: string;
  alt: string;
  orientation: 'landscape' | 'portrait';
}

export const EXPERIENCE_SCREENSHOTS: ExperienceScreenshot[] = [
  {
    id: 'home',
    label: 'Home',
    imageUrl:
      'https://raw.githubusercontent.com/ansarirafea97-tech/INFUZE/main/Screenshot_20261215_204037_INFUZE.jpg',
    alt: 'INFUZE Home screen on Android',
    orientation: 'landscape',
  },
  {
    id: 'library',
    label: 'Library',
    imageUrl:
      'https://raw.githubusercontent.com/ansarirafea97-tech/INFUZE/main/Screenshot_20261215_204023_INFUZE.jpg',
    alt: 'INFUZE Library screen on Android',
    orientation: 'portrait',
  },
  {
    id: 'movie-details',
    label: 'Movie Details',
    imageUrl:
      'https://raw.githubusercontent.com/ansarirafea97-tech/INFUZE/main/Screenshot_20261215_204009_INFUZE.jpg',
    alt: 'INFUZE Movie Details screen on Android',
    orientation: 'portrait',
  },
  {
    id: 'video-player',
    label: 'Video Player',
    imageUrl:
      'https://raw.githubusercontent.com/ansarirafea97-tech/INFUZE/main/Screenshot_20261215_203955_INFUZE.jpg',
    alt: 'INFUZE Video Player screen on Android',
    orientation: 'portrait',
  },
  {
    id: 'settings',
    label: 'Settings',
    imageUrl:
      'https://raw.githubusercontent.com/ansarirafea97-tech/INFUZE/main/Screenshot_20261215_204003_INFUZE.jpg',
    alt: 'INFUZE Settings screen on Android',
    orientation: 'portrait',
  },
];
