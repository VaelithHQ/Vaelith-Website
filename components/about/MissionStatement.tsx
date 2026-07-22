import { SectionMark } from '@/components/layout/SectionMark';

export function MissionStatement() {
  return (
    <div className="border-y border-hairline bg-void/40">
      <div className="mx-auto max-w-2xl px-6 py-16 text-center sm:px-8 sm:py-20">
        <p className="font-utility text-xs uppercase tracking-widest3 text-accent-bright">
          Mission
        </p>
        <p className="mt-6 font-display text-2xl font-medium leading-snug tracking-wide text-ink sm:text-3xl">
          To make businesses trust their own data enough to act on it — not because it's
          polished, but because it's actually right.
        </p>
        <SectionMark className="mt-9" />
      </div>
    </div>
  );
}
