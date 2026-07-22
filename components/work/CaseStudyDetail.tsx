import { CaseStudy } from '@/lib/types';
import { CaseStudyVisual } from './CaseStudyVisual';
import { Button } from '@/components/ui/Button';
import { SectionMark } from '@/components/layout/SectionMark';

export function CaseStudyDetail({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <article>
      <div className="mx-auto max-w-3xl px-6 pb-4 pt-20 text-center sm:px-8 sm:pt-28">
        <p className="font-utility text-xs uppercase tracking-widest3 text-accent-bright">
          {caseStudy.category}
        </p>
        <h1 className="mt-5 font-display text-4xl font-medium leading-tight tracking-wide text-ink sm:text-5xl">
          {caseStudy.title}
        </h1>
        <p className="mt-4 font-body text-xl italic text-ink-tagline">{caseStudy.tagline}</p>
      </div>

      <div className="mx-auto mt-14 max-w-content px-6 sm:px-8">
        <CaseStudyVisual category={caseStudy.category} tall />
      </div>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:px-8 sm:py-20">
        <Section title="The Problem" body={caseStudy.problem} />
        <SectionMark className="my-14" />
        <Section title="The Approach" body={caseStudy.approach} />
        <SectionMark className="my-14" />
        <Section title="The Outcome" body={caseStudy.outcome} />
      </div>

      {caseStudy.demoUrl && (
        <div className="mx-auto max-w-content px-6 pb-24 sm:px-8 sm:pb-28">
          <h2 className="mb-8 text-center font-display text-2xl font-medium tracking-wide text-ink">
            Try It Yourself
          </h2>
          <div className="overflow-hidden border border-hairline">
            <iframe
              src={caseStudy.demoUrl}
              className="h-[600px] w-full"
              title={`${caseStudy.title} demo`}
            />
          </div>
        </div>
      )}

      <div className="mx-auto max-w-content px-6 pb-24 text-center sm:px-8 sm:pb-28">
          <Button href="/work" variant="ghost" arrow="left">
            Back to Work
          </Button>
      </div>
    </article>
  );
}

function Section({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h2 className="font-display text-2xl font-medium tracking-wide text-ink">{title}</h2>
      <p className="mt-4 font-body text-lg leading-relaxed text-ink-tagline">{body}</p>
    </div>
  );
}
