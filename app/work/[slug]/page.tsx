import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { caseStudies } from '@/lib/data/caseStudies';
import { CaseStudyDetail } from '@/components/work/CaseStudyDetail';
import { Button } from '@/components/ui/Button';

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const caseStudy = caseStudies.find((c) => c.slug === params.slug);
  if (!caseStudy) return {};
  return {
    title: caseStudy.title,
    description: caseStudy.summary,
  };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const caseStudy = caseStudies.find((c) => c.slug === params.slug);

  if (!caseStudy) {
    notFound();
  }

  if (caseStudy.status !== 'live') {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center px-6 py-32 text-center sm:px-8">
        <p className="font-utility text-xs uppercase tracking-widest3 text-accent-bright">
          {caseStudy.category}
        </p>
        <h1 className="mt-5 font-display text-3xl font-medium tracking-wide text-ink">
          {caseStudy.title}
        </h1>
        <p className="mt-4 font-body text-lg text-ink-tagline">
          This case study isn't published yet — {caseStudy.title} is still in development.
        </p>
        <div className="mt-9">
          <Button href="/work" variant="ghost" arrow="left">
            Back to Work
          </Button>
        </div>
      </div>
    );
  }

  return <CaseStudyDetail caseStudy={caseStudy} />;
}
