import { values } from '@/lib/data/values';
import { RevealOnScroll } from '@/components/layout/RevealOnScroll';

export function ValuesList() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 sm:px-8 sm:py-20">
      <h2 className="mb-10 font-display text-2xl font-medium tracking-wide text-ink sm:text-3xl">
        Values
      </h2>
      <div>
        {values.map((value, i) => (
          <RevealOnScroll key={value.id} delayMs={i * 90}>
            <div className="flex gap-5 border-t border-hairline py-7">
              <span className="mt-1 font-display text-sm text-accent/70">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="font-display text-lg font-medium tracking-wide text-ink">
                  {value.title}
                </h3>
                <p className="mt-2 font-body text-base leading-relaxed text-ink-tagline">
                  {value.description}
                </p>
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>

      <p className="mt-10 border-t border-hairline pt-8 text-center font-utility text-[11px] uppercase tracking-widest2 text-ink-faint">
        Built by a small, focused team.
      </p>
    </div>
  );
}
