import type { Metadata } from 'next';
import { CapabilityGrid } from '@/components/what-we-do/CapabilityGrid';
import { ClosingCta } from '@/components/home/ClosingCta';

export const metadata: Metadata = {
  title: 'What We Do',
  description:
    'Three fixed capability categories: Data Engineering & Infrastructure, Predictive Systems, and Business Intelligence & Analytics.',
};

export default function WhatWeDoPage() {
  return (
    <>
      <div className="mx-auto max-w-2xl px-6 pb-4 pt-20 text-center sm:px-8 sm:pt-28">
        <p className="font-utility text-xs uppercase tracking-widest3 text-accent-bright">
          What We Do
        </p>
        <h1 className="mt-5 font-display text-4xl font-medium leading-tight tracking-wide text-ink sm:text-5xl">
          Three ways in. One way of thinking.
        </h1>
        <p className="mt-7 font-body text-lg leading-relaxed text-ink-tagline sm:text-xl">
          These categories are deliberately fixed — not named after whatever we happen to be
          building this quarter. Products move through them. The categories don't move.
        </p>
      </div>

      <div className="mx-auto max-w-content px-6 py-16 sm:px-8 sm:py-20">
        <CapabilityGrid />
      </div>

      <ClosingCta />
    </>
  );
}
