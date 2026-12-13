export interface AppScreen {
  readonly id: string;
  readonly label: string;
  readonly lightSrc: string;
  readonly darkSrc: string;
  readonly alt: string;
}

export interface FeatureModule {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly illustration: string;
  readonly illustrationAlt: string;
}

export interface BenefitCard {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly illustration: string;
  readonly illustrationAlt: string;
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
