export type StartupResearchCategory =
  | 'Company analysis'
  | 'Industry analysis'
  | 'Business models'
  | 'Founder insights'
  | 'Investment fundamentals'
  | 'Technology trends';

export interface StartupResearchNote {
  id: string;
  title: string;
  category: StartupResearchCategory;
  summary: string;
  keyTakeaways: string[];
  perspective: string;
}

export interface StartupAnalysisField {
  key: string;
  label: string;
  prompt: string;
}

// 14-point structured startup analysis template (interactive in StartupResearchSection)
export const startupAnalysisTemplate: StartupAnalysisField[] = [
  { key: 'problem', label: '01 · Problem clarity', prompt: 'What painful, recurring problem is solved — and for whom?' },
  { key: 'customer', label: '02 · Target customer', prompt: 'Who feels this pain acutely enough to adopt early and pay?' },
  { key: 'market', label: '03 · Market structure', prompt: 'Is the category expanding, fragmented, regulated, or winner-take-most?' },
  { key: 'product', label: '04 · Product wedge', prompt: 'What specific workflow wedge beats incumbents on day one?' },
  { key: 'tech', label: '05 · Technology leverage', prompt: 'Does the technical architecture compound reliability, speed, or cost?' },
  { key: 'model', label: '06 · Business model', prompt: 'How does revenue scale — usage, seat, transaction, or infrastructure?' },
  { key: 'unitEconomics', label: '07 · Unit economics', prompt: 'Are gross margins, retention, and payback period structurally healthy?' },
  { key: 'distribution', label: '08 · Distribution', prompt: 'How does the product acquire users repeatably without unsustainable spend?' },
  { key: 'moat', label: '09 · Defensibility / Moat', prompt: 'What protects margins over time — data, workflow lock-in, network effects, or brand?' },
  { key: 'competition', label: '10 · Competitive landscape', prompt: 'What do existing tools, spreadsheets, or internal teams already do well?' },
  { key: 'founders', label: '11 · Founder-market fit', prompt: 'Why is this team uniquely equipped to navigate the nuances of this problem?' },
  { key: 'timing', label: '12 · Why now?', prompt: 'What regulatory, hardware, cost, or AI shift unlocked this recently?' },
  { key: 'risks', label: '13 · Key risks', prompt: 'What single assumption, if wrong, breaks the core thesis?' },
  { key: 'verdict', label: '14 · Learning takeaway', prompt: 'What principle applies to building future products or evaluating peers?' }
];

// Clearly framed as learning and aspirational study — NOT an active fund or investment track record.
export const startupResearchLibrary: StartupResearchNote[] = [
  {
    id: 'ai-infra-value-capture',
    title: 'Where Durable Value Settles in Applied AI Products',
    category: 'Technology trends',
    summary:
      'Studying the distinction between thin prompt wrappers and systems owning proprietary data loops, evaluation harnesses, and mission-critical workflows.',
    keyTakeaways: [
      'Model capabilities commoditize faster than clean domain workflows and audit trails.',
      'Evaluation, observability, and reliable error recovery drive enterprise willingness to pay.',
      'Distribution embedded inside existing team habits outlasts novelty demos.'
    ],
    perspective: 'Directly informs engineering choices behind NeuralOps and CodeAtlas.'
  },
  {
    id: 'developer-tool-business-models',
    title: 'Bottom-Up Adoption & Usage-Based Developer Infrastructure',
    category: 'Business models',
    summary:
      'Examining how developer platforms balance open-source trust, self-hosted transparency, and sustainable paid operational layers.',
    keyTakeaways: [
      'Fast local setup creates genuine word-of-mouth credibility with technical buyers.',
      'Paid tiers succeed when removing operational burden — auth, scaling, backups, compliance — rather than crippling core utility.'
    ],
    perspective: 'Learning study for future product-building decisions.'
  },
  {
    id: 'fintech-trust-economics',
    title: 'Trust, Compliance & Retention in Modern Fintech',
    category: 'Industry analysis',
    summary:
      'Exploring why financial-data and trading tools compound slowly at first yet benefit from high switching discipline once accuracy is trusted.',
    keyTakeaways: [
      'Transparent data provenance and honest risk boundaries matter more than flashy dashboards.',
      'Clear unit economics and low churn beat subsidized growth surges across market cycles.'
    ],
    perspective: 'Connects engineering discipline with financial market curiosity.'
  },
  {
    id: 'founder-execution-habits',
    title: 'Notes on Small-Team Velocity & Customer Proximity',
    category: 'Founder insights',
    summary:
      'Recurring observations from studying public founder interviews: tight feedback loops, clear scope discipline, and honest post-mortems.',
    keyTakeaways: [
      'Solve one concrete workflow sharply before broadening the roadmap.',
      'Write clear assumptions down early so pivots come from evidence rather than impulse.'
    ],
    perspective: 'Guiding principle for independent builds and hackathon sprints.'
  },
  {
    id: 'capital-allocation-basics',
    title: 'Foundations of Early-Stage Risk & Asymmetric Learning',
    category: 'Investment fundamentals',
    summary:
      'Introductory notes on power-law outcomes, downside awareness, and why disciplined questioning matters before any future investing path.',
    keyTakeaways: [
      'Understand base rates, dilution basics, and customer retention durability before focusing on headline valuations.',
      'Build real operating empathy as an engineer and builder before ever evaluating founders as a capital allocator.'
    ],
    perspective: 'Aspirational long-term study only — Eswar does not operate an investment fund.'
  },
  {
    id: 'company-teardown-template',
    title: 'Personal Company Analysis Workflow (Editable)',
    category: 'Company analysis',
    summary:
      'Structured slot reserved for documenting deep dives into specific software, AI, and fintech businesses using the 14-point analyzer above.',
    keyTakeaways: [
      'Keep thesis notes date-stamped and tied to primary public filings or product docs.',
      'Revisit assumptions quarterly to see which predictions held up and why.'
    ],
    perspective: 'Editable template — zero fabricated investment deals or private portfolio claims.'
  }
];

export const startupResearchCategories: Array<'All' | StartupResearchCategory> = [
  'All',
  'Company analysis',
  'Industry analysis',
  'Business models',
  'Founder insights',
  'Investment fundamentals',
  'Technology trends'
];
