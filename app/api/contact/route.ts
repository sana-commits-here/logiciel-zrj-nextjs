import { NextResponse } from 'next/server';

/**
 * Contact form endpoint.
 *
 * The form is in DEMO MODE until a delivery service is configured: set CONTACT_FORWARD_URL
 * (for example a Formspree / Basin endpoint, or your own mail function) in the environment.
 * The fields are then forwarded to it as JSON. Without it, the endpoint answers { mode: 'demo' }
 * and the visitor is told clearly that nothing was sent.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[0-9+().\-\s]{7,}$/;
const FIELDS = ['firstName', 'lastName', 'company', 'email', 'phone', 'subject', 'message'] as const;
type Payload = Record<(typeof FIELDS)[number], string>;

export async function POST(request: Request) {
  let body: Partial<Payload> & { website?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
  }

  // Honeypot field: real visitors never fill it.
  if (body.website) return NextResponse.json({ ok: true, mode: 'sent' });

  const data = Object.fromEntries(FIELDS.map((f) => [f, String(body[f] ?? '').trim().slice(0, 5000)])) as Payload;
  const invalid =
    !data.firstName || !data.lastName || !data.subject || !data.message || !EMAIL.test(data.email) || (data.phone && !PHONE.test(data.phone));
  if (invalid) return NextResponse.json({ ok: false, error: 'invalid' }, { status: 422 });

  const forward = process.env.CONTACT_FORWARD_URL;
  if (!forward) return NextResponse.json({ ok: true, mode: 'demo' });

  try {
    const res = await fetch(forward, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(String(res.status));
    return NextResponse.json({ ok: true, mode: 'sent' });
  } catch {
    return NextResponse.json({ ok: false, error: 'delivery' }, { status: 502 });
  }
}
