export interface VentureArea {
  id: 'startup-interests' | 'investment-learning' | 'future-vision';
  label: string;
  heading: string;
  intro: string;
  items: string[];
}

export const ventureAreas: VentureArea[] = [
  {
    id: 'startup-interests',
    label: 'Startup Interests',
    heading: 'Technology-driven domains worth building in.',
    intro:
      'Domains where software leverage, intelligent automation, and careful product execution can solve persistent real-world problems.',
    items: [
      'Artificial Intelligence',
      'SaaS',
      'FinTech',
      'Developer tools',
      'Cybersecurity',
      'Enterprise technology',
      'Education technology',
      'Automation'
    ]
  },
  {
    id: 'investment-learning',
    label: 'Investment Learning',
    heading: 'Understanding what makes businesses endure.',
    intro:
      'Developing analytical literacy beyond code — studying how revenue compounds, moats defend margins, and founders discover product-market fit.',
    items: [
      'Business fundamentals',
      'Revenue models',
      'Unit economics',
      'Market opportunity',
      'Competitive advantage',
      'Founder-market fit',
      'Financial analysis',
      'Long-term value creation'
    ]
  },
  {
    id: 'future-vision',
    label: 'Future Vision',
    heading: 'Connecting engineering, finance & venture building.',
    intro:
      'An explicit long-term ambition — not a claim of an existing investment portfolio — guiding what I study and build today.',
    items: [
      'Become a technology entrepreneur',
      'Explore startup opportunities',
      'Build sustainable businesses',
      'Become an informed startup investor',
      'Connect engineering, finance and business thinking'
    ]
  }
];

export interface VentureNode {
  id: string;
  label: string;
  ring: 'Core' | 'Sector' | 'Discipline';
  description: string;
  x: number;
  y: number;
  links: string[];
}

export const ventureNodes: VentureNode[] = [
  {
    id: 'value',
    label: 'Value Creation',
    ring: 'Core',
    description: 'Connecting technical leverage, market understanding, and sound capital allocation.',
    x: 410,
    y: 165,
    links: ['ai', 'fintech', 'devtools', 'security', 'unit-econ', 'founders']
  },
  {
    id: 'ai',
    label: 'AI & Automation',
    ring: 'Sector',
    description: 'Practical intelligence embedded cleanly into durable enterprise and developer workflows.',
    x: 170,
    y: 80,
    links: ['value', 'devtools', 'saas']
  },
  {
    id: 'fintech',
    label: 'FinTech',
    ring: 'Sector',
    description: 'Market infrastructure, analytics, and transparent financial tooling.',
    x: 650,
    y: 80,
    links: ['value', 'unit-econ', 'security']
  },
  {
    id: 'devtools',
    label: 'Developer Tools',
    ring: 'Sector',
    description: 'Systems that make building, debugging, and understanding complex software calmer.',
    x: 140,
    y: 235,
    links: ['value', 'ai', 'saas']
  },
  {
    id: 'security',
    label: 'Cybersecurity',
    ring: 'Sector',
    description: 'Defending infrastructure and verifying trust as automation expands.',
    x: 680,
    y: 235,
    links: ['value', 'fintech', 'enterprise']
  },
  {
    id: 'saas',
    label: 'SaaS & EdTech',
    ring: 'Sector',
    description: 'Recurring software models and accessible skill-building platforms.',
    x: 280,
    y: 295,
    links: ['ai', 'devtools', 'unit-econ']
  },
  {
    id: 'unit-econ',
    label: 'Unit Economics',
    ring: 'Discipline',
    description: 'Evaluating revenue durability, margins, and sustainable customer economics.',
    x: 540,
    y: 295,
    links: ['value', 'fintech', 'saas']
  },
  {
    id: 'founders',
    label: 'Founder-Market Fit',
    ring: 'Discipline',
    description: 'Learning how deep domain insight and execution clarity shape early-stage teams.',
    x: 410,
    y: 46,
    links: ['value', 'ai', 'fintech']
  },
  {
    id: 'enterprise',
    label: 'Enterprise Tech',
    ring: 'Sector',
    description: 'High-trust data and workflow infrastructure built for longevity.',
    x: 560,
    y: 165,
    links: ['security', 'fintech', 'unit-econ']
  }
];
