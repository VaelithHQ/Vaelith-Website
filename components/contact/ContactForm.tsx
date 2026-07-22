'use client';

import { FormEvent, useState } from 'react';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok) {
        setStatus('error');
        setErrorMsg(json.error || 'Something went wrong. Please try again.');
        return;
      }

      setStatus('success');
      form.reset();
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
