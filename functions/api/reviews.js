const BANNED_WORDS = ['spam', 'scam', 'viagra', 'casino', 'fuck', 'shit', 'bitch', 'cunt', 'asshole'];
function containsInappropriateContent(text) {
  const lower = text.toLowerCase();
  return BANNED_WORDS.some((word) => lower.includes(word));
}

export async function onRequestGet(context) {
  try {
    const kv = context.env.INFUZE_KV;
    if (!kv) {
      return new Response(
        JSON.stringify({ reviews: [], avgRating: 0, totalReviews: 0 }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const raw = await kv.get('reviews');
    const reviews = raw ? JSON.parse(raw) : [];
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

    return new Response(
      JSON.stringify({ reviews: sortedReviews, avgRating, totalReviews }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Failed to retrieve reviews' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

export async function onRequestPost(context) {
  try {
    const kv = context.env.INFUZE_KV;
    if (!kv) {
      return new Response(JSON.stringify({ error: 'KV namespace not bound' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const body = await context.request.json();
    const { name, rating, comment } = body;
    const clientIp = context.request.headers.get('cf-connecting-ip') || 'unknown';

    if (!name || typeof name !== 'string' || name.trim().length === 0 || name.trim().length > 50) {
      return new Response(JSON.stringify({ error: 'Display name is required (max 50 characters).' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    const numRating = Number(rating);
    if (!numRating || isNaN(numRating) || numRating < 1 || numRating > 5) {
      return new Response(JSON.stringify({ error: 'Rating must be between 1 and 5 stars.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    if (!comment || typeof comment !== 'string' || comment.trim().length === 0 || comment.trim().length > 500) {
      return new Response(JSON.stringify({ error: 'Review comment is required (max 500 characters).' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (containsInappropriateContent(name) || containsInappropriateContent(comment)) {
      return new Response(JSON.stringify({ error: 'Your review contains restricted language or inappropriate content.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const raw = await kv.get('reviews');
    const reviews = raw ? JSON.parse(raw) : [];

    const now = Date.now();
    const recent = reviews.find(
      (r) => r.ip === clientIp && now - r.createdAt < 60 * 1000
    );
    if (recent) {
      return new Response(
        JSON.stringify({ error: 'Please wait a minute before submitting another review.' }),
        { status: 429, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const newReview = {
      id: 'rev_' + Math.random().toString(36).substr(2, 9) + now.toString(36),
      name: name.trim(),
      rating: Math.round(numRating),
      comment: comment.trim(),
      createdAt: now,
      status: 'approved', // Auto-published immediately
      ip: clientIp,
    };

    reviews.push(newReview);
    await kv.put('reviews', JSON.stringify(reviews));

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

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Review published successfully!',
        review: newReview,
        avgRating,
        totalReviews,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Failed to submit review' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
