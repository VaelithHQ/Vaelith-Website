'use client';

import { FormEvent, useState } from 'react';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';

type Status = 'idle' | 'submitting' | 'success' | 'error';

// Set in Vercel → Settings → Environment Variables (and .env.local for dev).
// Must be NEXT_PUBLIC_ since the browser submits directly to Formspree —
// there's no backend involved anymore.
const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!FORMSPREE_ENDPOINT) {
      setStatus('error');
      setErrorMsg('Form is not connected yet — missing NEXT_PUBLIC_FORMSPREE_ENDPOINT.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    const form = e.currentTarget;

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });

      if (res.ok) {
        setStatus('success');
        form.reset();
        return;
      }

      const json = await res.json().catch(() => null);
      const message =
        json?.errors?.map((err: { message: string }) => err.message).join(', ') ||
        'Something went wrong. Please try again.';
      setStatus('error');
      setErrorMsg(message);
    } catch {
      setStatus('error');
      setErrorMsg("Couldn't reach the server. Please try again in a moment.");
    }
  }

  if (status === 'success') {
    return (
      <div className="border border-hairline-bright bg-accent/5 px-6 py-10 text-center">
        <p className="font-display text-xl font-medium tracking-wide text-ink">
          Message sent.
        </p>
        <p className="mt-2 font-body text-ink-tagline">
          We'll get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="mb-2 block font-utility text-[11px] uppercase tracking-widest2 text-ink-tagline">
          Name
        </label>
        <Input id="name" name="name" type="text" required autoComplete="name" placeholder="Your name" />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block font-utility text-[11px] uppercase tracking-widest2 text-ink-tagline">
          Email
        </label>
        <Input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block font-utility text-[11px] uppercase tracking-widest2 text-ink-tagline">
          Message
        </label>
        <Textarea id="message" name="message" required rows={5} placeholder="What's actually happening?" />
      </div>

      {status === 'error' && (
        <p className="font-utility text-sm text-red-400">{errorMsg}</p>
      )}

      <Button type="submit" variant="primary" size="lg" disabled={status === 'submitting'} className="w-full sm:w-auto">
        {status === 'submitting' ? 'Sending…' : 'Send Message'}
      </Button>
    </form>
  );
}