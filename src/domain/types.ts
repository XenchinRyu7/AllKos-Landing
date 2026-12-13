export type ModuleSpan = 'featured' | 'wide' | 'standard';

export interface FeatureModule {
  readonly id: string;
  readonly index: string;
  readonly label: string;
  readonly title: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly span: ModuleSpan;
  readonly metricNote: string;
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface ChangelogEntry {
  readonly version: string;
  readonly date: string;
  readonly channel: 'Pra-rilis' | 'Rilis Publik' | 'Beta';
  readonly title: string;
  readonly items: readonly string[];
}

export interface CommunityChannel {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly description: string;
  readonly href: string;
  readonly ctaLabel: string;
  readonly external: boolean;
}

export interface RoadmapItem {
  readonly id: string;
  readonly status: 'Selesai' | 'Sedang dikerjakan' | 'Direncanakan';
  readonly title: string;
  readonly detail: string;
}

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface EngineeringPillar {
  readonly code: string;
  readonly title: string;
  readonly detail: string;
}

export interface SiteMeta {
  readonly title: string;
  readonly description: string;
  readonly canonicalPath: string;
  readonly ogImage?: string;
  readonly noIndex?: boolean;
}
