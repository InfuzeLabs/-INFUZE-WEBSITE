export async function onRequestPost(context) {
  try {
    const kv = context.env.INFUZE_KV;
    const cookieHeader = context.request.headers.get('cookie') || '';
    if (!cookieHeader.includes('infuze_admin_session=infuze_admin_auth_token_secret_9988')) {
      return new Response(JSON.stringify({ error: 'Unauthorized access' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const id = context.params.id;
    const body = await context.request.json();
    const { status } = body;

    if (!['approved', 'rejected', 'pending'].includes(status)) {
      return new Response(JSON.stringify({ error: 'Invalid review status' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (!kv) {
      return new Response(JSON.stringify({ error: 'KV not bound' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const raw = await kv.get('reviews');
    const reviews = raw ? JSON.parse(raw) : [];
    const index = reviews.findIndex((r) => r.id === id);

    if (index === -1) {
      return new Response(JSON.stringify({ error: 'Review not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    reviews[index].status = status;
    await kv.put('reviews', JSON.stringify(reviews));

    return new Response(JSON.stringify({ success: true, review: reviews[index] }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Failed to update review status' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

export async function onRequestDelete(context) {
  try {
    const kv = context.env.INFUZE_KV;
    const cookieHeader = context.request.headers.get('cookie') || '';
    if (!cookieHeader.includes('infuze_admin_session=infuze_admin_auth_token_secret_9988')) {
      return new Response(JSON.stringify({ error: 'Unauthorized access' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const id = context.params.id;
    if (!kv) {
      return new Response(JSON.stringify({ error: 'KV not bound' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const raw = await kv.get('reviews');
    const reviews = raw ? JSON.parse(raw) : [];
    const filtered = reviews.filter((r) => r.id !== id);

    if (filtered.length === reviews.length) {
      return new Response(JSON.stringify({ error: 'Review not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    await kv.put('reviews', JSON.stringify(filtered));

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Failed to delete review' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
