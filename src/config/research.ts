export type ResearchStatus =
  | 'Exploring'
  | 'Researching'
  | 'Experimenting'
  | 'Drafting'
  | 'Submitted'
  | 'Published';

export type ResearchDomain =
  | 'AI & ML'
  | 'Cybersecurity'
  | 'Quantitative Finance'
  | 'Algorithmic Trading'
  | 'Software Architecture'
  | 'Fintech & Startups'
  | 'Emerging Tech';

export interface ResearchItem {
  id: string;
  title: string;
  domain: ResearchDomain;
  status: ResearchStatus;
  summary: string;
  coreQuestion: string;
  notes: string;
  linkedProject?: string;
  paperUrl: string | null;
  pdfUrl: string | null;
  repoUrl: string | null;
}

// Editable research ledger — zero fabricated DOIs, IEEE acceptances, or publications.
export const researchItems: ResearchItem[] = [
  {
    id: 'hybrid-code-retrieval',
    title: 'Hybrid AST Graph + Vector Retrieval for Repository Understanding',
    domain: 'AI & ML',
    status: 'Experimenting',
    summary:
      'Studying how deterministic Tree-sitter dependency edges complement semantic embeddings when answering architectural questions across multi-file codebases.',
    coreQuestion:
      'Where do pure vector-chunk retrievers miss transitive callers, and how minimal can an ego-subgraph context window stay?',
    notes: 'Connected directly to the CodeAtlas architecture study. No benchmark accuracy claims published yet.',
    linkedProject: '/projects/codeatlas',
    paperUrl: null,
    pdfUrl: null,
    repoUrl: null
  },
  {
    id: 'attack-graph-correlation',
    title: 'Graph-Based Security Event Correlation & MITRE ATT&CK Progression',
    domain: 'Cybersecurity',
    status: 'Researching',
    summary:
      'Exploring how hybrid deterministic signatures and lightweight anomaly signals can link isolated host alerts into readable intrusion chains.',
    coreQuestion:
      'How can alert fatigue be reduced while preserving transparent analyst-verifiable reasoning paths?',
    notes: 'Informed by hackathon exploration on KILLCHAIN AI during CyberForge — Mitigata.',
    linkedProject: '/hackathons/killchain-ai',
    paperUrl: null,
    pdfUrl: null,
    repoUrl: null
  },
  {
    id: 'event-driven-backtesting',
    title: 'Eliminating Look-Ahead Bias in Event-Driven Market Microstructure Replay',
    domain: 'Quantitative Finance',
    status: 'Exploring',
    summary:
      'Documenting timestamp sequencing invariants, spread/slippage modeling assumptions, and deterministic run manifests for small-scale research pipelines.',
    coreQuestion:
      'Which structural safeguards keep independent strategy tests honest before real capital is ever considered?',
    notes: 'Tied to QuantPulse design work. Educational research only — no live profitability claims.',
    linkedProject: '/projects/quantpulse',
    paperUrl: null,
    pdfUrl: null,
    repoUrl: null
  },
  {
    id: 'llm-freshness-verification',
    title: 'Atomic Claim Decomposition & Temporal Freshness Checks for AI Answers',
    domain: 'AI & ML',
    status: 'Researching',
    summary:
      'Investigating how generated prose can be split into independently checkable factual statements and compared against current web evidence.',
    coreQuestion:
      'Can lightweight verification gateways flag stale assumptions cleanly without hiding uncertainty behind arbitrary confidence numbers?',
    notes: 'Explored collaboratively in FACTORA AI (Global AI Hackathon — Geek Room).',
    linkedProject: '/hackathons/factora-ai',
    paperUrl: null,
    pdfUrl: null,
    repoUrl: null
  },
  {
    id: 'single-node-columnar',
    title: 'Single-Node Columnar Orchestration vs. Distributed Cluster Defaults',
    domain: 'Software Architecture',
    status: 'Exploring',
    summary:
      'Analyzing when DuckDB, Polars, and Parquet on object storage outperform heavyweight distributed pipelines in operational clarity and cost.',
    coreQuestion:
      'What is the practical ceiling before an independent product team genuinely benefits from distributed shuffles?',
    notes: 'Documented alongside the DataMesh blueprint.',
    linkedProject: '/projects/datamesh',
    paperUrl: null,
    pdfUrl: null,
    repoUrl: null
  },
  {
    id: 'fintech-market-structure',
    title: 'Comparing Liquidity Regimes Across Forex, Indian Equities, and Crypto',
    domain: 'Fintech & Startups',
    status: 'Exploring',
    summary:
      'Qualitative study comparing trading hours, settlement structure, volatility catalysts, and macro sensitivity across three distinct asset environments.',
    coreQuestion:
      'How do session overlaps and institutional flow habits shape repeatable research routines?',
    notes: 'Personal learning notes only. Never financial or investment advice.',
    paperUrl: null,
    pdfUrl: null,
    repoUrl: null
  }
];

export const researchDomains: Array<'All' | ResearchDomain> = [
  'All',
  'AI & ML',
  'Cybersecurity',
  'Quantitative Finance',
  'Algorithmic Trading',
  'Software Architecture',
  'Fintech & Startups',
  'Emerging Tech'
];
