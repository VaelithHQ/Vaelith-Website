import { Capability } from '@/lib/types';
import { Card } from '@/components/ui/Card';
import { RevealOnScroll } from '@/components/layout/RevealOnScroll';

const NUMERALS = ['I', 'II', 'III'];

export function CapabilityCard({
  capability,
  index,
}: {
  capability: Capability;
  index: number;
}) {
  return (
    <RevealOnScroll delayMs={index * 100}>
      <Card className="flex h-full flex-col p-9 sm:p-10">
        <span className="font-display text-sm tracking-widest2 text-accent/70">
          {NUMERALS[index] ?? index + 1}
        </span>
        <h3 className="mt-5 font-display text-2xl font-medium leading-snug tracking-wide text-ink">
          {capability.title}
        </h3>
        <p className="mt-4 font-body text-base leading-relaxed text-ink-tagline">
          {capability.description}
        </p>
        {capability.signal && (
          <p className="mt-6 border-t border-hairline pt-5 font-utility text-[13px] italic leading-relaxed text-ink-faint">
            {capability.signal}
          </p>
        )}
      </Card>
    </RevealOnScroll>
  );
}
