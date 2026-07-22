import { Principle } from '@/lib/types';

export const principles: Principle[] = [
  {
    id: 'systems-over-silos',
    title: 'Systems over silos',
    description:
      'Nothing gets optimized in isolation. A faster query means nothing if the decision three steps downstream is still a guess. We read a business as one connected system before we touch any single part of it.',
  },
  {
    id: 'decisions-over-dashboards',
    title: 'Decisions over dashboards',
    description:
      "A dashboard nobody acts on is expensive wallpaper. We build backward from the decision that actually needs to get made, not forward from whatever data happens to be lying around.",
  },
  {
    id: 'clarity-over-complexity',
    title: 'Clarity over complexity',
    description:
      "Complexity isn't sophistication — it's usually just unfinished work. If a system can't be explained in one sentence, it hasn't been solved yet. It's been hidden.",
  },
  {
    id: 'foresight-over-hindsight',
    title: 'Foresight over hindsight',
    description:
      "Most businesses have perfect vision of last quarter and none of next month. Reporting tells you what happened. We build for what hasn't happened yet.",
  },
];
