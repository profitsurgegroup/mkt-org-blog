// Newsletter signup (Vercel function at /api/subscribe).
// Checks the form and passes it to the GHL "Inbound Webhook" workflow.
// The webhook URL is a secret: it lives only in Vercel, as GHL_WEBHOOK_URL.

const EMAIL = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;

export async function POST(request) {
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');
  const reply = (status, message) =>
    wantsJson
      ? Response.json({ ok: status === 200, message }, { status })
      : new Response(message, { status, headers: { 'content-type': 'text/plain; charset=utf-8' } });

  // Only accept the form from our own pages.
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) return reply(403, 'Please sign up from the blog page.');

  let form;
  try {
    form = await request.formData();
  } catch {
    return reply(400, 'Please check your details and try again.');
  }
  const field = (name) => String(form.get(name) ?? '').trim();

  // Hidden field that people never see: if it's filled in, it's a bot. Pretend it worked.
  if (field('website')) return reply(200, "You're subscribed!");

  const fullName = field('full_name').replace(/\s+/g, ' ');
  const email = field('email').toLowerCase();
  if (!fullName || fullName.length > 100) return reply(400, 'Please enter your full name.');
  if (email.length > 254 || !EMAIL.test(email)) return reply(400, 'Please enter a valid email.');

  const webhook = process.env.GHL_WEBHOOK_URL;
  if (!webhook) {
    console.error('Newsletter signup: GHL_WEBHOOK_URL is not set for this environment');
    return reply(503, 'Something went wrong. Please try again later.');
  }

  const [firstName, ...rest] = fullName.split(' ');
  try {
    const res = await fetch(webhook.trim(), {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        full_name: fullName,
        first_name: firstName,
        last_name: rest.join(' '),
        email,
        source: 'blog',
        tag: 'blog-subscriber',
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`status ${res.status}`);
  } catch (error) {
    // Never log the webhook URL or the person's details.
    const reason = /^status \d+$/.test(error.message) ? error.message : error.name;
    console.error('Newsletter signup: GHL did not accept it:', reason);
    return reply(502, 'Something went wrong. Please try again later.');
  }
  return reply(200, "You're subscribed!");
}
