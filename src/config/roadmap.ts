export type RoadmapStatus =
  | 'Exploring'
  | 'Learning'
  | 'Building'
  | 'Researching'
  | 'Completed'
  | 'Future Goal';

export interface RoadmapItem {
  id: string;
  title: string;
  domain: string;
  status: RoadmapStatus;
  summary: string;
  startWindow: string;
  targetWindow: string;
  linkedPath?: string;
}

// Editable roadmap — zero fabricated completion percentages or automatic progress bars.
export const roadmapItems: RoadmapItem[] = [
  {
    id: 'rm-quantpulse-mvp',
    title: 'QuantPulse Event-Driven Replay Loop',
    domain: 'Quantitative Engineering',
    status: 'Building',
    summary:
      'Move from canonical schema blueprints to a runnable replay engine with explicit fee/slippage assumptions and synthetic sample datasets.',
    startWindow: 'Active',
    targetWindow: 'Editable target',
    linkedPath: '/projects/quantpulse'
  },
  {
    id: 'rm-neuralops-eval',
    title: 'NeuralOps Trace Collector & Regression Suite',
    domain: 'AI Observability',
    status: 'Building',
    summary:
      'Ship a lightweight OpenTelemetry trace ingestion prototype paired with golden prompt-comparison diffs.',
    startWindow: 'Active',
    targetWindow: 'Editable target',
    linkedPath: '/projects/neuralops'
  },
  {
    id: 'rm-codeatlas-ast',
    title: 'CodeAtlas Incremental Tree-sitter Indexer',
    domain: 'Developer Tools',
    status: 'Researching',
    summary:
      'Validate accurate TypeScript/Python import alias resolution and 2-hop impact exploration on small fixture repos.',
    startWindow: 'Active',
    targetWindow: 'Editable target',
    linkedPath: '/projects/codeatlas'
  },
  {
    id: 'rm-deployfest-prep',
    title: 'Google Cloud & GenAI Deployment Readiness',
    domain: 'Cloud Engineering',
    status: 'Learning',
    summary:
      'Strengthen containerized deployment hygiene, managed config boundaries, and GenAI API reliability patterns ahead of DeployFest.',
    startWindow: 'Active',
    targetWindow: 'Event window',
    linkedPath: '/hackathons/deployfest'
  },
  {
    id: 'rm-market-discipline',
    title: 'Structured Market Research Archive',
    domain: 'Financial Markets',
    status: 'Exploring',
    summary:
      'Deepen repeatable study frameworks across Forex (XAUUSD), Indian equities, and spot crypto with strict risk-first journaling.',
    startWindow: 'Ongoing',
    targetWindow: 'Long-term habit',
    linkedPath: '/#market-journal'
  },
  {
    id: 'rm-startup-thesis',
    title: 'First Published Company & Product Teardowns',
    domain: 'Entrepreneurship & Investing',
    status: 'Future Goal',
    summary:
      'Complete disciplined written teardowns of durable software and AI businesses to sharpen product judgment before future venture goals.',
    startWindow: 'Planned',
    targetWindow: 'Future horizon',
    linkedPath: '/#startup-research'
  }
];
