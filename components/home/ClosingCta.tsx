import { Button } from '@/components/ui/Button';
import { VaelithMark } from '@/components/layout/VaelithMark';

export function ClosingCta() {
  return (
    <section className="border-t border-hairline">
      <div className="mx-auto flex max-w-content flex-col items-center px-6 py-24 text-center sm:px-8 sm:py-28">
        <VaelithMark size={19} variant="flat" className="mb-8 opacity-80" />
        <h2 className="max-w-xl font-display text-3xl font-medium leading-snug tracking-wide text-ink sm:text-4xl">
          Have a system worth taking seriously?
        </h2>
        <p className="mt-5 max-w-md font-body text-lg text-ink-tagline">
          Tell us what's actually happening. We'll tell you what we see.
        </p>
        <div className="mt-10">
          <Button href="/contact" variant="primary" size="lg">
            Get in Touch
          </Button>
        </div>
      </div>
    </section>
  );
}
