export type CapabilityCategory =
  | 'Data Engineering & Infrastructure'
  | 'Predictive Systems'
  | 'Business Intelligence & Analytics';

export interface CaseStudy {
  slug: string;
  title: string;
  tagline: string;
  category: CapabilityCategory;
  status: 'live' | 'in-progress';
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
  coverImage: string;
  screenshots: string[];
  /** URL of a deployed, locked-down demo build to embed via iframe. Unset = no live demo yet. */
  demoUrl?: string;
}

export interface Capability {
  id: string;
  title: string;
  description: string;
  /** A concrete, product-agnostic symptom that signals this category applies. */
  signal?: string;
}

export interface Principle {
  id: string;
  title: string;
  description: string;
}

export interface Value {
  id: string;
  title: string;
  description: string;
}
