import React, { useState, useEffect, useCallback } from 'react';
import { Star, MessageSquare, Send, CheckCircle2, AlertCircle, User } from 'lucide-react';

interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  comment: string;
  createdAt: number;
  status: 'approved' | 'rejected';
}

export const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [avgRating, setAvgRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [loading, setLoading] = useState(true);

  // Form state
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  const fetchReviews = useCallback(async () => {
    try {
      const res = await fetch('/api/reviews');
      if (res.ok) {
        const data = await res.json();
        setReviews(data.reviews || []);
        setAvgRating(data.avgRating || 0);
        setTotalReviews(data.totalReviews || 0);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');

    if (!name.trim()) {
      setFormError('Please enter your display name.');
      return;
    }
    if (!comment.trim()) {
      setFormError('Please write your review comment.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, rating, comment }),
      });

      const data = await res.json();
      if (res.ok) {
        setFormSuccess(data.message || 'Review published successfully!');
        setName('');
        setComment('');
        setRating(5);
        setShowForm(false);

        // Instantly update reviews, avgRating, and totalReviews without refreshing page
        if (data.review) {
          const updatedReviews = [data.review, ...reviews];
          setReviews(updatedReviews);
          if (typeof data.avgRating === 'number' && typeof data.totalReviews === 'number') {
            setAvgRating(data.avgRating);
            setTotalReviews(data.totalReviews);
          } else {
            const newTotal = updatedReviews.length;
            const newSum = updatedReviews.reduce((sum, r) => sum + r.rating, 0);
            setTotalReviews(newTotal);
            setAvgRating(newTotal > 0 ? Number((newSum / newTotal).toFixed(1)) : 0);
          }
        } else {
          fetchReviews();
        }
      } else {
        setFormError(data.error || 'Failed to publish review.');
      }
    } catch {
      setFormError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (score: number, interactive = false) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => {
          const active = interactive ? (hoverRating || rating) >= star : score >= star;
          return (
            <Star
              key={star}
              className={`w-4 h-4 transition-colors ${
                active ? 'text-amber-400 fill-amber-400' : 'text-neutral-600'
              } ${interactive ? 'cursor-pointer hover:scale-110' : ''}`}
              onClick={interactive ? () => setRating(star) : undefined}
              onMouseEnter={interactive ? () => setHoverRating(star) : undefined}
              onMouseLeave={interactive ? () => setHoverRating(0) : undefined}
            />
          );
        })}
      </div>
    );
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="py-20 sm:py-28 border-t border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-neutral-500 mb-3">
              User Ratings &amp; Reviews
            </p>
            <h2
              id="reviews-heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white"
            >
              Trusted by cinephiles worldwide.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-400 leading-relaxed">
              Read verified user reviews or share your experience with INFUZE for Android.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            {!showForm && (
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-black bg-white rounded-xl hover:bg-neutral-200 active:scale-[0.98] transition-all duration-150 whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Write a Review</span>
              </button>
            )}
          </div>
        </div>

        {/* Rating Summary Banner */}
        <div className="glass-surface rounded-2xl p-6 sm:p-8 mb-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="text-center md:text-left">
              <span className="font-display text-4xl sm:text-5xl font-bold text-white tabular-nums">
                {avgRating > 0 ? avgRating.toFixed(1) : '—'}
              </span>
              <div className="mt-2">
                {renderStars(Math.round(avgRating))}
              </div>
            </div>
            <div className="border-l border-white/[0.08] pl-6">
              <p className="text-sm font-medium text-white">Overall Rating</p>
              <p className="text-xs text-neutral-400 mt-0.5">
                Based on {totalReviews} approved user {totalReviews === 1 ? 'review' : 'reviews'}
              </p>
            </div>
          </div>

          <div className="text-xs text-neutral-400 text-center md:text-right max-w-xs">
            Valid reviews are automatically published immediately. Protected with server-side validation and rate limiting.
          </div>
        </div>

        {/* Success message banner */}
        {formSuccess && (
          <div className="mb-8 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{formSuccess}</span>
          </div>
        )}

        {/* Write Review Form Modal / Inline Box */}
        {showForm && (
          <div className="mb-12 glass-surface-elevated rounded-2xl p-6 sm:p-8 border border-white/[0.15]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-lg font-semibold text-white">
                Submit Your Review
              </h3>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="text-xs text-neutral-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-5">
              {formError && (
                <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                    Display Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    maxLength={50}
                    required
                    placeholder="e.g. Alex M."
                    className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/[0.12] text-white text-sm focus:outline-none focus:border-white/40 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                    Rating (1 to 5 Stars)
                  </label>
                  <div className="pt-2">
                    {renderStars(rating, true)}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                  Your Review
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  maxLength={500}
                  rows={3}
                  required
                  placeholder="Share what you love about INFUZE playback and interface..."
                  className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/[0.12] text-white text-sm focus:outline-none focus:border-white/40 transition-colors resize-none"
                />
                <p className="text-[11px] text-neutral-500 mt-1 text-right">
                  {comment.length}/500 characters
                </p>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2.5 text-xs font-medium text-neutral-300 border border-white/[0.12] rounded-xl hover:bg-white/[0.06] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-semibold text-black bg-white rounded-xl hover:bg-neutral-200 active:scale-[0.98] transition-all duration-150 disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{submitting ? 'Publishing...' : 'Submit & Publish'}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Reviews Grid / List */}
        {loading ? (
          <div className="py-16 text-center text-neutral-500 text-sm">
            Loading reviews...
          </div>
        ) : reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {reviews.map((rev) => (
              <article
                key={rev.id}
                className="glass-surface rounded-2xl p-6 flex flex-col justify-between border border-white/[0.08]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-white/[0.08] flex items-center justify-center text-white text-xs font-semibold">
                        {rev.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="font-display text-sm font-semibold text-white">
                          {rev.name}
                        </h4>
                        <p className="text-[11px] text-neutral-500 tabular-nums">
                          {new Date(rev.createdAt).toLocaleDateString(undefined, {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </p>
                      </div>
                    </div>
                    <div>{renderStars(rev.rating)}</div>
                  </div>

                  <p className="mt-3 text-sm text-neutral-300 leading-relaxed">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center glass-surface rounded-2xl border border-white/[0.08]">
            <User className="w-8 h-8 text-neutral-600 mx-auto mb-3" />
            <p className="text-sm font-medium text-white">No reviews yet</p>
            <p className="text-xs text-neutral-400 mt-1">
              Be the first to share your experience with INFUZE!
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
