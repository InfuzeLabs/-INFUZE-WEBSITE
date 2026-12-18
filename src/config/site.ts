export const SITE_CONFIG = {
  name: 'INFUZE',
  tagline: 'Your Cinema. Your Way.',
  canonicalUrl: 'https://infuze-website.pages.dev',
  githubUrl: 'https://github.com/ansarirafea97-tech/INFUZE',
  githubReleasesUrl: 'https://github.com/ansarirafea97-tech/INFUZE/releases',
  githubIssuesUrl: 'https://github.com/ansarirafea97-tech/INFUZE/issues',
  contactEmailPlaceholder: 'contact@infuze.app',
  year: 2026,
} as const;

/**
 * ============================================================================
 * LATEST APK RELEASE CONFIGURATION
 * ============================================================================
 * Direct GitHub Release asset URL for the latest signed INFUZE Android APK.
 */
export const RELEASE_CONFIG = {
  apkDownloadUrl:
    'https://github.com/ansarirafea97-tech/INFUZE/releases/download/V2.8.5/app-release-2-signed.apk',
  apkFilename: 'app-release-2-signed.apk',
  apkSizeLabel: '21.2 MB',
  versionLabel: 'INFUZE v2.8.5',
  releaseDateLabel: 'December 14, 2026',
  platformLabel: 'Android Signed APK',
  sha256:
    'bfd04ad3fd20b3740d0e9637b5978d57386555018268a5bd91b697975097888c',
  whatsNew: [
    {
      id: 'note-1',
      title: 'Skip Intro for TV episodes',
      detail:
        'Added Skip Intro support for TV episodes with improved Skip Intro button visibility and behavior.',
    },
    {
      id: 'note-2',
      title: 'Refined video player UI & controls',
      detail:
        'Refined player controls visibility and auto-hide behavior alongside improved video player UI and background blur.',
    },
    {
      id: 'note-3',
      title: 'Stability & performance improvements',
      detail:
        'Various bug fixes and playback performance improvements across Android devices.',
    },
  ],
} as const;

export interface ScreenshotSlot {
  id: string;
  tabLabel: string;
  title: string;
  caption: string;
  aspect: 'landscape' | 'portrait';
  imageSrc: string;
  imageAlt: string;
  placeholderSpec: string;
}

export const SCREENSHOT_SLOTS: ScreenshotSlot[] = [
  {
    id: 'playback',
    tabLabel: 'Playback',
    title: 'Widescreen Cinema Player',
    caption:
      'Edge-to-edge widescreen playback on pure black OLED glass with auto-hiding transport controls.',
    aspect: 'landscape',
    imageSrc: '/src/assets/images/screenshot_cinema_still_1797345338704.jpg',
    imageAlt: 'Placeholder preview of INFUZE widescreen cinema playback screen on Android',
    placeholderSpec: 'Screenshot Placeholder · 16:9 Landscape Capture',
  },
  {
    id: 'library',
    tabLabel: 'Library',
    title: 'Curated Poster Library',
    caption:
      'Clean, clutter-free visual browsing for movies, series, and local device folders.',
    aspect: 'portrait',
    imageSrc: '/src/assets/images/screenshot_library_art_1797345342155.jpg',
    imageAlt: 'Placeholder preview of INFUZE vertical poster library interface on Android',
    placeholderSpec: 'Screenshot Placeholder · Portrait Mobile Capture',
  },
  {
    id: 'details',
    tabLabel: 'Details & Audio',
    title: 'Title Details & Track Selection',
    caption:
      'Quick switching for multi-language audio tracks, embedded subtitles, and playback speed.',
    aspect: 'landscape',
    imageSrc: '/src/assets/images/screenshot_noir_still_1797345339201.jpg',
    imageAlt: 'Placeholder preview of INFUZE title details and subtitle overlay on Android',
    placeholderSpec: 'Screenshot Placeholder · 16:9 Overlay Capture',
  },
];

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
