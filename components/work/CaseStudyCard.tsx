import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CaseStudy } from '@/lib/types';
import { Card } from '@/components/ui/Card';
import { CaseStudyVisual } from './CaseStudyVisual';
import { cn } from '@/lib/utils';

export function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  const isLive = caseStudy.status === 'live';

  const content = (
    <Card className={cn('flex h-full flex-col overflow-hidden p-0', !isLive && 'opacity-80')}>
      <CaseStudyVisual category={caseStudy.category} />
      <div className="flex flex-1 flex-col p-7 sm:p-8">
        <div className="flex items-center justify-between">
          <span className="font-utility text-[10px] uppercase tracking-widest2 text-accent-bright">
            {caseStudy.category}
          </span>
          {!isLive && (
            <span className="font-utility text-[10px] uppercase tracking-widest2 text-ink-faint">
              In Progress
            </span>
          )}
        </div>
        <h3 className="mt-4 font-display text-xl font-medium tracking-wide text-ink">
          {caseStudy.title}
        </h3>
        <p className="mt-1 font-body text-[15px] italic text-ink-tagline">{caseStudy.tagline}</p>
        <p className="mt-4 flex-1 font-body text-sm leading-relaxed text-ink-tagline">
          {caseStudy.summary}
        </p>
        {isLive && (
          <span className="mt-6 flex items-center gap-1.5 font-utility text-[11px] uppercase tracking-widest2 text-accent-bright">
            View Case Study
            <ArrowRight
              aria-hidden
              size={13}
              strokeWidth={2}
              className="transition-transform duration-300 ease-blade group-hover:translate-x-1"
            />
          </span>
        )}
      </div>
    </Card>
  );

  if (!isLive) {
    return <div className="cursor-default">{content}</div>;
  }

  return (
    <Link href={`/work/${caseStudy.slug}`} className="block h-full">
      {content}
    </Link>
  );
}
