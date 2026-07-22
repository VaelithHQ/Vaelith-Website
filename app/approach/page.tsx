import type { Metadata } from 'next';
import { ApproachIntro } from '@/components/approach/ApproachIntro';
import { PrincipleCard } from '@/components/approach/PrincipleCard';
import { ClosingCta } from '@/components/home/ClosingCta';
import { principles } from '@/lib/data/principles';

export const metadata: Metadata = {
  title: 'Approach',
  description:
    'Systemic Engineering: how Vaelith reads a business as one connected system before proposing any tool or fix.',
};

export default function ApproachPage() {
  return (
    <>
      <ApproachIntro />
      <div className="mx-auto max-w-3xl px-6 pb-24 pt-8 sm:px-8 sm:pb-28">
        {principles.map((principle, i) => (
          <PrincipleCard key={principle.id} principle={principle} index={i} />
        ))}
      </div>
      <ClosingCta />
    </>
  );
}
