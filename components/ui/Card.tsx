import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export function Card({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'group relative border border-hairline bg-surface/60 bg-card-gradient transition-colors duration-300 ease-blade hover:border-hairline-bright',
        className
      )}
      {...rest}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l border-t border-accent/0 transition-colors duration-300 group-hover:border-accent-bright/60"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b border-r border-accent/0 transition-colors duration-300 group-hover:border-accent-bright/60"
      />
      {children}
    </div>
  );
}
