export type ChangelogCategory =
  | 'Platform'
  | 'Design'
  | 'Engineering'
  | 'Ecosystem'
  | 'Security'
  | 'Accessibility';

export interface ChangelogEntry {
  id: string;
  version: string;
  date: string;
  title: string;
  description: string;
  category: ChangelogCategory;
  relatedPath?: string;
  approved: boolean;
  screenshotUrl?: string;
}

// Pure data module (no asset imports) so server.ts can serve /changelog.xml RSS 2.0 directly.
export const changelogSeed: ChangelogEntry[] = [
  {
    id: 'rel-1-5-0',
    version: 'v1.5.0',
    date: '2026-12-24',
    title: 'Final professional-grade suite',
    description:
      'Added strictly gated testimonials, verified engineering metrics, English and Telugu localization, three tailored recruiter profiles, release changelog with RSS feed, digital business card with offline QR and vCard download, ErrorBoundary with lazy route splitting, live Core Web Vitals telemetry in Insights, and a client-side AES-GCM encrypted personal vault.',
    category: 'Security',
    relatedPath: '/changelog',
    approved: true
  },
  {
    id: 'rel-1-4-0',
    version: 'v1.4.0',
    date: '2026-12-22',
    title: 'Living personal digital ecosystem',
    description:
      'Expanded the portfolio into an interconnected personal workspace with searchable Archive, Global Opportunities tracker, Engineering Decision Records (ADRs), Learning Library, Ideas Pipeline, Talks archive, Build-in-Public updates, real-count Insights dashboard, and consent-aware Privacy Center.',
    category: 'Ecosystem',
    relatedPath: '/insights',
    approved: true
  },
  {
    id: 'rel-1-3-0',
    version: 'v1.3.0',
    date: '2026-12-19',
    title: 'Express API, ASK ESWAR guide, and local studio',
    description:
      'Introduced the Express full-stack server with server-side Gemini Interactions API integration for ASK ESWAR, validated contact intake with mailto fallback, interactive knowledge graph, startup evaluation analyzer, safe Markdown journal composer, brand kit page, and local browser-based portfolio studio.',
    category: 'Engineering',
    relatedPath: '/brand-kit',
    approved: true
  },
  {
    id: 'rel-1-2-0',
    version: 'v1.2.0',
    date: '2026-12-15',
    title: 'Multidisciplinary builder expansion',
    description:
      'Added the chronological journey timeline, four hackathon records with dedicated case studies, financial market research and trading philosophy sections, entrepreneurial interests, and curated technical journal articles.',
    category: 'Platform',
    relatedPath: '/journal',
    approved: true
  },
  {
    id: 'rel-1-1-0',
    version: 'v1.1.0',
    date: '2026-12-11',
    title: 'Signature brand identity and navigation utilities',
    description:
      'Delivered the custom monochrome ESWAR wordmark, favicon, short cinematic intro with skip and reduced-motion support, keyboard-accessible command palette (Ctrl/Cmd+K), and recruiter quick-view page.',
    category: 'Accessibility',
    relatedPath: '/recruiter',
    approved: true
  },
  {
    id: 'rel-1-0-0',
    version: 'v1.0.0',
    date: '2026-12-08',
    title: 'Initial 3D cinematic portfolio release',
    description:
      'Launched the dark minimalist monochrome experience featuring the procedural Three.js kinetic astrolabe, editorial typography system, responsive layouts, and five flagship engineering case studies: QuantPulse, NeuralOps, CodeAtlas, DataMesh, and SyncSpace.',
    category: 'Design',
    relatedPath: '/',
    approved: true
  }
];

export function getPublishedChangelog(list: ChangelogEntry[]): ChangelogEntry[] {
  return [...list]
    .filter((entry) => entry.approved)
    .sort((a, b) => b.date.localeCompare(a.date));
}
