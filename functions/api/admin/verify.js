export async function onRequestGet(context) {
  const cookieHeader = context.request.headers.get('cookie') || '';
  const authenticated = cookieHeader.includes('infuze_admin_session=infuze_admin_auth_token_secret_9988');
  return new Response(JSON.stringify({ authenticated }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}
