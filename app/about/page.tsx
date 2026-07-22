import type { Metadata } from 'next';
import { OriginStory } from '@/components/about/OriginStory';
import { MissionStatement } from '@/components/about/MissionStatement';
import { ValuesList } from '@/components/about/ValuesList';
import { ClosingCta } from '@/components/home/ClosingCta';

export const metadata: Metadata = {
  title: 'About',
  description: 'Why Vaelith exists, what it is trying to change, and the values it operates by.',
};

export default function AboutPage() {
  return (
    <>
      <div className="mx-auto max-w-2xl px-6 pb-4 pt-20 text-center sm:px-8 sm:pt-28">
        <p className="font-utility text-xs uppercase tracking-widest3 text-accent-bright">
          About
        </p>
        <h1 className="mt-5 font-display text-4xl font-medium leading-tight tracking-wide text-ink sm:text-5xl">
          Why Vaelith exists.
        </h1>
      </div>

      <OriginStory />
      <MissionStatement />
      <ValuesList />
      <ClosingCta />
    </>
  );
}
