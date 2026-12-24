export interface KnowledgeNode {
  id: string;
  label: string;
  shortLabel: string;
  cluster: 'Engineering' | 'Intelligence' | 'Markets' | 'Ventures';
  x: number; // 0..1000 SVG coords
  y: number; // 0..440 SVG coords
  description: string;
  technologies: string[];
  projects: { label: string; href: string }[];
  articles: { label: string; href: string }[];
  connectedIds: string[];
}

export const knowledgeNodes: KnowledgeNode[] = [
  {
    id: 'swe',
    label: 'Software Engineering',
    shortLabel: 'Software Eng.',
    cluster: 'Engineering',
    x: 80,
    y: 220,
    description:
      'Foundational systems design, API contracts, TypeScript/Python engineering, reliability, and clean maintainable architecture.',
    technologies: ['TypeScript', 'Python', 'React', 'FastAPI', 'PostgreSQL', 'Docker'],
    projects: [
      { label: 'SyncSpace', href: '/projects/syncspace' },
      { label: 'DataMesh', href: '/projects/datamesh' }
    ],
    articles: [{ label: 'Portfolio 3D & Fallback Architecture', href: '/journal/portfolio-rendering-and-fallback-architecture' }],
    connectedIds: ['ai', 'data', 'cyber', 'entrepreneurship']
  },
  {
    id: 'ai',
    label: 'Artificial Intelligence',
    shortLabel: 'AI',
    cluster: 'Intelligence',
    x: 245,
    y: 120,
    description:
      'Applied LLM workflows, agentic systems, evaluation rubrics, grounded retrieval, and trustworthy answer verification.',
    technologies: ['OpenTelemetry', 'Structured Outputs', 'Retrieval Pipelines', 'Gemini API'],
    projects: [
      { label: 'NeuralOps', href: '/projects/neuralops' },
      { label: 'FACTORA AI', href: '/hackathons/factora-ai' },
      { label: 'DISHA AI', href: '/hackathons/disha-ai' }
    ],
    articles: [{ label: 'Claim Freshness Research', href: '/#research' }],
    connectedIds: ['swe', 'ml', 'data', 'cyber']
  },
  {
    id: 'ml',
    label: 'Machine Learning',
    shortLabel: 'ML',
    cluster: 'Intelligence',
    x: 410,
    y: 80,
    description:
      'Vector representations, anomaly detection concepts, evaluation design, and disciplined experimentation loops.',
    technologies: ['pgvector', 'scikit-learn', 'Embeddings', 'Evaluation Harnesses'],
    projects: [
      { label: 'NeuralOps', href: '/projects/neuralops' },
      { label: 'CodeAtlas', href: '/projects/codeatlas' }
    ],
    articles: [{ label: 'Hybrid AST + Vector Retrieval', href: '/#research' }],
    connectedIds: ['ai', 'data', 'quant']
  },
  {
    id: 'data',
    label: 'Data Engineering',
    shortLabel: 'Data Eng.',
    cluster: 'Engineering',
    x: 290,
    y: 250,
    description:
      'Structured pipelines, columnar transformation, time-series modeling, schema quality gates, and dataset lineage.',
    technologies: ['DuckDB', 'Polars', 'TimescaleDB', 'Parquet', 'MinIO', 'Redis'],
    projects: [
      { label: 'DataMesh', href: '/projects/datamesh' },
      { label: 'QuantPulse', href: '/projects/quantpulse' }
    ],
    articles: [{ label: 'Single-Node Columnar Orchestration', href: '/#research' }],
    connectedIds: ['swe', 'ai', 'ml', 'quant']
  },
  {
    id: 'cyber',
    label: 'Cybersecurity',
    shortLabel: 'Cybersecurity',
    cluster: 'Engineering',
    x: 250,
    y: 375,
    description:
      'Security event correlation, MITRE ATT&CK modeling, attack-path reconstruction, and secure-by-default engineering.',
    technologies: ['MITRE ATT&CK', 'Graph Modeling', 'Input Validation', 'Rate Limiting'],
    projects: [{ label: 'KILLCHAIN AI', href: '/hackathons/killchain-ai' }],
    articles: [{ label: 'Attack Graph Correlation', href: '/#research' }],
    connectedIds: ['swe', 'ai', 'crypto']
  },
  {
    id: 'quant',
    label: 'Quantitative Finance',
    shortLabel: 'Quant Finance',
    cluster: 'Markets',
    x: 525,
    y: 205,
    description:
      'Event-driven backtesting hygiene, timestamp integrity, risk attribution, slippage assumptions, and statistical thinking.',
    technologies: ['TimescaleDB', 'Python', 'Plotly', 'Event Replay'],
    projects: [{ label: 'QuantPulse', href: '/projects/quantpulse' }],
    articles: [{ label: 'Five Questions to Audit a Backtest', href: '/#market-journal' }],
    connectedIds: ['ml', 'data', 'forex', 'india', 'crypto']
  },
  {
    id: 'forex',
    label: 'Forex',
    shortLabel: 'Forex',
    cluster: 'Markets',
    x: 695,
    y: 95,
    description:
      'Macro sensitivity, liquidity sessions, and disciplined study of major currency pairs and gold (XAUUSD). Educational research only.',
    technologies: ['Session Analysis', 'Macro Calendars', 'Risk Journaling'],
    projects: [{ label: 'Markets Study Section', href: '/#markets' }],
    articles: [{ label: 'London–NY Overlap Structure in XAUUSD', href: '/#market-journal' }],
    connectedIds: ['quant', 'india', 'crypto']
  },
  {
    id: 'india',
    label: 'Indian Equities',
    shortLabel: 'Indian Equities',
    cluster: 'Markets',
    x: 720,
    y: 215,
    description:
      'Sector breadth, earnings cadence, macro policy context, and company fundamentals within Indian stock markets.',
    technologies: ['Sector Breadth', 'Earnings Study', 'Balance-Sheet Literacy'],
    projects: [{ label: 'Market Intelligence Journal', href: '/#market-journal' }],
    articles: [{ label: 'Separating Index Momentum from Breadth', href: '/#market-journal' }],
    connectedIds: ['quant', 'forex', 'investing']
  },
  {
    id: 'crypto',
    label: 'Cryptocurrency',
    shortLabel: 'Crypto',
    cluster: 'Markets',
    x: 685,
    y: 340,
    description:
      'Spot market structure, 24/7 volatility regime shifts, and risk discipline across digital asset cycles.',
    technologies: ['Spot Structure', 'Volatility Regimes', 'Exposure Discipline'],
    projects: [{ label: 'Markets Study Section', href: '/#markets' }],
    articles: [{ label: 'Respecting Leverage & Regime Shifts', href: '/#market-journal' }],
    connectedIds: ['quant', 'cyber', 'forex', 'entrepreneurship']
  },
  {
    id: 'entrepreneurship',
    label: 'Entrepreneurship',
    shortLabel: 'Entrepreneurship',
    cluster: 'Ventures',
    x: 515,
    y: 375,
    description:
      'Turning technical capability into useful, durable products — validating real user pain, scoping sharply, and building momentum.',
    technologies: ['Product Scoping', 'Rapid Prototyping', 'Distribution Thinking'],
    projects: [
      { label: 'Product Builder Lab', href: '/#lab' },
      { label: 'Ventures & Vision', href: '/#ventures' }
    ],
    articles: [{ label: 'Small-Team Velocity Notes', href: '/#startup-research' }],
    connectedIds: ['swe', 'crypto', 'startup-research']
  },
  {
    id: 'startup-research',
    label: 'Startup Research',
    shortLabel: 'Startup Research',
    cluster: 'Ventures',
    x: 845,
    y: 315,
    description:
      'Structured analysis of business models, moats, unit economics, founder-market fit, and industry inflection points.',
    technologies: ['14-Point Analyzer', 'Business Model Study', 'Industry Teardowns'],
    projects: [{ label: 'Interactive 14-Point Analyzer', href: '/#startup-research' }],
    articles: [{ label: 'Where Durable Value Settles in AI', href: '/#startup-research' }],
    connectedIds: ['entrepreneurship', 'investing']
  },
  {
    id: 'investing',
    label: 'Investment Learning',
    shortLabel: 'Investing',
    cluster: 'Ventures',
    x: 915,
    y: 195,
    description:
      'Long-term aspiration to pair operating/engineering empathy with disciplined capital allocation principles. Learning phase only.',
    technologies: ['Thesis Writing', 'Risk Framing', 'Long-Term Thinking'],
    projects: [{ label: 'Founder & Investor Thesis', href: '/#startup-research' }],
    articles: [{ label: 'Early-Stage Risk & Asymmetric Learning', href: '/#startup-research' }],
    connectedIds: ['india', 'startup-research']
  }
];
