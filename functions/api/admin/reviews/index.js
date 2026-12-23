export async function onRequestGet(context) {
  try {
    const kv = context.env.INFUZE_KV;
    const cookieHeader = context.request.headers.get('cookie') || '';
    if (!cookieHeader.includes('infuze_admin_session=infuze_admin_auth_token_secret_9988')) {
      return new Response(JSON.stringify({ error: 'Unauthorized access' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (!kv) {
      return new Response(JSON.stringify({ reviews: [] }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const raw = await kv.get('reviews');
    const reviews = raw ? JSON.parse(raw) : [];
    const sorted = [...reviews].sort((a, b) => b.createdAt - a.createdAt);

    return new Response(JSON.stringify({ reviews: sorted }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Failed to retrieve admin reviews' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
