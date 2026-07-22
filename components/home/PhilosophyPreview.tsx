import { Button } from '@/components/ui/Button';
import { SectionMark } from '@/components/layout/SectionMark';
import { RevealOnScroll } from '@/components/layout/RevealOnScroll';

export function PhilosophyPreview() {
  return (
    <section className="mx-auto max-w-content px-6 py-24 sm:px-8 sm:py-28">
      <RevealOnScroll className="mx-auto max-w-2xl text-center">
        <SectionMark className="mb-10" />
        <p className="font-body text-xl leading-relaxed text-ink sm:text-2xl">
          Most systems fail one piece at a time — a pipeline built without asking what decision
          it feeds, a dashboard built without asking who actually acts on it. Vaelith reads a
          business as one connected system before proposing any tool or fix.
        </p>
        <div className="mt-9">
          <Button href="/approach" variant="text">
            Read Our Approach
          </Button>
        </div>
      </RevealOnScroll>
    </section>
  );
}
