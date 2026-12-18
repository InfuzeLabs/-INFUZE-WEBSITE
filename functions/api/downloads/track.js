export async function onRequestPost(context) {
  try {
    const kv = context.env.INFUZE_KV;
    if (!kv) {
      return new Response(JSON.stringify({ error: 'KV namespace not bound' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const userAgent = context.request.headers.get('user-agent') || 'unknown';
    const rawEvents = await kv.get('download_events');
    const events = rawEvents ? JSON.parse(rawEvents) : [];

    const newEvent = {
      id: 'dl_' + Math.random().toString(36).substr(2, 9) + Date.now().toString(36),
      timestamp: Date.now(),
      userAgent,
    };

    events.push(newEvent);
    await kv.put('download_events', JSON.stringify(events));

    return new Response(JSON.stringify({ success: true, total: events.length }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Failed to track download' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
