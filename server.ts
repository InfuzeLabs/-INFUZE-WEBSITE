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

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Ensure downloads json exists
if (!fs.existsSync(DOWNLOADS_FILE)) {
  fs.writeFileSync(DOWNLOADS_FILE, JSON.stringify([], null, 2), 'utf-8');
}

interface DownloadEvent {
  id: string;
  timestamp: number;
  userAgent?: string;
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

const ADMIN_USER = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASS = process.env.ADMIN_PASSWORD || 'infuze_secure_admin_2026';
const SESSION_TOKEN = 'infuze_admin_auth_token_secret_9988';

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
  postLogout: app.post('/api/admin/logout', (req, res) => {
    res.clearCookie('infuze_admin_session');
    res.json({ success: true });
  });

  // 5. Get Download Analytics Stats (Admin only)
  app.get('/api/downloads/stats', requireAdmin, (req, res) => {
    try {
      const events = readDownloads();
      const now = Date.now();
      const oneDayMs = 24 * 60 * 60 * 1000;
      
      // Calculate start of today (UTC)
      const todayDate = new Date(now);
      todayDate.setUTCHours(0, 0, 0, 0);
      const todayStart = todayDate.getTime();

      const sevenDaysAgo = now - 7 * oneDayMs;
      const thirtyDaysAgo = now - 30 * oneDayMs;

      const total = events.length;
      const today = events.filter((e) => e.timestamp >= todayStart).length;
      const last7Days = events.filter((e) => e.timestamp >= sevenDaysAgo).length;
      const last30Days = events.filter((e) => e.timestamp >= thirtyDaysAgo).length;

      // Recent 50 events sorted descending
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
