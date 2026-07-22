import { caseStudies } from '@/lib/data/caseStudies';
import { CaseStudyCard } from './CaseStudyCard';
import { RevealOnScroll } from '@/components/layout/RevealOnScroll';

export function CaseStudyGrid() {
  return (
    // Capped at 2 columns and a narrower max-width for now since there are
    // only 2 case studies — this avoids an empty 3rd slot in a 3-col grid.
    // Bump back to `sm:grid-cols-2 lg:grid-cols-3` (and widen the wrapper in
    // app/work/page.tsx back to max-w-content) once a 3rd project is added.
    <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
      {caseStudies.map((caseStudy, i) => (
        <RevealOnScroll key={caseStudy.slug} delayMs={i * 80}>
          <CaseStudyCard caseStudy={caseStudy} />
        </RevealOnScroll>
      ))}
    </div>
  );
}
