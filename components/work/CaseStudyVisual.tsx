import { CapabilityCategory } from '@/lib/types';
import { cn } from '@/lib/utils';

const MOTIFS: Record<CapabilityCategory, JSX.Element> = {
  'Predictive Systems': (
    <path
      d="M4 74 L26 58 L48 66 L70 34 L92 44 L114 16"
      fill="none"
      stroke="#d7dee6"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  'Business Intelligence & Analytics': (
    <g stroke="#d7dee6" strokeWidth="1.5" strokeLinecap="round">
      <line x1="14" y1="80" x2="14" y2="40" />
      <line x1="40" y1="80" x2="40" y2="20" />
      <line x1="66" y1="80" x2="66" y2="54" />
      <line x1="92" y1="80" x2="92" y2="32" />
      <line x1="118" y1="80" x2="118" y2="60" />
    </g>
  ),
  'Data Engineering & Infrastructure': (
    <g stroke="#d7dee6" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="16" cy="24" r="3" fill="#d7dee6" stroke="none" />
      <circle cx="16" cy="60" r="3" fill="#d7dee6" stroke="none" />
      <circle cx="60" cy="42" r="3" fill="#d7dee6" stroke="none" />
      <circle cx="104" cy="24" r="3" fill="#d7dee6" stroke="none" />
      <circle cx="104" cy="60" r="3" fill="#d7dee6" stroke="none" />
      <path d="M16 24 L60 42 M16 60 L60 42 M60 42 L104 24 M60 42 L104 60" fill="none" />
    </g>
  ),
};

export function CaseStudyVisual({
  category,
  tall,
}: {
  category: CapabilityCategory;
  tall?: boolean;
}) {
  return (
    <div
      className={cn(
        'relative flex items-center justify-center overflow-hidden border-b border-hairline bg-void/60',
        tall ? 'h-64 border' : 'h-40'
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(238,240,242,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(238,240,242,0.05) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <svg
        viewBox="0 0 128 96"
        className={cn('relative w-auto opacity-80', tall ? 'h-36' : 'h-24')}
        aria-hidden
      >
        {MOTIFS[category]}
      </svg>
    </div>
  );
}
