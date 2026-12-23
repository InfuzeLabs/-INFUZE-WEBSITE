import React, { useState, useEffect, useCallback } from 'react';
import {
  X,
  Lock,
  LogOut,
  RefreshCw,
  Download,
  Calendar,
  Clock,
  ShieldCheck,
  AlertCircle,
  Activity,
  MessageSquare,
  CheckCircle,
  XCircle,
  Trash2,
  Star,
} from 'lucide-react';

interface StatsData {
  total: number;
  today: number;
  last7Days: number;
  last30Days: number;
  recent: Array<{ id: string; timestamp: number; userAgent?: string }>;
}

interface AdminReviewItem {
  id: string;
  name: string;
  rating: number;
  comment: string;
  createdAt: number;
  status: 'pending' | 'approved' | 'rejected';
}

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({ isOpen, onClose }) => {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [stats, setStats] = useState<StatsData | null>(null);
  const [reviews, setReviews] = useState<AdminReviewItem[]>([]);
  const [activeTab, setActiveTab] = useState<'analytics' | 'reviews'>('analytics');
  const [reviewFilter, setReviewFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [refreshing, setRefreshing] = useState(false);

  const fetchStats = useCallback(async () => {
    try {
      setRefreshing(true);
      const res = await fetch('/api/downloads/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data);
        setAuthenticated(true);
      } else {
        setAuthenticated(false);
      }
    } catch {
      setAuthenticated(false);
    } finally {
      setRefreshing(false);
    }
  }, []);

  const fetchReviews = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/reviews');
      if (res.ok) {
        const data = await res.json();
        setReviews(data.reviews || []);
      }
    } catch {
      // ignore
    }
  }, []);

  const fetchAllAdminData = useCallback(async () => {
    await Promise.all([fetchStats(), fetchReviews()]);
  }, [fetchStats, fetchReviews]);

  const checkAuth = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/verify');
      if (res.ok) {
        const data = await res.json();
        if (data.authenticated) {
          setAuthenticated(true);
          await fetchAllAdminData();
        } else {
          setAuthenticated(false);
        }
      }
    } catch {
      setAuthenticated(false);
    } finally {
      setLoading(false);
    }
  }, [fetchAllAdminData]);

  useEffect(() => {
    if (isOpen) {
      checkAuth();
    }
  }, [isOpen, checkAuth]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      if (res.ok) {
        setAuthenticated(true);
        setUsername('');
        setPassword('');
        await fetchAllAdminData();
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error || 'Invalid credentials');
      }
    } catch {
      setError('Connection failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      setAuthenticated(false);
      setStats(null);
      setReviews([]);
    } catch {
      setAuthenticated(false);
    }
  };

  const handleUpdateReviewStatus = async (id: string, status: 'approved' | 'rejected') => {
    try {
      const res = await fetch(`/api/admin/reviews/${id}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        await fetchReviews();
      }
    } catch {
      // ignore
    }
  };

  const handleDeleteReview = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;
    try {
      const res = await fetch(`/api/admin/reviews/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        await fetchReviews();
      }
    } catch {
      // ignore
    }
  };

  if (!isOpen) return null;

  const pendingCount = reviews.filter((r) => r.status === 'pending').length;
  const filteredReviews = reviews.filter(
    (r) => reviewFilter === 'all' || r.status === reviewFilter
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Admin Dashboard"
      className="fixed inset-0 z-50 bg-black/88 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl glass-surface-elevated rounded-3xl p-6 sm:p-8 max-h-[92vh] flex flex-col border border-white/[0.15] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/[0.08] shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/[0.08] border border-white/[0.12] flex items-center justify-center text-white">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-white tracking-tight">
                Admin Management Dashboard
              </h2>
              <p className="text-xs text-neutral-400">
                {authenticated
                  ? 'Private owner control panel for INFUZE'
                  : 'Secure authentication required'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/[0.12] text-neutral-300 hover:text-white hover:bg-white/[0.08] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto py-6 min-h-[360px]">
          {loading && !stats && !authenticated ? (
            <div className="h-64 flex items-center justify-center text-neutral-400">
              <RefreshCw className="w-6 h-6 animate-spin text-neutral-500 mr-2" />
              <span>Verifying session...</span>
            </div>
          ) : !authenticated ? (
            /* Login Form */
            <div className="max-w-md mx-auto py-8">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/[0.1] text-white mb-4">
                  <Lock className="w-6 h-6" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  Restricted Access
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  Only the website owner can access analytics and review moderation.
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                {error && (
                  <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                    Admin Username
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    placeholder="Enter admin username"
                    className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/[0.12] text-white text-sm focus:outline-none focus:border-white/40 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                    Admin Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Enter admin password"
                    className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/[0.12] text-white text-sm focus:outline-none focus:border-white/40 transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-4 rounded-xl text-sm font-semibold text-black bg-white hover:bg-neutral-200 active:scale-[0.98] transition-all duration-150 mt-2 disabled:opacity-50"
                >
                  {loading ? 'Authenticating...' : 'Access Dashboard'}
                </button>
              </form>
            </div>
          ) : (
            /* Authenticated Admin Dashboard */
            <div className="space-y-6">
              {/* Top Bar Controls & Tabs */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('analytics')}
                    className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                      activeTab === 'analytics'
                        ? 'bg-white text-black'
                        : 'bg-white/[0.04] text-neutral-400 hover:text-white'
                    }`}
                  >
                    Download Analytics
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('reviews')}
                    className={`relative px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                      activeTab === 'reviews'
                        ? 'bg-white text-black'
                        : 'bg-white/[0.04] text-neutral-400 hover:text-white'
                    }`}
                  >
                    <span>Review Moderation</span>
                    {pendingCount > 0 && (
                      <span className="absolute -top-1.5 -right-1.5 px-1.5 py-0.5 rounded-full bg-amber-500 text-black text-[10px] font-bold">
                        {pendingCount}
                      </span>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={fetchAllAdminData}
                    disabled={refreshing}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium text-neutral-300 border border-white/[0.12] hover:bg-white/[0.06] transition-colors"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`}
                    />
                    <span>Refresh</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium text-red-400 border border-red-500/20 hover:bg-red-500/10 transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>

              {/* Tab 1: Download Analytics */}
              {activeTab === 'analytics' && (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="glass-surface rounded-2xl p-5 border border-white/[0.1]">
                      <div className="flex items-center justify-between text-neutral-400 mb-3">
                        <span className="text-xs font-medium uppercase tracking-wider">
                          Total Downloads
                        </span>
                        <Download className="w-4 h-4 text-neutral-400" />
                      </div>
                      <p className="font-display text-3xl font-bold text-white tabular-nums">
                        {stats?.total ?? 0}
                      </p>
                      <p className="text-[11px] text-neutral-500 mt-1">
                        All-time APK download starts
                      </p>
                    </div>

                    <div className="glass-surface rounded-2xl p-5 border border-white/[0.1]">
                      <div className="flex items-center justify-between text-neutral-400 mb-3">
                        <span className="text-xs font-medium uppercase tracking-wider">
                          Today
                        </span>
                        <Calendar className="w-4 h-4 text-neutral-400" />
                      </div>
                      <p className="font-display text-3xl font-bold text-white tabular-nums">
                        {stats?.today ?? 0}
                      </p>
                      <p className="text-[11px] text-neutral-500 mt-1">
                        Download starts today (UTC)
                      </p>
                    </div>

                    <div className="glass-surface rounded-2xl p-5 border border-white/[0.1]">
                      <div className="flex items-center justify-between text-neutral-400 mb-3">
                        <span className="text-xs font-medium uppercase tracking-wider">
                          Last 7 Days
                        </span>
                        <Clock className="w-4 h-4 text-neutral-400" />
                      </div>
                      <p className="font-display text-3xl font-bold text-white tabular-nums">
                        {stats?.last7Days ?? 0}
                      </p>
                      <p className="text-[11px] text-neutral-500 mt-1">
                        Past 7 rolling days
                      </p>
                    </div>

                    <div className="glass-surface rounded-2xl p-5 border border-white/[0.1]">
                      <div className="flex items-center justify-between text-neutral-400 mb-3">
                        <span className="text-xs font-medium uppercase tracking-wider">
                          Last 30 Days
                        </span>
                        <Activity className="w-4 h-4 text-neutral-400" />
                      </div>
                      <p className="font-display text-3xl font-bold text-white tabular-nums">
                        {stats?.last30Days ?? 0}
                      </p>
                      <p className="text-[11px] text-neutral-500 mt-1">
                        Past 30 rolling days
                      </p>
                    </div>
                  </div>

                  {/* Recent Download Events Log */}
                  <div className="glass-surface rounded-2xl p-6 border border-white/[0.08]">
                    <h3 className="font-display text-sm font-semibold text-white mb-4">
                      Recent Download Start Events ({stats?.recent?.length ?? 0})
                    </h3>

                    {stats?.recent && stats.recent.length > 0 ? (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="border-b border-white/[0.08] text-neutral-400">
                              <th className="pb-3 font-medium">Event ID</th>
                              <th className="pb-3 font-medium">Timestamp (UTC)</th>
                              <th className="pb-3 font-medium">User Agent</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/[0.05] text-neutral-300">
                            {stats.recent.map((ev) => (
                              <tr key={ev.id} className="hover:bg-white/[0.02]">
                                <td className="py-3 font-mono text-neutral-400">
                                  {ev.id}
                                </td>
                                <td className="py-3 font-mono tabular-nums">
                                  {new Date(ev.timestamp).toUTCString()}
                                </td>
                                <td
                                  className="py-3 font-mono text-neutral-400 max-w-xs truncate"
                                  title={ev.userAgent}
                                >
                                  {ev.userAgent || 'unknown'}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="py-12 text-center text-neutral-500 text-xs">
                        No download events recorded yet.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Tab 2: Review Moderation */}
              {activeTab === 'reviews' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-2">
                      {(['all', 'pending', 'approved', 'rejected'] as const).map((filter) => (
                        <button
                          key={filter}
                          type="button"
                          onClick={() => setReviewFilter(filter)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                            reviewFilter === filter
                              ? 'bg-white text-black font-semibold'
                              : 'bg-white/[0.04] text-neutral-400 hover:text-white'
                          }`}
                        >
                          {filter} ({filter === 'all' ? reviews.length : reviews.filter((r) => r.status === filter).length})
                        </button>
                      ))}
                    </div>
                  </div>

                  {filteredReviews.length > 0 ? (
                    <div className="space-y-4">
                      {filteredReviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="glass-surface rounded-2xl p-5 border border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4"
                        >
                          <div className="space-y-2 max-w-2xl">
                            <div className="flex items-center gap-3 flex-wrap">
                              <span className="font-display text-sm font-semibold text-white">
                                {rev.name}
                              </span>
                              <div className="flex items-center gap-1">
                                {[1, 2, 3, 4, 5].map((s) => (
                                  <Star
                                    key={s}
                                    className={`w-3.5 h-3.5 ${
                                      rev.rating >= s
                                        ? 'text-amber-400 fill-amber-400'
                                        : 'text-neutral-600'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider ${
                                  rev.status === 'approved'
                                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                    : rev.status === 'rejected'
                                    ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                                    : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                }`}
                              >
                                {rev.status}
                              </span>
                              <span className="text-[11px] text-neutral-500 tabular-nums">
                                {new Date(rev.createdAt).toLocaleString()}
                              </span>
                            </div>
                            <p className="text-xs text-neutral-300 leading-relaxed">
                              &ldquo;{rev.comment}&rdquo;
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-white/[0.06]">
                            {rev.status !== 'approved' && (
                              <button
                                type="button"
                                onClick={() => handleUpdateReviewStatus(rev.id, 'approved')}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 transition-colors"
                              >
                                <CheckCircle className="w-3.5 h-3.5" />
                                <span>Approve</span>
                              </button>
                            )}

                            {rev.status !== 'rejected' && (
                              <button
                                type="button"
                                onClick={() => handleUpdateReviewStatus(rev.id, 'rejected')}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 transition-colors"
                              >
                                <XCircle className="w-3.5 h-3.5" />
                                <span>Reject</span>
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => handleDeleteReview(rev.id)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-red-400 bg-red-500/10 hover:bg-red-500/20 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-16 text-center text-neutral-500 text-xs">
                      No reviews found for filter &quot;{reviewFilter}&quot;.
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
