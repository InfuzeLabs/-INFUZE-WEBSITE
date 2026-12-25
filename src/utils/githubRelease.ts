import {
  LatestReleaseInfo,
  SITE_CONFIG,
  WhatsNewItem,
} from '../config/site';

interface ApiReleasePayload {
  tagName: string;
  name: string;
  publishedAt: string;
  body: string;
  htmlUrl: string;
  apkUrl: string | null;
  apkFilename: string | null;
  apkSizeBytes: number | null;
  sha256: string | null;
}

interface GitHubAsset {
  name?: string;
  content_type?: string;
  size?: number;
  digest?: string;
  browser_download_url?: string;
}

interface GitHubRelease {
  tag_name?: string;
  name?: string;
  draft?: boolean;
  prerelease?: boolean;
  published_at?: string;
  created_at?: string;
  body?: string;
  html_url?: string;
  assets?: GitHubAsset[];
}

function stripMarkdownFormatting(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^#{1,6}\s+/, '')
    .trim();
}

export function parseWhatsNew(body: string): WhatsNewItem[] {
  if (!body || !body.trim()) {
    return [];
  }

  const lines = body
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    // Skip generic section headers like "What's New", "## Changelog", etc.
    .filter((line) => {
      const clean = stripMarkdownFormatting(line)
        .replace(/[:\-–—]+$/, '')
        .trim()
        .toLowerCase();
      return (
        clean !== "what's new" &&
        clean !== 'whats new' &&
        clean !== 'changelog' &&
        clean !== 'release notes'
      );
    });

  if (lines.length === 0) {
    return [];
  }

  const items: string[] = [];

  for (const rawLine of lines) {
    // Strip bullet or numbered list markers
    const withoutBullet = rawLine
      .replace(/^[-*•+]\s+/, '')
      .replace(/^\d+[.)]\s+/, '');
    const cleaned = stripMarkdownFormatting(withoutBullet);
    if (!cleaned) continue;

    // If a line is a multi-sentence paragraph (no bullet prefix), split into crisp entries
    const isBullet = /^([-*•+]|\d+[.)])\s+/.test(rawLine);
    if (!isBullet && cleaned.length > 90) {
      const sentences = cleaned
        .split(/(?<=[.!?])\s+(?=[A-Z0-9])/)
        .map((s) => s.trim())
        .filter(Boolean);
      if (sentences.length > 1) {
        items.push(...sentences);
        continue;
      }
    }

    items.push(cleaned);
  }

  return items.slice(0, 8).map((entry, idx) => {
    // Split "Title: detail" or "Title — detail" if clearly structured
    const separatorMatch = entry.match(/^([^:—–]{4,48})(?::\s+|\s+[—–-]\s+)(.+)$/);
    if (separatorMatch) {
      return {
        id: `note-${idx + 1}`,
        title: separatorMatch[1].trim(),
        detail: separatorMatch[2].trim(),
      };
    }

    return {
      id: `note-${idx + 1}`,
      title: entry,
    };
  });
}

export function formatBytes(bytes: number | null | undefined): string | null {
  if (typeof bytes !== 'number' || !Number.isFinite(bytes) || bytes <= 0) {
    return null;
  }
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) {
    return `${mb.toFixed(1)} MB`;
  }
  const kb = bytes / 1024;
  return `${Math.round(kb)} KB`;
}

export function formatReleaseDate(isoDate: string): string {
  if (!isoDate) return '';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return '';
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function extractVersionNumber(tagName: string, releaseName: string): string {
  const fromTag = tagName.trim().replace(/^v/i, '');
  if (fromTag) return fromTag;

  const match = releaseName.match(/(\d+(?:\.\d+)+)/);
  if (match) return match[1];

  return releaseName.trim();
}

function buildLatestReleaseInfo(payload: ApiReleasePayload): LatestReleaseInfo {
  const versionNumber = extractVersionNumber(payload.tagName, payload.name);
  const shortVersionLabel = versionNumber ? `v${versionNumber}` : payload.tagName;
  const versionLabel = versionNumber
    ? `${SITE_CONFIG.name} ${shortVersionLabel}`
    : payload.name || SITE_CONFIG.name;

  return {
    tagName: payload.tagName,
    versionNumber,
    shortVersionLabel,
    versionLabel,
    releaseDateLabel: formatReleaseDate(payload.publishedAt),
    publishedAt: payload.publishedAt,
    htmlUrl: payload.htmlUrl || SITE_CONFIG.githubLatestReleaseUrl,
    apkDownloadUrl: payload.apkUrl,
    apkFilename: payload.apkFilename,
    apkSizeBytes: payload.apkSizeBytes,
    apkSizeLabel: formatBytes(payload.apkSizeBytes),
    sha256: payload.sha256,
    whatsNew: parseWhatsNew(payload.body),
  };
}

function normalizeGitHubApiRelease(release: GitHubRelease): ApiReleasePayload {
  const assets = Array.isArray(release.assets) ? release.assets : [];
  const apkAsset =
    assets.find(
      (a) => typeof a.name === 'string' && a.name.toLowerCase().endsWith('.apk')
    ) ||
    assets.find(
      (a) => a.content_type === 'application/vnd.android.package-archive'
    ) ||
    null;

  const digest =
    apkAsset && typeof apkAsset.digest === 'string' ? apkAsset.digest : '';
  const sha256 = digest.startsWith('sha256:')
    ? digest.slice('sha256:'.length)
    : null;

  return {
    tagName: release.tag_name || '',
    name: release.name || release.tag_name || '',
    publishedAt: release.published_at || release.created_at || '',
    body: typeof release.body === 'string' ? release.body : '',
    htmlUrl: release.html_url || SITE_CONFIG.githubLatestReleaseUrl,
    apkUrl: apkAsset?.browser_download_url || null,
    apkFilename: apkAsset?.name || null,
    apkSizeBytes: typeof apkAsset?.size === 'number' ? apkAsset.size : null,
    sha256,
  };
}

async function fetchDirectFromGitHub(): Promise<ApiReleasePayload> {
  const headers = {
    Accept: 'application/vnd.github+json',
  };

  const listRes = await fetch(
    `https://api.github.com/repos/${SITE_CONFIG.githubRepo}/releases?per_page=10`,
    { headers }
  );

  if (listRes.ok) {
    const releases = (await listRes.json()) as GitHubRelease[];
    if (Array.isArray(releases)) {
      const stable = releases.filter((r) => r && !r.draft && !r.prerelease);
      const withApk = stable.find(
        (r) =>
          Array.isArray(r.assets) &&
          r.assets.some(
            (a) =>
              (typeof a.name === 'string' &&
                a.name.toLowerCase().endsWith('.apk')) ||
              a.content_type === 'application/vnd.android.package-archive'
          )
      );
      const chosen = withApk || stable[0];
      if (chosen) {
        return normalizeGitHubApiRelease(chosen);
      }
    }
  }

  const latestRes = await fetch(
    `https://api.github.com/repos/${SITE_CONFIG.githubRepo}/releases/latest`,
    { headers }
  );

  if (!latestRes.ok) {
    throw new Error(`Unable to load release info (${latestRes.status})`);
  }

  const latest = (await latestRes.json()) as GitHubRelease;
  return normalizeGitHubApiRelease(latest);
}

export async function fetchLatestRelease(): Promise<LatestReleaseInfo> {
  try {
    const proxyRes = await fetch('/api/release/latest', {
      headers: { Accept: 'application/json' },
    });
    if (proxyRes.ok) {
      const payload = (await proxyRes.json()) as ApiReleasePayload;
      if (payload && (payload.tagName || payload.apkUrl)) {
        return buildLatestReleaseInfo(payload);
      }
    }
  } catch {
    // Fall back to direct GitHub Releases API request
  }

  const directPayload = await fetchDirectFromGitHub();
  return buildLatestReleaseInfo(directPayload);
}
