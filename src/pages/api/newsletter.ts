import type { APIRoute } from 'astro';

export const prerender = false;

const apiKey = process.env.RESEND_API_KEY ?? import.meta.env.RESEND_API_KEY;
const audienceId = process.env.RESEND_AUDIENCE_ID ?? import.meta.env.RESEND_AUDIENCE_ID;

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const POST: APIRoute = async ({ request }) => {
  if (!apiKey || !audienceId) {
    return json({ error: 'not_configured' }, 503);
  }

  let email = '';
  try {
    const body = (await request.json()) as { email?: unknown };
    email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  } catch {
    return json({ error: 'invalid_request' }, 400);
  }

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return json({ error: 'invalid_email' }, 400);
  }

  try {
    const response = await fetch(
      `https://api.resend.com/audiences/${encodeURIComponent(audienceId)}/contacts`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, unsubscribed: false }),
      },
    );

    if (!response.ok) {
      console.error('[newsletter] Resend', response.status, (await response.text()).slice(0, 300));
      return json({ error: 'provider_error' }, 502);
    }

    return json({ ok: true });
  } catch (error) {
    console.error('[newsletter] Error al contactar Resend', error);
    return json({ error: 'provider_error' }, 502);
  }
};
