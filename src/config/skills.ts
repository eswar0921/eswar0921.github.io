export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  summary: string;
  skills: string[];
  connectedTo: string[];
}

export type TechDomain =
  | 'Programming Languages'
  | 'Frontend'
  | 'Backend'
  | 'AI and ML'
  | 'Databases'
  | 'Infrastructure'
  | 'Development Tools';

export interface TechnologyNode {
  id: string;
  name: string;
  domain: TechDomain;
  usage: string;
  related: string[];
  x: number;
  y: number;
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    index: '01',
    title: 'Programming',
    summary:
      'Core languages for systems design, typed web interfaces, data pipelines, and relational querying.',
    skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL'],
    connectedTo: ['frontend', 'backend', 'ai-data']
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend',
    summary:
      'Structured component architecture, semantic markup, responsive styling, and deliberate motion.',
    skills: ['React', 'HTML', 'CSS', 'Tailwind CSS'],
    connectedTo: ['programming', 'backend', 'tools']
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend',
    summary:
      'Predictable service APIs, persistent relational storage, caching layers, and real-time transports.',
    skills: ['FastAPI', 'REST APIs', 'PostgreSQL', 'Redis'],
    connectedTo: ['programming', 'frontend', 'ai-data', 'tools']
  },
  {
    id: 'ai-data',
    index: '04',
    title: 'AI and Data',
    summary:
      'Model integration, repeatable evaluation workflows, structured ingestion, and data transformation.',
    skills: [
      'Machine Learning',
      'AI Integration',
      'Model Evaluation',
      'Data Processing',
      'Data Engineering'
    ],
    connectedTo: ['programming', 'backend', 'tools']
  },
  {
    id: 'tools',
    index: '05',
    title: 'Engineering Tools',
    summary:
      'Version control, reproducible containers, command-line workflows, and everyday developer tooling.',
    skills: ['Git', 'GitHub', 'Docker', 'Linux', 'Development Tools'],
    connectedTo: ['frontend', 'backend', 'ai-data']
  }
];

export const technologyNodes: TechnologyNode[] = [
  {
    id: 'Python',
    name: 'Python',
    domain: 'Programming Languages',
    usage: 'Primary language for backend APIs, data processing pipelines, evaluation harnesses, and applied ML workflows.',
    related: ['FastAPI', 'Machine Learning', 'Polars', 'DuckDB', 'Tree-sitter'],
    x: 115,
    y: 78
  },
  {
    id: 'TypeScript',
    name: 'TypeScript',
    domain: 'Programming Languages',
    usage: 'Provides strict static contracts across interactive frontends, architecture diagrams, and real-time client state.',
    related: ['React', 'Tailwind CSS', 'Yjs', 'WebSockets'],
    x: 115,
    y: 185
  },
  {
    id: 'SQL',
    name: 'SQL',
    domain: 'Programming Languages',
    usage: 'Used for relational schema modeling, analytical queries, time-series aggregations, and data validation rules.',
    related: ['PostgreSQL', 'TimescaleDB', 'DuckDB'],
    x: 115,
    y: 292
  },
  {
    id: 'React',
    name: 'React',
    domain: 'Frontend',
    usage: 'Builds modular, accessible user interfaces for analytics clients, trace explorers, and collaborative workspaces.',
    related: ['TypeScript', 'Tailwind CSS', 'Plotly', 'Yjs', 'FastAPI'],
    x: 295,
    y: 135
  },
  {
    id: 'Tailwind CSS',
    name: 'Tailwind CSS',
    domain: 'Frontend',
    usage: 'Enables restrained design tokens, responsive layout grids, and consistent typographic spacing without CSS bloat.',
    related: ['React', 'TypeScript'],
    x: 295,
    y: 240
  },
  {
    id: 'FastAPI',
    name: 'FastAPI',
    domain: 'Backend',
    usage: 'Delivers typed REST APIs, asynchronous evaluation queues, ingestion endpoints, and WebSocket relays.',
    related: ['Python', 'PostgreSQL', 'Redis', 'WebSockets', 'OpenTelemetry'],
    x: 475,
    y: 105
  },
  {
    id: 'WebSockets',
    name: 'WebSockets',
    domain: 'Backend',
    usage: 'Carries bidirectional binary CRDT deltas and ephemeral collaborator presence with low round-trip overhead.',
    related: ['FastAPI', 'Redis', 'Yjs', 'TypeScript'],
    x: 475,
    y: 215
  },
  {
    id: 'Machine Learning',
    name: 'Machine Learning',
    domain: 'AI and ML',
    usage: 'Supports structured evaluation loops, retrieval-augmented code understanding, and embedding similarity clustering.',
    related: ['Python', 'pgvector', 'OpenTelemetry', 'NetworkX'],
    x: 655,
    y: 78
  },
  {
    id: 'OpenTelemetry',
    name: 'OpenTelemetry',
    domain: 'AI and ML',
    usage: 'Standardizes model execution traces, latencies, and multi-step spans without vendor lock-in.',
    related: ['FastAPI', 'Machine Learning', 'PostgreSQL'],
    x: 655,
    y: 170
  },
  {
    id: 'PostgreSQL',
    name: 'PostgreSQL',
    domain: 'Databases',
    usage: 'Core durable relational store for metadata, run registries, lineage graphs, and compacted workspace snapshots.',
    related: ['SQL', 'TimescaleDB', 'pgvector', 'FastAPI'],
    x: 475,
    y: 325
  },
  {
    id: 'TimescaleDB',
    name: 'TimescaleDB',
    domain: 'Databases',
    usage: 'Extends PostgreSQL with partitioned hypertables for high-frequency historical market series and replay.',
    related: ['PostgreSQL', 'SQL', 'Redis'],
    x: 295,
    y: 345
  },
  {
    id: 'pgvector',
    name: 'pgvector',
    domain: 'Databases',
    usage: 'Adds transactional vector similarity search directly inside PostgreSQL for code chunks and AI trace clustering.',
    related: ['PostgreSQL', 'Machine Learning', 'Tree-sitter'],
    x: 655,
    y: 270
  },
  {
    id: 'Redis',
    name: 'Redis',
    domain: 'Infrastructure',
    usage: 'Powers hot rolling windows, asynchronous task queues, and multi-worker WebSocket pub/sub fan-out.',
    related: ['FastAPI', 'WebSockets', 'TimescaleDB', 'Docker'],
    x: 825,
    y: 135
  },
  {
    id: 'Docker',
    name: 'Docker',
    domain: 'Infrastructure',
    usage: 'Packages reproducible local environments linking API services, PostgreSQL extensions, Redis, and MinIO.',
    related: ['Redis', 'PostgreSQL', 'Git', 'MinIO'],
    x: 825,
    y: 245
  },
  {
    id: 'Git',
    name: 'Git',
    domain: 'Development Tools',
    usage: 'Manages version history, clean commit diffs, branch workflows, and incremental repository change indexing.',
    related: ['Docker', 'Tree-sitter', 'TypeScript', 'Python'],
    x: 825,
    y: 345
  }
];
