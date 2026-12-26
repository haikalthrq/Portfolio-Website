import type { CollectionEntry } from 'astro:content';

export type AccessLevel =
  | 'public'
  | 'public_examples_login_for_free_query'
  | 'login_required'
  | 'open_source'
  | 'personal_portfolio_demo';

export interface NavItem {
  label: string;
  href: string;
  matchPath?: string;
  /** Keep planned v1 routes declared here; only render entries whose destination exists. */
  available: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
  external: boolean;
  displayText: string;
  available: boolean;
}

export interface PublicationRef {
  title: string;
  journal: string;
  publisher: string;
  year: number;
  role: string;
  doi: string;
  doiUrl: string;
  garudaId: string;
  garudaUrl: string;
}

export type WorkEntry = CollectionEntry<'work'>;
export type WorkData = WorkEntry['data'];
export type WorkMetric = WorkData['metrics'][number];

export const SITE = {
  name: 'Haikal Thoriq Athaya',
  roleLabel: 'Applied AI, Data & Backend Engineer',
  location: 'Bekasi, Indonesia',
  domain: 'https://haikalathaya.cv',
  email: 'haikalthrq@gmail.com',
  githubUrl: 'https://github.com/haikalthrq',
  linkedinUrl: 'https://www.linkedin.com/in/haikalthrq/',
  defaultTitle: 'Haikal Thoriq Athaya — Applied AI, Data & Backend Engineer',
  defaultDescription:
    'Portfolio of Haikal Thoriq Athaya, building citation-grounded AI retrieval systems, public-data analytics portals, and zero-dependency backend tooling.',
  locale: 'en_US',
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Work', href: '/#work', available: true },
  { label: 'Research', href: '/#research', available: true },
  // Planned for Sesi 4 (/about and /about#cv) — hidden from rendered nav until route exists.
  { label: 'About', href: '/about', matchPath: '/about', available: false },
  { label: 'CV', href: '/about#cv', available: false },
  { label: 'Contact', href: '/#contact', available: true },
] as const;

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    label: 'Email',
    href: `mailto:${SITE.email}`,
    external: false,
    displayText: SITE.email,
    available: true,
  },
  {
    label: 'GitHub',
    href: SITE.githubUrl,
    external: true,
    displayText: 'GitHub',
    available: true,
  },
  {
    label: 'LinkedIn',
    href: SITE.linkedinUrl,
    external: true,
    displayText: 'LinkedIn',
    available: true,
  },
  // Planned for Sesi 4 (/about#cv) — hidden from rendered footer until route exists.
  {
    label: 'Public CV',
    href: '/about#cv',
    external: false,
    displayText: 'Public CV',
    available: false,
  },
] as const;

export const JITECS_PUBLICATION: PublicationRef = {
  title:
    'Comparative Analysis of Machine Learning Algorithms for Optimal Decision-Making in Data-Driven Applications',
  journal: 'Journal of Information Technology and Computer Science (JITeCS)',
  publisher: 'Universitas Brawijaya',
  year: 2025,
  role: 'Co-author',
  doi: '10.25126/jitecs.2025101921',
  doiUrl: 'https://doi.org/10.25126/jitecs.2025101921',
  garudaId: '11132105',
  garudaUrl: 'https://garuda.kemdiktisaintek.go.id/author/view/11132105',
};

export const ACCESS_LEVEL_LABELS: Record<AccessLevel, string> = {
  public: 'Public',
  public_examples_login_for_free_query: 'Public examples · Login required for free-form queries',
  login_required: 'Login-protected',
  open_source: 'Open Source',
  personal_portfolio_demo: 'Personal portfolio demo',
};
