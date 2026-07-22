import { Principle } from '@/lib/types';
import { RevealOnScroll } from '@/components/layout/RevealOnScroll';

export function PrincipleCard({ principle, index }: { principle: Principle; index: number }) {
  return (
    <RevealOnScroll delayMs={index * 90}>
      <div className="group flex gap-6 border-t border-hairline py-9 transition-colors duration-300 hover:border-hairline-bright sm:gap-10 sm:py-11">
        <svg
          className="mt-1.5 shrink-0 text-accent/50 transition-colors duration-300 group-hover:text-accent-bright"
          width="12"
          height="15"
          viewBox="0 0 12 15"
          fill="none"
          aria-hidden
        >
          <path d="M1 1L6 14L11 1" stroke="currentColor" strokeWidth="1" strokeLinecap="square" />
        </svg>
        <div>
          <h3 className="font-display text-xl font-medium tracking-wide text-ink sm:text-2xl">
            {principle.title}
          </h3>
          <p className="mt-3 max-w-2xl font-body text-base leading-relaxed text-ink-tagline sm:text-lg">
            {principle.description}
          </p>
        </div>
      </div>
    </RevealOnScroll>
  );
}
