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
      return new Response(JSON.stringify({ total: 0, today: 0, last7Days: 0, last30Days: 0, recent: [] }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const rawEvents = await kv.get('download_events');
    const events = rawEvents ? JSON.parse(rawEvents) : [];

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

    return new Response(
      JSON.stringify({ total, today, last7Days, last30Days, recent }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Failed to retrieve stats' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
