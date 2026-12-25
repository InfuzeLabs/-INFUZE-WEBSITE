const GITHUB_REPO = 'InfuzeLabs/INFUZE';
const CACHE_KEY = 'github_latest_release_v1';
const CACHE_TTL_MS = 5 * 60 * 1000;

function pickStableApkRelease(releases) {
  if (!Array.isArray(releases)) return null;
  const stable = releases.filter((r) => r && !r.draft && !r.prerelease);
  if (stable.length === 0) return null;

  const withApk = stable.find(
    (r) =>
      Array.isArray(r.assets) &&
      r.assets.some(
        (a) =>
          (typeof a.name === 'string' && a.name.toLowerCase().endsWith('.apk')) ||
          a.content_type === 'application/vnd.android.package-archive'
      )
  );

  return withApk || stable[0];
}

function normalizeGitHubRelease(release) {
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
    htmlUrl:
      release.html_url || `https://github.com/${GITHUB_REPO}/releases/latest`,
    apkUrl: apkAsset ? apkAsset.browser_download_url : null,
    apkFilename: apkAsset ? apkAsset.name : null,
    apkSizeBytes:
      apkAsset && typeof apkAsset.size === 'number' ? apkAsset.size : null,
    sha256,
  };
}

async function fetchFromGitHub() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'INFUZE-Website',
  };

  const listRes = await fetch(
    `https://api.github.com/repos/${GITHUB_REPO}/releases?per_page=10`,
    { headers }
  );

  if (listRes.ok) {
    const releases = await listRes.json();
    const chosen = pickStableApkRelease(releases);
    if (chosen) {
      return normalizeGitHubRelease(chosen);
    }
  }

  const latestRes = await fetch(
    `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`,
    { headers }
  );

  if (!latestRes.ok) {
    throw new Error(`GitHub API error: ${latestRes.status}`);
  }

  const latest = await latestRes.json();
  return normalizeGitHubRelease(latest);
}

export async function onRequestGet(context) {
  const kv = context.env?.INFUZE_KV;
  let cachedEntry = null;

  if (kv) {
    try {
      const raw = await kv.get(CACHE_KEY);
      if (raw) {
        cachedEntry = JSON.parse(raw);
        if (
          cachedEntry &&
          cachedEntry.data &&
          Date.now() - cachedEntry.fetchedAt < CACHE_TTL_MS
        ) {
          return new Response(JSON.stringify(cachedEntry.data), {
            status: 200,
            headers: {
              'Content-Type': 'application/json',
              'Cache-Control': 'public, max-age=300',
            },
          });
        }
      }
    } catch {
      // Ignore cache read error
    }
  }

  try {
    const data = await fetchFromGitHub();

    if (kv && data) {
      try {
        await kv.put(
          CACHE_KEY,
          JSON.stringify({ fetchedAt: Date.now(), data })
        );
      } catch {
        // Ignore cache write error
      }
    }

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=300',
      },
    });
  } catch (err) {
    if (cachedEntry && cachedEntry.data) {
      return new Response(JSON.stringify(cachedEntry.data), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'public, max-age=60',
        },
      });
    }

    return new Response(
      JSON.stringify({ error: 'Failed to fetch latest GitHub release' }),
      {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}
