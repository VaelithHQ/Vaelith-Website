import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact/ContactForm';
import { ContactLinks } from '@/components/contact/ContactLinks';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Vaelith.',
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-content px-6 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-utility text-xs uppercase tracking-widest3 text-accent-bright">
          Contact
        </p>
        <h1 className="mt-5 font-display text-4xl font-medium leading-tight tracking-wide text-ink sm:text-5xl">
          Let's talk about the actual problem.
        </h1>
        <p className="mt-7 font-body text-lg leading-relaxed text-ink-tagline sm:text-xl">
          Tell us what's happening, not what you think the fix should be. We'll take it
          from there.
        </p>
      </div>

      <div className="mx-auto mt-16 grid max-w-3xl gap-10 sm:grid-cols-[1.3fr_1fr]">
        <ContactForm />
        <ContactLinks />
      </div>
    </div>
  );
}
