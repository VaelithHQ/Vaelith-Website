import { cn } from '@/lib/utils';

interface SectionMarkProps {
  className?: string;
  align?: 'center' | 'left';
}

/**
 * The site's recurring signature device: a hairline rule broken by a small
 * angular tick that echoes the blade-point of the Vaelith mark. Used instead
 * of numbered markers (01 / 02 / 03) since the content it separates rarely
 * carries genuine sequence — this signals "new section," nothing more.
 */
export function SectionMark({ className, align = 'center' }: SectionMarkProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-5',
        align === 'center' ? 'justify-center' : 'justify-start',
        className
      )}
      aria-hidden
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-accent/50 sm:w-20" />
      <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
        <path
          d="M1 1L5 11L9 1"
          stroke="#d7dee6"
          strokeWidth="1"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-accent/50 sm:w-20" />
    </div>
  );
}
