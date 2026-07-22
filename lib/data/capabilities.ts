import { Capability } from '@/lib/types';

// The three fixed capability categories. These are durable on purpose —
// never rename these to match a specific product. See lib/data/caseStudies.ts
// for how individual products map onto these categories.
export const capabilities: Capability[] = [
  {
    id: 'data-engineering',
    title: 'Data Engineering & Infrastructure',
    description:
      "Every dashboard, forecast, and decision is downstream of a pipeline. We build the pipelines, schemas, and data foundations that make everything built on top of them trustworthy — so the number in the report is a number you can act on.",
    signal: "You'll feel this if reports contradict each other depending on who ran them.",
  },
  {
    id: 'predictive-systems',
    title: 'Predictive Systems',
    description:
      "Forecasting and pattern detection that reads history for what it's actually saying about what happens next — not a guess dressed up as a graph, but a system that gets more accurate the longer it runs.",
    signal: "You'll feel this if next quarter is planned on a gut feeling and a spreadsheet.",
  },
  {
    id: 'business-intelligence',
    title: 'Business Intelligence & Analytics',
    description:
      "Raw data, however much of it you have, isn't the same as understanding. We turn it into a picture of the business clear enough that a room full of different opinions can agree on what's actually happening.",
    signal: "You'll feel this if two teams look at the same metric and see two different numbers.",
  },
];
