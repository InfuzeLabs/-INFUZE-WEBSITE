export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const { username, password } = body;

    const adminUser = context.env.ADMIN_USERNAME || 'admin';
    const adminPass = context.env.ADMIN_PASSWORD || 'infuze_secure_admin_2026';

    if (username === adminUser && password === adminPass) {
      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Set-Cookie': 'infuze_admin_session=infuze_admin_auth_token_secret_9988; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=604800',
        },
      });
    } else {
      return new Response(JSON.stringify({ error: 'Invalid username or password' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Login failed' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
