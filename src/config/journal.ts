export interface JournalBlock {
  type: 'paragraph' | 'heading' | 'quote' | 'list' | 'code';
  content?: string;
  items?: string[];
  language?: string;
}

export interface JournalArticle {
  slug: string;
  title: string;
  category:
    | 'Architecture'
    | 'AI & ML'
    | 'Engineering Concepts'
    | 'Project Notes'
    | 'Editorial Guide';
  date: string;
  readingTime: string;
  status: 'Editable Template' | 'System Note' | 'Local Draft' | 'Published';
  excerpt: string;
  tags?: string[];
  published?: boolean;
  blocks: JournalBlock[];
}

// Editable technical writing store.
// No fabricated personal essays are attributed to Eswar.
// Add new entries here (or import parsed Markdown files) to publish to /journal.
export const journalArticles: JournalArticle[] = [
  {
    slug: 'portfolio-rendering-and-fallback-architecture',
    title: 'How this portfolio balances procedural 3D with graceful fallbacks',
    category: 'Architecture',
    date: 'Active Build Note',
    readingTime: '3 min read',
    status: 'System Note',
    tags: ['Three.js', 'WebGL', 'Performance', 'Accessibility'],
    published: true,
    excerpt:
      'Notes on assembling a multi-part Three.js sculpture with Studio RoomEnvironment reflections, software-WebGL detection, and zero-latency accessibility.',
    blocks: [
      {
        type: 'paragraph',
        content:
          'This technical note documents the actual rendering architecture running inside this portfolio site. It is intentionally scoped to verifiable implementation decisions rather than speculative benchmarks.'
      },
      {
        type: 'heading',
        content: 'Detecting software WebGL honestly'
      },
      {
        type: 'paragraph',
        content:
          'Instead of inspecting user-agent strings, the hero canvas probes the active WebGL renderer string to detect software rasterizers. Rendering cost scales responsibly — capping pixel ratio and pacing frames after GPU sync — while preserving the same geometric silhouette and lighting rig.'
      },
      {
        type: 'heading',
        content: 'Isolating React state from WebGL lifecycles'
      },
      {
        type: 'list',
        items: [
          'The WebGL canvas mounts inside a dedicated ref container outside foreground DOM overlays.',
          'Scroll and pointer parallax rely on frame-rate independent exponential damping.',
          'When WebGL is unavailable or context is lost, a static architectural render takes over seamlessly.',
          'Users with prefers-reduced-motion enabled receive a calm single frame without continuous rotation.'
        ]
      },
      {
        type: 'quote',
        content:
          'A visual centerpiece should never prevent a visitor from reading your typography, inspecting your projects, or reaching your contact details.'
      }
    ]
  },
  {
    slug: 'publishing-guide-for-this-journal',
    title: 'Adding your own engineering articles to this journal',
    category: 'Editorial Guide',
    date: 'Template Entry',
    readingTime: '2 min read',
    status: 'Editable Template',
    tags: ['Markdown', 'Publishing', 'Template'],
    published: true,
    excerpt:
      'Reserved slot demonstrating search, category filtering, reading time, and structured article rendering without inventing fake authored essays.',
    blocks: [
      {
        type: 'paragraph',
        content:
          'No fictional blog posts are fabricated under Eswar’s name. Replace or append entries inside src/config/journal.ts to publish essays on engineering concepts, AI experiments, architecture notes, and lessons learned.'
      },
      {
        type: 'heading',
        content: 'Supported structured blocks'
      },
      {
        type: 'code',
        language: 'ts',
        content: `{
  slug: 'evaluating-retrieval-pipelines',
  title: 'Notes on Evaluating Hybrid Code Retrieval',
  category: 'AI & ML',
  date: 'YYYY-MM-DD',
  readingTime: '5 min read',
  status: 'System Note',
  excerpt: 'Short summary shown on the journal index.',
  blocks: [
    { type: 'paragraph', content: 'Your technical write-up...' }
  ]
}`
      },
      {
        type: 'paragraph',
        content:
          'Once added, articles appear automatically on the homepage preview, /journal index with instant search and category filters, and their own shareable /journal/:slug route.'
      }
    ]
  }
];

export const journalCategories: Array<'All' | JournalArticle['category']> = [
  'All',
  'Architecture',
  'AI & ML',
  'Engineering Concepts',
  'Project Notes',
  'Editorial Guide'
];
