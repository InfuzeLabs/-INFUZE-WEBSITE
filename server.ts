import express from 'express';
import cookieParser from 'cookie-parser';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, 'data');
const DOWNLOADS_FILE = path.join(DATA_DIR, 'downloads.json');
const REVIEWS_FILE = path.join(DATA_DIR, 'reviews.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Ensure downloads json exists
if (!fs.existsSync(DOWNLOADS_FILE)) {
  fs.writeFileSync(DOWNLOADS_FILE, JSON.stringify([], null, 2), 'utf-8');
}

// Ensure reviews json exists
if (!fs.existsSync(REVIEWS_FILE)) {
  fs.writeFileSync(REVIEWS_FILE, JSON.stringify([], null, 2), 'utf-8');
}

interface DownloadEvent {
  id: string;
  timestamp: number;
  userAgent?: string;
}

interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  createdAt: number;
  status: 'approved' | 'rejected';
  ip?: string;
}

function readDownloads(): DownloadEvent[] {
  try {
    const data = fs.readFileSync(DOWNLOADS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function writeDownloads(events: DownloadEvent[]) {
  try {
    fs.writeFileSync(DOWNLOADS_FILE, JSON.stringify(events, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to write downloads data:', err);
  }
}

function readReviews(): Review[] {
  try {
    const data = fs.readFileSync(REVIEWS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function writeReviews(reviews: Review[]) {
  try {
    fs.writeFileSync(REVIEWS_FILE, JSON.stringify(reviews, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to write reviews data:', err);
  }
}

// Inappropriate content filter
const BANNED_WORDS = ['spam', 'scam', 'viagra', 'casino', 'fuck', 'shit', 'bitch', 'cunt', 'asshole'];
function containsInappropriateContent(text: string): boolean {
  const lower = text.toLowerCase();
  return BANNED_WORDS.some((word) => lower.includes(word));
}

const ADMIN_USER = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASS = process.env.ADMIN_PASSWORD || 'infuze_secure_admin_2026';
const SESSION_TOKEN = 'infuze_admin_auth_token_secret_9988';

const GITHUB_REPO = 'InfuzeLabs/INFUZE';
const RELEASE_CACHE_TTL_MS = 5 * 60 * 1000;

interface NormalizedReleaseResponse {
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

let cachedRelease: { fetchedAt: number; data: NormalizedReleaseResponse } | null = null;

function pickStableApkRelease(releases: any[]): any | null {
  if (!Array.isArray(releases)) return null;
  const stable = releases.filter((r) => r && !r.draft && !r.prerelease);
  if (stable.length === 0) return null;

  const withApk = stable.find(
    (r) =>
      Array.isArray(r.assets) &&
      r.assets.some(
        (a: any) =>
          (typeof a.name === 'string' && a.name.toLowerCase().endsWith('.apk')) ||
          a.content_type === 'application/vnd.android.package-archive'
      )
  );

  return withApk || stable[0];
}

function normalizeGitHubRelease(release: any): NormalizedReleaseResponse {
  const assets = Array.isArray(release.assets) ? release.assets : [];
  const apkAsset =
    assets.find(
      (a: any) => typeof a.name === 'string' && a.name.toLowerCase().endsWith('.apk')
    ) ||
    assets.find(
      (a: any) => a.content_type === 'application/vnd.android.package-archive'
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

async function fetchLatestGitHubRelease(): Promise<NormalizedReleaseResponse> {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'INFUZE-Website',
  };

  const listRes = await fetch(
    `https://api.github.com/repos/${GITHUB_REPO}/releases?per_page=10`,
    { headers }
  );

  if (listRes.ok) {
    const releases = (await listRes.json()) as any[];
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

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());
  app.use(cookieParser());

  // Middleware to verify admin session
  const requireAdmin = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const token = req.cookies?.infuze_admin_session;
    if (token && token === SESSION_TOKEN) {
      next();
    } else {
      res.status(401).json({ error: 'Unauthorized access' });
    }
  };

  // 0. Latest Stable GitHub Release (Public, cached for 5 minutes)
  app.get('/api/release/latest', async (_req, res) => {
    if (
      cachedRelease &&
      Date.now() - cachedRelease.fetchedAt < RELEASE_CACHE_TTL_MS
    ) {
      res.setHeader('Cache-Control', 'public, max-age=300');
      return res.json(cachedRelease.data);
    }

    try {
      const data = await fetchLatestGitHubRelease();
      cachedRelease = { fetchedAt: Date.now(), data };
      res.setHeader('Cache-Control', 'public, max-age=300');
      return res.json(data);
    } catch {
      if (cachedRelease) {
        res.setHeader('Cache-Control', 'public, max-age=60');
        return res.json(cachedRelease.data);
      }
      return res.status(502).json({ error: 'Failed to fetch latest GitHub release' });
    }
  });

  // 1. Track download start
  app.post('/api/downloads/track', (req, res) => {
    try {
      const events = readDownloads();
      const newEvent: DownloadEvent = {
        id: 'dl_' + Math.random().toString(36).substr(2, 9) + Date.now().toString(36),
        timestamp: Date.now(),
        userAgent: req.headers['user-agent'] || 'unknown',
      };
      events.push(newEvent);
      writeDownloads(events);
      res.json({ success: true, total: events.length });
    } catch (err) {
      res.status(500).json({ error: 'Failed to track download' });
    }
  });

  // 2. Admin Login
  app.post('/api/admin/login', (req, res) => {
    const { username, password } = req.body;
    if (username === ADMIN_USER && password === ADMIN_PASS) {
      res.cookie('infuze_admin_session', SESSION_TOKEN, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });
      res.json({ success: true });
    } else {
      res.status(401).json({ error: 'Invalid username or password' });
    }
  });

  // 3. Verify Admin Session
  app.get('/api/admin/verify', (req, res) => {
    const token = req.cookies?.infuze_admin_session;
    if (token && token === SESSION_TOKEN) {
      res.json({ authenticated: true });
    } else {
      res.json({ authenticated: false });
    }
  });

  // 4. Admin Logout
  app.post('/api/admin/logout', (req, res) => {
    res.clearCookie('infuze_admin_session');
    res.json({ success: true });
  });

  // 5. Get Download Analytics Stats (Admin only)
  app.get('/api/downloads/stats', requireAdmin, (req, res) => {
    try {
      const events = readDownloads();
      const now = Date.now();
      const oneDayMs = 24 * 60 * 60 * 1000;
      
      const todayDate = new Date(now);
      todayDate.setUTCHours(0, 0, 0, 0);
      const todayStart = todayDate.getTime();

      const sevenDaysAgo = now - 7 * oneDayMs;
      const thirtyDaysAgo = now - 30 * oneDayMs;

      const total = events.length;
      const today = events.filter((e) => e.timestamp >= todayStart).length;
      const last7Days = events.filter((e) => e.timestamp >= sevenDaysAgo).length;
      const last30Days = events.filter((e) => e.timestamp >= thirtyDaysAgo).length;

      const recent = [...events]
        .sort((a, b) => b.timestamp - a.timestamp)
        .slice(0, 50);

      res.json({
        total,
        today,
        last7Days,
        last30Days,
        recent,
      });
    } catch (err) {
      res.status(500).json({ error: 'Failed to retrieve stats' });
    }
  });

  // 6. Get Approved Reviews (Public)
  app.get('/api/reviews', (req, res) => {
    try {
      const reviews = readReviews();
      const approved = reviews.filter((r) => r.status === 'approved');
      
      const totalReviews = approved.length;
      const avgRating =
        totalReviews > 0
          ? Number(
              (
                approved.reduce((sum, r) => sum + r.rating, 0) / totalReviews
              ).toFixed(1)
            )
          : 0;

      const sortedReviews = [...approved].sort(
        (a, b) => b.createdAt - a.createdAt
      );

      res.json({
        reviews: sortedReviews,
        avgRating,
        totalReviews,
      });
    } catch (err) {
      res.status(500).json({ error: 'Failed to retrieve reviews' });
    }
  });

  // 7. Submit Review (Public: auto-approved with validation, rate limiting & profanity filter)
  app.post('/api/reviews', (req, res) => {
    try {
      const { name, rating, comment } = req.body;
      const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';

      // Validation
      if (!name || typeof name !== 'string' || name.trim().length === 0 || name.trim().length > 50) {
        return res.status(400).json({ error: 'Display name is required (max 50 characters).' });
      }
      const numRating = Number(rating);
      if (!numRating || isNaN(numRating) || numRating < 1 || numRating > 5) {
        return res.status(400).json({ error: 'Rating must be between 1 and 5 stars.' });
      }
      if (!comment || typeof comment !== 'string' || comment.trim().length === 0 || comment.trim().length > 500) {
        return res.status(400).json({ error: 'Review comment is required (max 500 characters).' });
      }

      // Inappropriate content filtering
      if (containsInappropriateContent(name) || containsInappropriateContent(comment)) {
        return res.status(400).json({ error: 'Your review contains restricted language or inappropriate content.' });
      }

      const reviews = readReviews();

      // Rate limiting: check if IP submitted in the last 60 seconds
      const now = Date.now();
      const recentSubmission = reviews.find(
        (r) => r.ip === clientIp && now - r.createdAt < 60 * 1000
      );
      if (recentSubmission) {
        return res.status(429).json({ error: 'Please wait a minute before submitting another review.' });
      }

      const newReview: Review = {
        id: 'rev_' + Math.random().toString(36).substr(2, 9) + now.toString(36),
        name: name.trim(),
        rating: Math.round(numRating),
        comment: comment.trim(),
        createdAt: now,
        status: 'approved', // Automatically published immediately
        ip: String(clientIp),
      };

      reviews.push(newReview);
      writeReviews(reviews);

      // Compute updated stats
      const approved = reviews.filter((r) => r.status === 'approved');
      const totalReviews = approved.length;
      const avgRating =
        totalReviews > 0
          ? Number(
              (
                approved.reduce((sum, r) => sum + r.rating, 0) / totalReviews
              ).toFixed(1)
            )
          : 0;

      res.json({
        success: true,
        message: 'Review published successfully!',
        review: newReview,
        avgRating,
        totalReviews,
      });
    } catch (err) {
      res.status(500).json({ error: 'Failed to submit review' });
    }
  });

  // 8. Get All Reviews (Admin only)
  app.get('/api/admin/reviews', requireAdmin, (req, res) => {
    try {
      const reviews = readReviews();
      const sorted = [...reviews].sort((a, b) => b.createdAt - a.createdAt);
      res.json({ reviews: sorted });
    } catch (err) {
      res.status(500).json({ error: 'Failed to retrieve admin reviews' });
    }
  });

  // 9. Delete Review (Admin only)
  app.delete('/api/admin/reviews/:id', requireAdmin, (req, res) => {
    try {
      const { id } = req.params;
      const reviews = readReviews();
      const filtered = reviews.filter((r) => r.id !== id);

      if (filtered.length === reviews.length) {
        return res.status(404).json({ error: 'Review not found' });
      }

      writeReviews(filtered);
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: 'Failed to delete review' });
    }
  });

  // Vite middleware for development or static serving for production
  const isProd = process.env.NODE_ENV === 'production' || process.env.CI;

  if (isProd) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
