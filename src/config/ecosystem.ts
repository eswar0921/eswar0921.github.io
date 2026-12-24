export type RecordVisibility = 'public' | 'private';
export type PublicationState = 'draft' | 'published';

export interface ArchiveEntry {
  id: string;
  title: string;
  kind: 'Idea' | 'Note' | 'Diagram' | 'Discovery' | 'Project Ref' | 'Resource';
  category: string;
  tags: string[];
  summary: string;
  body: string;
  referenceUrl: string | null;
  visibility: RecordVisibility;
  state: PublicationState;
  updatedAt: string;
}

export interface OpportunityEntry {
  id: string;
  title: string;
  scope: 'global' | 'radar';
  category:
    | 'Hackathon'
    | 'Conference'
    | 'Community'
    | 'Startup Event'
    | 'Research'
    | 'International'
    | 'Job Opportunity'
    | 'Collaboration';
  organizer: string;
  location: string;
  deadlineLabel: string;
  status:
    | 'Watching'
    | 'Preparing'
    | 'Applied'
    | 'Idea Submitted'
    | 'Participated'
    | 'In Progress'
    | 'Completed';
  notes: string;
  link: string | null;
  visibility: RecordVisibility;
  state: PublicationState;
}

export interface EngineeringDecisionRecord {
  id: string;
  code: string;
  title: string;
  projectSlug: string;
  projectName: string;
  status: 'Accepted' | 'Proposed' | 'Studying';
  decision: string;
  context: string;
  tradeoffs: string;
  performanceNote: string;
  lessonLearned: string;
  flowSteps: string[];
  visibility: RecordVisibility;
  state: PublicationState;
}

export interface LearningResource {
  id: string;
  title: string;
  authorOrSource: string;
  kind: 'Book' | 'Course' | 'Research Paper' | 'Documentation';
  topic: string;
  status: 'Queued' | 'Reading' | 'Studying' | 'Completed';
  takeaways: string;
  notes: string;
  url: string | null;
  visibility: RecordVisibility;
  state: PublicationState;
}

export interface PipelineIdea {
  id: string;
  title: string;
  domain: string;
  stage: 'Idea' | 'Evaluating' | 'Validating' | 'Prototype' | 'Graduated';
  priority: 'Low' | 'Medium' | 'High';
  feasibility: 'Low' | 'Medium' | 'High';
  customerProblem: string;
  competitors: string;
  nextStep: string;
  visibility: RecordVisibility;
  state: PublicationState;
}

export interface TalkEntry {
  id: string;
  title: string;
  kind: 'Project Demo' | 'Technical Talk' | 'Slides' | 'Educational Video' | 'Walkthrough';
  eventOrContext: string;
  dateLabel: string;
  status: 'Planned' | 'Drafting' | 'Recorded' | 'Editable Slot';
  summary: string;
  slidesUrl: string | null;
  videoUrl: string | null;
  visibility: RecordVisibility;
  state: PublicationState;
}

export interface BuildUpdateEntry {
  id: string;
  dateLabel: string;
  kind: 'Development Update' | 'Learning' | 'Experiment' | 'Challenge' | 'Progress' | 'Lesson Learned';
  title: string;
  summary: string;
  relatedPath: string | null;
  visibility: RecordVisibility;
  state: PublicationState;
}

export interface VisionPillar {
  index: string;
  horizon: string;
  title: string;
  summary: string;
  focusAreas: string[];
}

// 1. Personal Digital Archive — verified notes & architectural references (zero fabricated items)
export const archiveSeed: ArchiveEntry[] = [
  {
    id: 'arc-utc-replay',
    title: 'UTC Monotonic Event Sequencing Checklist',
    kind: 'Note',
    category: 'Quantitative Systems',
    tags: ['TimescaleDB', 'Backtesting', 'Data Integrity'],
    summary: 'Core ingestion checks used to prevent look-ahead leakage in historical replay engines.',
    body: 'Always normalize raw feed timestamps to UTC nanoseconds, enforce strictly monotonic cursor replay, and hash dataset slices alongside strategy run manifests.',
    referenceUrl: '/projects/quantpulse',
    visibility: 'public',
    state: 'published',
    updatedAt: 'Active Note'
  },
  {
    id: 'arc-ast-egograph',
    title: '2-Hop Ego Subgraph Traversal Pattern',
    kind: 'Diagram',
    category: 'Code Intelligence',
    tags: ['Tree-sitter', 'NetworkX', 'Graph UX'],
    summary: 'Scoping dependency visualizations to 2 hops keeps blast-radius analysis readable on large repos.',
    body: 'Rather than rendering dense full-repository hairballs, center the view on the active symbol and reveal immediate upstream imports plus downstream callers on demand.',
    referenceUrl: '/projects/codeatlas',
    visibility: 'public',
    state: 'published',
    updatedAt: 'Active Note'
  },
  {
    id: 'arc-otel-async',
    title: 'Non-Blocking LLM Trace Span Batching',
    kind: 'Discovery',
    category: 'AI Engineering',
    tags: ['OpenTelemetry', 'FastAPI', 'Observability'],
    summary: 'Flushing inference spans off the critical request path prevents observability latency tax.',
    body: 'Redact secrets before queuing spans, pair deterministic JSON schema assertions with qualitative rubrics, and link every trace to its exact prompt revision ID.',
    referenceUrl: '/projects/neuralops',
    visibility: 'public',
    state: 'published',
    updatedAt: 'Active Note'
  },
  {
    id: 'arc-parquet-atomic',
    title: 'Staging-to-Curated Atomic Parquet Promotion',
    kind: 'Project Ref',
    category: 'Data Engineering',
    tags: ['DuckDB', 'Polars', 'MinIO'],
    summary: 'Writing intermediate transforms to run-scoped staging prefixes keeps retries safe.',
    body: 'Promote artifacts to the curated prefix only after declarative schema contracts and null-threshold checks pass cleanly.',
    referenceUrl: '/projects/datamesh',
    visibility: 'public',
    state: 'published',
    updatedAt: 'Active Note'
  },
  {
    id: 'arc-webgl-fallback',
    title: 'Honest Software-WebGL Detection Pattern',
    kind: 'Resource',
    category: 'Frontend Craft',
    tags: ['Three.js', 'WebGL', 'Accessibility'],
    summary: 'Scaling pixel ratio and frame pacing from the active WebGL renderer string instead of user-agent sniffing.',
    body: 'Respect prefers-reduced-motion with a single calm frame, and fall back gracefully to a static architectural render on context loss.',
    referenceUrl: '/journal/portfolio-rendering-and-fallback-architecture',
    visibility: 'public',
    state: 'published',
    updatedAt: 'Active Note'
  },
  {
    id: 'arc-private-template',
    title: 'Personal Thesis Scratchpad (Private Template)',
    kind: 'Idea',
    category: 'Private Notes',
    tags: ['Private', 'Local Only'],
    summary: 'Example private archive record hidden from public filters until toggled in your local workspace.',
    body: 'Because cloud database setup was declined, private records live strictly inside your current browser localStorage and should be backed up via JSON export in /admin.',
    referenceUrl: null,
    visibility: 'private',
    state: 'draft',
    updatedAt: 'Local Template'
  }
];

// 2 & 11. Global Opportunities + Private Opportunity Radar (zero fabricated awards/acceptances)
export const opportunitiesSeed: OpportunityEntry[] = [
  {
    id: 'opp-cyberforge',
    title: 'CyberForge Hackathon — KILLCHAIN AI',
    scope: 'global',
    category: 'Hackathon',
    organizer: 'Mitigata',
    location: 'Hackathon Participation',
    deadlineLabel: 'Completed Participation',
    status: 'Participated',
    notes: 'Explored cyber attack path reconstruction, event correlation, and MITRE ATT&CK progression mapping.',
    link: '/hackathons/killchain-ai',
    visibility: 'public',
    state: 'published'
  },
  {
    id: 'opp-global-ai',
    title: 'Global AI Hackathon — FACTORA AI',
    scope: 'global',
    category: 'International',
    organizer: 'Geek Room (Team gobal hack)',
    location: 'Global / Online',
    deadlineLabel: 'Active Tracking',
    status: 'In Progress',
    notes: 'Building an AI answer verification gateway focusing on claim extraction and freshness scoring.',
    link: '/hackathons/factora-ai',
    visibility: 'public',
    state: 'published'
  },
  {
    id: 'opp-gavs-t4b',
    title: 'GAVS Tech4Bharat — DISHA AI (Problem 8.2)',
    scope: 'global',
    category: 'Hackathon',
    organizer: 'GAVS / Tech4Bharat (with Pragathi)',
    location: 'India',
    deadlineLabel: 'Submitted',
    status: 'Idea Submitted',
    notes: 'Agentic career navigation assistant concept for Rural Youth Jobs.',
    link: '/hackathons/disha-ai',
    visibility: 'public',
    state: 'published'
  },
  {
    id: 'opp-deployfest',
    title: 'DeployFest — Google Cloud + GenAI',
    scope: 'global',
    category: 'Startup Event',
    organizer: 'Google Cloud + GenAI Track',
    location: 'Preparation Stage',
    deadlineLabel: 'Upcoming Window',
    status: 'Preparing',
    notes: 'Focused on reproducible cloud container deployment and generative AI prototyping hygiene.',
    link: '/hackathons/deployfest',
    visibility: 'public',
    state: 'published'
  },
  {
    id: 'radar-swe-roles',
    title: 'Software Engineering & AI Systems Roles (Private Tracker)',
    scope: 'radar',
    category: 'Job Opportunity',
    organizer: 'Target Engineering Teams',
    location: 'Remote / India',
    deadlineLabel: 'Ongoing',
    status: 'Watching',
    notes: 'Editable private tracker for applications, referrals, and interview prep dates stored strictly in localStorage.',
    link: '/recruiter',
    visibility: 'private',
    state: 'draft'
  },
  {
    id: 'radar-research-collab',
    title: 'Applied AI & Security Research Collaborations (Private Tracker)',
    scope: 'radar',
    category: 'Research',
    organizer: 'Independent & Open Communities',
    location: 'Global / Remote',
    deadlineLabel: 'TBD',
    status: 'Watching',
    notes: 'Track potential co-authors, open-source maintainers, and hackathon collaborators.',
    link: null,
    visibility: 'private',
    state: 'draft'
  }
];

// 4. Engineering Decision Records (derived from actual flagship architecture studies)
export const adrSeed: EngineeringDecisionRecord[] = [
  {
    id: 'adr-001',
    code: 'ADR-001',
    title: 'TimescaleDB on PostgreSQL for Market Time-Series & Metadata',
    projectSlug: 'quantpulse',
    projectName: 'QuantPulse',
    status: 'Accepted',
    decision: 'Store canonical tick/bar series in TimescaleDB hypertables alongside relational strategy manifests inside one PostgreSQL instance.',
    context: 'Maintaining separate time-series and metadata databases complicates deterministic run replay for an independent research setup.',
    tradeoffs: 'Requires deliberate chunk-interval tuning as depth grows, while simplifying transactional integrity and range queries.',
    performanceNote: 'Server-side continuous aggregates downsample multi-day tick arrays before sending payloads to Plotly.',
    lessonLearned: 'Co-locating run manifests and data slice hashes keeps comparisons auditable across strategy iterations.',
    flowSteps: ['Normalized Feed', 'TimescaleDB Hypertable', 'Redis Rolling Window', 'Event Replay', 'Plotly Client'],
    visibility: 'public',
    state: 'published'
  },
  {
    id: 'adr-002',
    code: 'ADR-002',
    title: 'Event-Driven Replay Over Pure Vectorized Backtesting',
    projectSlug: 'quantpulse',
    projectName: 'QuantPulse',
    status: 'Accepted',
    decision: 'Use a strict UTC cursor-based event loop for strategy execution rather than pure vectorized matrix approximations.',
    context: 'Vectorized shortcuts easily hide look-ahead leakage and unrealistic fill assumptions.',
    tradeoffs: 'Lower raw sweep throughput compared to vectorized loops, offset by realistic fee, slippage, and exposure modeling.',
    performanceNote: 'Execute long parameter sweeps asynchronously via detached worker jobs.',
    lessonLearned: 'Honest execution simulation matters more than raw iteration speed during strategy research.',
    flowSteps: ['UTC Cursor', 'Order-Book Snapshot', 'Fee/Slippage Model', 'Risk Limits', 'Run Manifest'],
    visibility: 'public',
    state: 'published'
  },
  {
    id: 'adr-003',
    code: 'ADR-003',
    title: 'OpenTelemetry-Aligned Span Schema + pgvector Clustering',
    projectSlug: 'neuralops',
    projectName: 'NeuralOps',
    status: 'Accepted',
    decision: 'Emit non-blocking OpenTelemetry spans for inference traces and store failure embeddings with pgvector inside PostgreSQL.',
    context: 'Proprietary tracing formats lock tooling in and split operational data across extra vector clusters.',
    tradeoffs: 'Slightly more verbose span payloads; dedicated vector engines outperform pgvector only at extreme billion-scale workloads.',
    performanceNote: 'Flush spans asynchronously off the critical user request thread with explicit secret redaction.',
    lessonLearned: 'Deterministic schema assertions should run before rubric-based model evaluations.',
    flowSteps: ['Model Call', 'Redacted OTel Span', 'FastAPI Collector', 'Postgres + pgvector', 'Diff Studio'],
    visibility: 'public',
    state: 'published'
  },
  {
    id: 'adr-004',
    code: 'ADR-004',
    title: 'Tree-sitter AST Graphs Paired With Semantic Retrieval',
    projectSlug: 'codeatlas',
    projectName: 'CodeAtlas',
    status: 'Studying',
    decision: 'Parse repositories incrementally with Tree-sitter into directed NetworkX dependency graphs and combine with AST-chunked pgvector retrieval.',
    context: 'Regex search breaks across syntax styles, and vector similarity alone misses transitive callers and imports.',
    tradeoffs: 'Needs per-language grammar queries and coordinated graph/vector updates during incremental Git diffs.',
    performanceNote: 'Default browser inspection to focused 2-hop neighborhoods to stay legible and snappy.',
    lessonLearned: 'Chunking along AST node boundaries keeps function semantics intact inside retrieval context.',
    flowSteps: ['Git Diff', 'Tree-sitter AST', 'NetworkX Graph', 'pgvector Index', '2-Hop Explorer'],
    visibility: 'public',
    state: 'published'
  },
  {
    id: 'adr-005',
    code: 'ADR-005',
    title: 'DuckDB + Polars on MinIO Parquet Over Heavy Distributed Clusters',
    projectSlug: 'datamesh',
    projectName: 'DataMesh',
    status: 'Accepted',
    decision: 'Standardize transformation stages on single-node columnar engines reading and writing immutable Parquet artifacts in MinIO.',
    context: 'Early-stage analytical workloads often suffer from unnecessary Spark/cluster operational complexity.',
    tradeoffs: 'Multi-terabyte shuffles still favor distributed engines; object serialization adds stage boundaries.',
    performanceNote: 'Columnar pushdown and zero-copy Parquet inspection accelerate local debugging and retries.',
    lessonLearned: 'Atomic staging-to-curated promotion prevents broken partial runs from corrupting downstream consumers.',
    flowSteps: ['Raw Source', 'MinIO Staging', 'Polars / DuckDB', 'Quality Gate', 'Lineage Store'],
    visibility: 'public',
    state: 'published'
  },
  {
    id: 'adr-006',
    code: 'ADR-006',
    title: 'Yjs CRDTs & Separate Ephemeral Presence Channel',
    projectSlug: 'syncspace',
    projectName: 'SyncSpace',
    status: 'Accepted',
    decision: 'Adopt local-first Yjs CRDT synchronization while isolating cursor awareness on a dedicated ephemeral Redis Pub/Sub path.',
    context: 'Centralized request-response editors drop edits offline, and persisting cursor chatter bloats document history.',
    tradeoffs: 'Binary CRDT state grows over long histories unless periodic watermark compaction is scheduled.',
    performanceNote: 'Local keystrokes apply instantaneously with zero network round-trip wait.',
    lessonLearned: 'Separating durable state deltas from ephemeral presence simplifies both scaling and recovery.',
    flowSteps: ['Local Yjs Doc', 'WS Relay', 'Redis Pub/Sub', 'Watermark Snapshot', 'Peer Convergence'],
    visibility: 'public',
    state: 'published'
  }
];

// 5. Personal Learning Library (foundational real references, editable statuses — zero fake certificates)
export const librarySeed: LearningResource[] = [
  {
    id: 'lib-ddia',
    title: 'Designing Data-Intensive Applications',
    authorOrSource: 'Martin Kleppmann',
    kind: 'Book',
    topic: 'Distributed Systems & Storage',
    status: 'Studying',
    takeaways: 'Core reference on replication, partitioning, consistency tradeoffs, and reliable event pipelines.',
    notes: 'Connects directly to DataMesh lineage, SyncSpace CRDT convergence, and TimescaleDB partitioning.',
    url: 'https://dataintensive.net/',
    visibility: 'public',
    state: 'published'
  },
  {
    id: 'lib-mitre',
    title: 'MITRE ATT&CK Knowledge Base',
    authorOrSource: 'MITRE Corporation',
    kind: 'Documentation',
    topic: 'Cybersecurity',
    status: 'Studying',
    takeaways: 'Canonical taxonomy mapping adversary tactics and techniques across intrusion lifecycles.',
    notes: 'Core reference behind KILLCHAIN AI attack-path correlation concepts.',
    url: 'https://attack.mitre.org/',
    visibility: 'public',
    state: 'published'
  },
  {
    id: 'lib-yjs',
    title: 'Yjs CRDT Architecture & Docs',
    authorOrSource: 'Yjs Documentation',
    kind: 'Documentation',
    topic: 'Local-First Software',
    status: 'Studying',
    takeaways: 'Practical state-vector merging, binary update encoding, and offline persistence patterns.',
    notes: 'Primary design reference for SyncSpace.',
    url: 'https://docs.yjs.dev/',
    visibility: 'public',
    state: 'published'
  },
  {
    id: 'lib-duckdb',
    title: 'DuckDB Analytical Engine Guide',
    authorOrSource: 'DuckDB Foundation',
    kind: 'Documentation',
    topic: 'Data Engineering',
    status: 'Studying',
    takeaways: 'In-process vectorized SQL over Parquet files with minimal operational overhead.',
    notes: 'Applied directly inside DataMesh blueprint notes.',
    url: 'https://duckdb.org/docs/',
    visibility: 'public',
    state: 'published'
  },
  {
    id: 'lib-crdt-paper',
    title: 'Conflict-Free Replicated Data Types (Shapiro et al.)',
    authorOrSource: 'Foundational Research Paper',
    kind: 'Research Paper',
    topic: 'Distributed Systems',
    status: 'Queued',
    takeaways: 'Mathematical foundations guaranteeing eventual convergence without central coordination.',
    notes: 'Scheduled deep read alongside SyncSpace implementation.',
    url: null,
    visibility: 'public',
    state: 'published'
  },
  {
    id: 'lib-gcp-genai',
    title: 'Google Cloud & Generative AI Deployment Fundamentals',
    authorOrSource: 'Cloud & GenAI Prep Track',
    kind: 'Course',
    topic: 'Cloud Engineering',
    status: 'Reading',
    takeaways: 'Containerized API hygiene, environment boundaries, and safe server-side AI integration.',
    notes: 'Aligned with DeployFest preparation.',
    url: null,
    visibility: 'public',
    state: 'published'
  }
];

// 6. Ideas & Opportunity Pipeline
export const pipelineSeed: PipelineIdea[] = [
  {
    id: 'pipe-claim-gw',
    title: 'Lightweight AI Claim Verification API',
    domain: 'AI Trust & Reliability',
    stage: 'Prototype',
    priority: 'High',
    feasibility: 'Medium',
    customerProblem: 'Teams embedding LLMs lack a fast way to flag stale or unsupported factual assertions before users act on them.',
    competitors: 'Enterprise guardrails and heavy RAG suites that obscure atomic claim citations.',
    nextStep: 'Validate atomic extraction latency on a small public benchmark set (tied to FACTORA AI).',
    visibility: 'public',
    state: 'published'
  },
  {
    id: 'pipe-ohlcv-lint',
    title: 'Market Data Hygiene CLI for Independent Quants',
    domain: 'Fintech & Data Tools',
    stage: 'Evaluating',
    priority: 'High',
    feasibility: 'High',
    customerProblem: 'Backtests fail silently on duplicate candles, timezone mismatches, and missing market session bars.',
    competitors: 'Ad-hoc Python scripts written from scratch per researcher.',
    nextStep: 'Build a minimal DuckDB/Polars checker validating UTC CSV/Parquet files (QuantPulse feed utility).',
    visibility: 'public',
    state: 'published'
  },
  {
    id: 'pipe-rural-skills',
    title: 'Offline-Friendly Career Guidance Companion',
    domain: 'Social Impact / EdTech',
    stage: 'Validating',
    priority: 'Medium',
    feasibility: 'Medium',
    customerProblem: 'First-generation and rural learners need realistic skill pathways aligned to regional hiring demand.',
    competitors: 'Generic job portals built for urban resumes.',
    nextStep: 'Refine user onboarding scope developed with Pragathi for DISHA AI (Tech4Bharat Problem 8.2).',
    visibility: 'public',
    state: 'published'
  },
  {
    id: 'pipe-private-thesis',
    title: 'Private Startup Note & Thesis Vault (Idea)',
    domain: 'Entrepreneurship',
    stage: 'Idea',
    priority: 'Low',
    feasibility: 'High',
    customerProblem: 'Tracking assumptions across company teardowns over years without noisy feeds.',
    competitors: 'General note apps lacking structured 14-point review cadences.',
    nextStep: 'Dogfood the interactive 14-point analyzer inside Startup Research first.',
    visibility: 'private',
    state: 'draft'
  }
];

// 7. Talks & Presentations (strictly honest — zero fabricated recorded talks or conferences)
export const talksSeed: TalkEntry[] = [
  {
    id: 'talk-slot-architecture',
    title: 'System Design Walkthroughs & Demos',
    kind: 'Project Demo',
    eventOrContext: 'Open Archive Slot',
    dateLabel: 'Editable',
    status: 'Editable Slot',
    summary: 'Reserved for recorded walkthroughs of QuantPulse, NeuralOps, CodeAtlas, DataMesh, and SyncSpace once demos are published. No fictional talks are claimed.',
    slidesUrl: null,
    videoUrl: null,
    visibility: 'public',
    state: 'published'
  },
  {
    id: 'talk-slot-hackathon',
    title: 'Hackathon Pitch Decks & Recordings',
    kind: 'Slides',
    eventOrContext: 'CyberForge / Global AI / Tech4Bharat',
    dateLabel: 'Pending Links',
    status: 'Planned',
    summary: 'Add verified slide deck URLs or demo recordings for KILLCHAIN AI, FACTORA AI, and DISHA AI via /admin or src/config/ecosystem.ts.',
    slidesUrl: null,
    videoUrl: null,
    visibility: 'public',
    state: 'published'
  }
];

// 13. Build in Public (honest updates tied strictly to verifiable builds in this portfolio)
export const buildUpdatesSeed: BuildUpdateEntry[] = [
  {
    id: 'upd-ecosystem',
    dateLabel: 'Latest Build',
    kind: 'Development Update',
    title: 'Unified Portfolio, Digital Archive, ADRs & Local Content Studio',
    summary: 'Added dedicated routes for searchable archive records, global opportunities, engineering decision records, learning library, ideas pipeline, talks archive, build-in-public log, real-count insights, and privacy controls.',
    relatedPath: '/insights',
    visibility: 'public',
    state: 'published'
  },
  {
    id: 'upd-ask-eswar',
    dateLabel: 'Recent Build',
    kind: 'Experiment',
    title: 'Server-Side ASK ESWAR Portfolio Guide & Grounded Source Linking',
    summary: 'Connected an Express API endpoint (/api/ask-eswar) with Zod validation, rate limiting, and explicit grounding rules so the guide cites portfolio routes honestly without fabricating credentials.',
    relatedPath: '/privacy',
    visibility: 'public',
    state: 'published'
  },
  {
    id: 'upd-markdown-safety',
    dateLabel: 'Recent Build',
    kind: 'Lesson Learned',
    title: 'Rendering Markdown Live Without Raw HTML Injection',
    summary: 'Replaced HTML string rendering with a small token-based parser mapping blocks and inline formatting straight to React JSX nodes inside /journal.',
    relatedPath: '/journal',
    visibility: 'public',
    state: 'published'
  },
  {
    id: 'upd-3d-perf',
    dateLabel: 'Foundation Build',
    kind: 'Challenge',
    title: 'Balancing Studio Three.js Reflections With Software WebGL',
    summary: 'Implemented renderer-string detection, exponential damping, and static architectural image fallback so the hero remains responsive across hardware tiers and reduced-motion preferences.',
    relatedPath: '/journal/portfolio-rendering-and-fallback-architecture',
    visibility: 'public',
    state: 'published'
  }
];

// 10. Future Vision 2030 (explicitly aspirational long-term direction)
export const futureVisionPillars: VisionPillar[] = [
  {
    index: '01',
    horizon: 'Engineering · 2025–2030',
    title: 'Deep Systems & Production Craft',
    summary:
      'Grow from designing thoughtful blueprints to operating resilient, observable, high-leverage software systems used by real engineering teams.',
    focusAreas: ['Distributed reliability', 'Data infrastructure', 'Developer tooling']
  },
  {
    index: '02',
    horizon: 'AI & Products · 2025–2030',
    title: 'Useful, Grounded Intelligent Products',
    summary:
      'Build AI software measured by real reliability, audit trails, and calm UX — solving narrow, high-trust workflows instead of chasing hype demos.',
    focusAreas: ['Evaluation systems', 'Verification layers', 'Workflow products']
  },
  {
    index: '03',
    horizon: 'Entrepreneurship · 2026–2030',
    title: 'Meaningful Business Creation',
    summary:
      'Transition independent lab experiments into sustainable, customer-funded software products with sound unit economics and durable trust.',
    focusAreas: ['Problem discovery', 'Product execution', 'Sustainable economics']
  },
  {
    index: '04',
    horizon: 'Markets & Capital · 2027–2030+',
    title: 'Financial Literacy & Future Investing',
    summary:
      'Combine disciplined market research (Forex, Indian equities, crypto) with future startup investing learning — strictly long-term ambition, never an active fund today.',
    focusAreas: ['Risk discipline', 'Business teardowns', 'Long-term allocation']
  }
];
