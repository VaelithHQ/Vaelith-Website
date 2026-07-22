import type { Metadata } from 'next';
import { CaseStudyGrid } from '@/components/work/CaseStudyGrid';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Case studies from Vaelith.',
};

export default function WorkPage() {
  return (
    <>
      <div className="mx-auto max-w-2xl px-6 pb-4 pt-20 text-center sm:px-8 sm:pt-28">
        <p className="font-utility text-xs uppercase tracking-widest3 text-accent-bright">
          Work
        </p>
        <h1 className="mt-5 font-display text-4xl font-medium leading-tight tracking-wide text-ink sm:text-5xl">
          Proof, not promises.
        </h1>
        <p className="mt-7 font-body text-lg leading-relaxed text-ink-tagline sm:text-xl">
          What we've built, what it solves, and how it thinks. Live demos land here once
          they're deployed.
        </p>
      </div>

      <div className="mx-auto max-w-content px-6 py-16 sm:px-8 sm:py-20">
        <CaseStudyGrid />
      </div>
    </>
  );
}
