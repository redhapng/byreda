import type { Config, Context } from '@netlify/functions';
import { validate } from '../../src/data/inquiry.ts';

const MAX_BYTES = 20_000;
const LIMIT = 5;
const WINDOW_MS = 10 * 60_000;

// shortcut: counts live in one function instance and reset with it; Netlify's own limit in `config` covers
// all instances. Move to a shared store only if spam gets through both.
const hits = new Map<string, number[]>();
function limited(ip: string, now = Date.now()) {
  for (const [key, times] of hits) if (times[times.length - 1] < now - WINDOW_MS) hits.delete(key);
  const recent = (hits.get(ip) ?? []).filter((t) => t > now - WINDOW_MS);
  if (recent.length >= LIMIT) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

const reply = (status: number, body: object, headers: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers } });

const failed = 'Your message was not sent because of a problem on my side. Please use WhatsApp or email instead.';

export default async (req: Request, context: Context) => {
  if (req.method !== 'POST') return reply(405, { error: 'Method not allowed.' }, { Allow: 'POST' });
  // Same-origin only: no CORS headers are ever sent, and other origins are refused outright.
  if (req.headers.get('origin') !== new URL(req.url).origin) return reply(403, { error: 'Request refused.' });
  if (!req.headers.get('content-type')?.startsWith('application/json')) return reply(415, { error: 'Send JSON.' });
  if (limited(context.ip)) return reply(429, { error: 'Too many messages in a short time. Try again in 10 minutes, or use WhatsApp.' }, { 'Retry-After': '600' });

  let input: unknown;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BYTES) return reply(413, { error: 'That message is too long.' });
    input = JSON.parse(raw);
  } catch {
    return reply(400, { error: 'The form data could not be read.' });
  }
  if (typeof input !== 'object' || input === null || Array.isArray(input)) return reply(400, { error: 'The form data could not be read.' });

  // Honeypot: people never see this field. Answer as if it worked so bots learn nothing.
  if ((input as Record<string, unknown>).website) return reply(200, { ok: true });

  const { data, errors } = validate(input as Record<string, unknown>);
  if (Object.keys(errors).length) return reply(422, { error: 'Some details need fixing.', errors });

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    console.error('contact: RESEND_API_KEY, CONTACT_TO or CONTACT_FROM is not set');
    return reply(503, { error: failed });
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: data.email,
        subject: `New project: ${data.type}, from ${data.name}`,
        // Plain text only, so nothing a visitor types can run or render as HTML.
        text: `Name: ${data.name}\nEmail: ${data.email}\nNeeds: ${data.type}\nBudget: ${data.budget || 'not given'}\n\n${data.message}`,
      }),
    });
    if (!res.ok) throw new Error(`email provider answered ${res.status}`);
  } catch (err) {
    console.error('contact:', err instanceof Error ? err.message : 'unknown error');
    return reply(502, { error: failed });
  }
  return reply(200, { ok: true });
};

export const config: Config = {
  path: '/api/contact',
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
