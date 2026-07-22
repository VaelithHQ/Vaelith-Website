import { NextRequest, NextResponse } from 'next/server';

// This route accepts the contact form submission and, if RESEND_API_KEY is
// configured, sends it on to CONTACT_TO_EMAIL (defaults to vaelith.co@gmail.com)
// via the Resend API (https://resend.com — no SDK needed, just a fetch call).
//
// If RESEND_API_KEY is not set, submissions are logged to the server console
// instead of silently failing, so nothing is lost during local dev or before
// email sending is wired up. See README.md for setup steps.

interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

function isValidPayload(data: unknown): data is ContactPayload {
  if (!data || typeof data !== 'object') return false;
  const { name, email, message } = data as Record<string, unknown>;
  return (
    typeof name === 'string' &&
    name.trim().length > 0 &&
    typeof email === 'string' &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    typeof message === 'string' &&
    message.trim().length > 0
  );
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  if (!isValidPayload(body)) {
    return NextResponse.json({ error: 'Please fill in every field with a valid email.' }, { status: 400 });
  }

  const { name, email, message } = body;
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'vaelith.co@gmail.com';

  if (!apiKey) {
    console.warn(
      '[contact] RESEND_API_KEY not set — logging submission instead of sending email. See README.md.'
    );
    console.log('[contact] submission:', { name, email, message });
    return NextResponse.json({ ok: true, delivered: false });
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Vaelith Website <onboarding@resend.dev>',
        to: [toEmail],
        reply_to: email,
        subject: `New contact form submission from ${name}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error('[contact] Resend API error:', detail);
      return NextResponse.json({ error: 'Message could not be sent right now.' }, { status: 502 });
    }

    return NextResponse.json({ ok: true, delivered: true });
  } catch (err) {
    console.error('[contact] send failure:', err);
    return NextResponse.json({ error: 'Message could not be sent right now.' }, { status: 502 });
  }
}
