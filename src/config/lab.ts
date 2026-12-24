export type LabStatus = 'Concept' | 'Prototype' | 'Experiment' | 'Graduating';

export type LabCategory =
  | 'AI Agent'
  | 'Developer Utility'
  | 'Fintech Tool'
  | 'API Experiment'
  | 'Data Visualization';

export interface LabExperiment {
  id: string;
  title: string;
  category: LabCategory;
  status: LabStatus;
  summary: string;
  hypothesis: string;
  stack: string[];
  graduationTarget: string;
  repoUrl: string | null;
}

export const labExperiments: LabExperiment[] = [
  {
    id: 'claim-diff-checker',
    title: 'Claim Freshness Inspector',
    category: 'AI Agent',
    status: 'Prototype',
    summary:
      'Decomposes short AI paragraphs into bulleted testable assertions and flags which statements depend on time-sensitive facts.',
    hypothesis:
      'Highlighting temporal assumptions inline helps reviewers spot stale AI claims faster than reading uninterrupted prose.',
    stack: ['TypeScript', 'Python', 'FastAPI'],
    graduationTarget: 'Feeds research patterns into FACTORA AI & NeuralOps',
    repoUrl: null
  },
  {
    id: 'utc-bar-validator',
    title: 'Timestamp & Gap Sanity Checker',
    category: 'Fintech Tool',
    status: 'Concept',
    summary:
      'Lightweight CLI concept that inspects OHLCV CSV exports for duplicate timestamps, missing trading intervals, and timezone drift.',
    hypothesis:
      'Catching dirty candle alignment in seconds prevents hours of chasing phantom backtest results.',
    stack: ['Python', 'Polars', 'DuckDB'],
    graduationTarget: 'Candidate ingestion utility for QuantPulse',
    repoUrl: null
  },
  {
    id: 'ast-import-sketch',
    title: '2-Hop Module Import Explorer',
    category: 'Developer Utility',
    status: 'Experiment',
    summary:
      'Explores rendering only immediate upstream and downstream module edges around a selected source file to prevent visual graph overload.',
    hypothesis:
      'Scoping dependency views to 2 hops answers 90% of day-to-day change-impact questions cleanly.',
    stack: ['Tree-sitter', 'NetworkX', 'React'],
    graduationTarget: 'Informs graph UX inside CodeAtlas',
    repoUrl: null
  },
  {
    id: 'parquet-schema-guard',
    title: 'Parquet Contract Diff Preview',
    category: 'API Experiment',
    status: 'Concept',
    summary:
      'Compares column names, nullability, and dtype changes between consecutive dataset drops before downstream transforms execute.',
    hypothesis:
      'Explicit additive vs. breaking classification makes pipeline alerts actionable instead of noisy.',
    stack: ['Python', 'DuckDB', 'MinIO'],
    graduationTarget: 'Planned quality gate module for DataMesh',
    repoUrl: null
  },
  {
    id: 'market-structure-sketch',
    title: 'Minimal Monochrome Market Canvas',
    category: 'Data Visualization',
    status: 'Graduating',
    summary:
      'Procedural HTML5 Canvas rendering study visualizing synthetic swing structure, liquidity zones, and risk bands without cluttered indicators.',
    hypothesis:
      'Restrained visual hierarchy improves pattern inspection clarity across long study sessions.',
    stack: ['TypeScript', 'HTML5 Canvas'],
    graduationTarget: 'Already active inside the Markets section of this portfolio',
    repoUrl: null
  }
];
