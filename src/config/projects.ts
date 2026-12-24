export interface ArchitectureNode {
  id: string;
  label: string;
  layer: string;
  summary: string;
  technologies: string[];
  x: number;
  y: number;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface FeatureStages {
  completed: string[];
  inProgress: string[];
  planned: string[];
}

export type ProjectVerificationStatus =
  | 'Completed'
  | 'In Development'
  | 'Prototype'
  | 'Research'
  | 'Planned';

export interface ProjectCaseStudy {
  slug: string;
  number: string;
  name: string;
  category: string;
  status: 'Active Architecture' | 'In Development' | 'Prototype Study';
  verificationStatus: ProjectVerificationStatus;
  layout: 'feature' | 'split-left' | 'split-right' | 'editorial-wide';
  coverImage: string;
  coverAlt: string;
  shortDescription: string;
  summary: string;
  problem: string;
  solution: string;
  motivation: string;
  vision: string;
  systemDesign: string;
  testingApproach: string;
  lessonsLearned: string[];
  stack: string[];
  architectureSummary: string;
  architectureNodes: ArchitectureNode[];
  architectureEdges: ArchitectureEdge[];
  features: {
    title: string;
    detail: string;
  }[];
  featureStages: FeatureStages;
  engineeringDecisions: {
    decision: string;
    rationale: string;
    tradeoff: string;
  }[];
  challenges: {
    challenge: string;
    solution: string;
  }[];
  verifiedStatusNote: string;
  milestones: string[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
  accentNote: string;
}

export const projects: ProjectCaseStudy[] = [
  {
    slug: 'quantpulse',
    number: '01',
    name: 'QuantPulse',
    category: 'Quantitative Trading and Market Microstructure',
    status: 'In Development',
    verificationStatus: 'In Development',
    layout: 'feature',
    coverImage: '/src/assets/images/quantpulse_cover_1798145246026.jpg',
    coverAlt:
      'Machined black obsidian and brushed titanium vertical prisms representing market depth and order-book structure',
    shortDescription:
      'A research platform for market data analysis, order-flow research, strategy development, backtesting, and risk analytics.',
    summary:
      'QuantPulse organizes historical market feeds, order-book snapshots, and repeatable strategy simulations inside one disciplined research workspace.',
    problem:
      'Independent quantitative research often fragments across ad-hoc notebooks, inconsistent timestamp alignments, and unverified backtest assumptions that mask slippage and drawdown risk.',
    solution:
      'Separate canonical UTC market ingestion from event-driven replay and risk reporting, storing versioned run manifests alongside every simulation so assumptions stay auditable.',
    motivation:
      'Built to replace brittle spreadsheet and single-notebook experiments with an auditable system where every strategy simulation links back to immutable data slices and explicit execution costs.',
    vision:
      'Provide a reproducible pipeline from raw market tick ingestion to structured order-flow inspection, deterministic strategy replay, and transparent risk reporting.',
    systemDesign:
      'Data flows strictly one way from canonical feed normalization into TimescaleDB hypertables, keeping write paths isolated from analytical reads. Strategy runs execute as detached jobs parameterized by JSON run manifests so comparisons remain deterministic.',
    testingApproach:
      'Planned validation focuses on timestamp monotonicity checks, synthetic order-book fixtures to catch look-ahead leakage, and deterministic replay equality across repeated runs.',
    lessonsLearned: [
      'Enforcing UTC timestamp monotonicity at ingestion prevents the costliest category of silent backtest errors.',
      'Modeling realistic spreads and slippage upfront yields far more grounded research than optimizing raw win rates.',
      'Immutable run manifests turn exploratory experiments into reproducible engineering artifacts.'
    ],
    stack: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'PostgreSQL',
      'TimescaleDB',
      'Redis',
      'Plotly'
    ],
    architectureSummary:
      'Time-series market events enter a normalized ingestion layer backed by TimescaleDB hypertables, Redis accelerates recent-window reads, and a Python execution engine replays strategies with explicit fill assumptions.',
    architectureNodes: [
      {
        id: 'feed',
        label: 'Market Feeds',
        layer: 'Ingestion',
        summary:
          'Normalizes tick, bar, and order-book snapshot payloads into UTC-indexed canonical records with sequence validation.',
        technologies: ['Python', 'Schema Validation'],
        x: 100,
        y: 120
      },
      {
        id: 'tsdb',
        label: 'TimescaleDB',
        layer: 'Storage',
        summary:
          'Partitions high-frequency series into hypertables alongside PostgreSQL strategy metadata and run configurations.',
        technologies: ['PostgreSQL', 'TimescaleDB'],
        x: 310,
        y: 65
      },
      {
        id: 'cache',
        label: 'Redis Stream',
        layer: 'Buffer',
        summary:
          'Holds hot rolling windows and coordinates asynchronous backtest job status between API workers and clients.',
        technologies: ['Redis'],
        x: 310,
        y: 180
      },
      {
        id: 'engine',
        label: 'Backtest Engine',
        layer: 'Compute',
        summary:
          'Runs deterministic event replay with configurable transaction costs, latency offsets, and exposure caps.',
        technologies: ['Python', 'FastAPI'],
        x: 530,
        y: 120
      },
      {
        id: 'ui',
        label: 'Research Client',
        layer: 'Interface',
        summary:
          'Visualizes depth profiles, equity trajectories, and drawdown attribution using interactive time-aligned charts.',
        technologies: ['React', 'TypeScript', 'Plotly'],
        x: 740,
        y: 120
      }
    ],
    architectureEdges: [
      { from: 'feed', to: 'tsdb', label: 'Persist' },
      { from: 'feed', to: 'cache', label: 'Hot window' },
      { from: 'tsdb', to: 'engine', label: 'Replay' },
      { from: 'cache', to: 'engine', label: 'Signals' },
      { from: 'engine', to: 'ui', label: 'Analytics' }
    ],
    features: [
      {
        title: 'Order-flow & depth inspection',
        detail:
          'Structures bid/ask imbalance snapshots and trade volume windows for side-by-side microstructure exploration.'
      },
      {
        title: 'Configurable backtesting loop',
        detail:
          'Separates signal generation from execution modeling so fee structures and slippage assumptions can be tested independently.'
      },
      {
        title: 'Risk analytics breakdown',
        detail:
          'Tracks rolling volatility, exposure concentration, and maximum drawdown across parameter sweeps.'
      },
      {
        title: 'Reproducible run registry',
        detail:
          'Stores strategy parameters, dataset slices, and timestamps alongside every simulation result.'
      }
    ],
    featureStages: {
      completed: [
        'Canonical market event data model and UTC normalization spec.',
        'System boundary blueprint connecting TimescaleDB, Redis, FastAPI, and React.',
        'Risk reporting dimensions and reproducible run manifest schema.'
      ],
      inProgress: [
        'Event-driven replay loop with pluggable slippage and fee rules.',
        'Time-aligned depth and drawdown visualization components.'
      ],
      planned: [
        'Multi-asset parameter sweep runner with job queuing.',
        'Public synthetic sample dataset and containerized demo deployment.'
      ]
    },
    engineeringDecisions: [
      {
        decision: 'TimescaleDB on top of PostgreSQL',
        rationale:
          'Unifies time-series range queries with relational strategy metadata under one operational database.',
        tradeoff:
          'Requires deliberate chunk-interval tuning as historical depth grows.'
      },
      {
        decision: 'Event-driven replay over pure vectorized loops',
        rationale:
          'Prevents subtle look-ahead leaks when modeling order-book fills and position constraints.',
        tradeoff:
          'Lower raw iteration speed compared to fully vectorized approximations.'
      }
    ],
    challenges: [
      {
        challenge: 'Preventing look-ahead bias across asynchronous order-book snapshots.',
        solution:
          'Enforce strict UTC event sequencing and isolate future bars behind a cursor-based replay iterator.'
      },
      {
        challenge: 'Keeping interactive charts responsive over multi-day tick series.',
        solution:
          'Downsample read queries server-side using TimescaleDB continuous aggregates before sending arrays to Plotly.'
      },
      {
        challenge: 'Maintaining comparability across evolving strategy schemas.',
        solution:
          'Version run manifests alongside dataset slice hashes so historical runs stay interpretable.'
      }
    ],
    verifiedStatusNote:
      'Active development project. Repository and live deployment links remain open until publicly released; no live trading performance or profitability metrics are claimed.',
    milestones: [
      'Defined canonical market event schema and UTC timestamp normalization rules.',
      'Modeled separated ingestion, replay engine, and React analytics frontend boundaries.',
      'Documented risk reporting dimensions and reproducible run storage schema.'
    ],
    githubUrl: null,
    liveDemoUrl: null,
    accentNote: 'Warm brushed titanium'
  },
  {
    slug: 'neuralops',
    number: '02',
    name: 'NeuralOps',
    category: 'AI Evaluation and Observability',
    status: 'In Development',
    verificationStatus: 'In Development',
    layout: 'split-left',
    coverImage: '/src/assets/images/neuralops_cover_1798145242988.jpg',
    coverAlt:
      'Three suspended optical smoked-glass lenses aligned along a brushed steel rail symbolizing model evaluation and trace clarity',
    shortDescription:
      'A platform for evaluating AI models, managing prompts, measuring model quality, monitoring traces, and analyzing performance.',
    summary:
      'NeuralOps brings versioned prompt templates, structured evaluation datasets, and OpenTelemetry execution traces into one calm inspection surface.',
    problem:
      'Teams integrating language models often change prompts or model versions blindly, without a reliable regression harness or visibility into latency and failure patterns across real requests.',
    solution:
      'Pair OpenTelemetry span tracing with a versioned prompt registry, deterministic JSON schema assertions, and pgvector-assisted failure clustering inside one evaluation studio.',
    motivation:
      'Motivated by the gap between prototyping an AI prompt and operating one reliably over time — where small wording shifts can quietly degrade structured outputs or inflate latency.',
    vision:
      'Treat prompts, evaluation rubrics, and inference traces as first-class versioned engineering artifacts so AI quality can be inspected before and after deployment.',
    systemDesign:
      'Inference wrappers emit non-blocking OpenTelemetry spans to a FastAPI collector. Spans persist in PostgreSQL alongside prompt revision IDs, while pgvector indexes failure embeddings for clustered review and Redis handles asynchronous batch evals.',
    testingApproach:
      'Designed around golden prompt-response regression suites, deterministic JSON schema assertions, and redaction unit tests confirming sensitive keys never enter persisted traces.',
    lessonsLearned: [
      'Deterministic structural checks should run before qualitative LLM rubrics to keep regressions obvious and cheap to catch.',
      'Flushing spans asynchronously keeps observability from adding latency tax to live user flows.',
      'Redacting keys and secrets before storage is mandatory in any trace collector.'
    ],
    stack: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Redis',
      'OpenTelemetry',
      'pgvector'
    ],
    architectureSummary:
      'Application spans emit structured OpenTelemetry traces to a FastAPI collector; outputs are indexed with pgvector for similarity review, queued via Redis for asynchronous evaluation runs, and compared inside a React trace explorer.',
    architectureNodes: [
      {
        id: 'app',
        label: 'Model Calls',
        layer: 'Instrumentation',
        summary:
          'Captures prompt versions, token counts, latencies, and raw structured outputs as OpenTelemetry spans.',
        technologies: ['OpenTelemetry', 'Python'],
        x: 100,
        y: 120
      },
      {
        id: 'collector',
        label: 'Trace API',
        layer: 'Ingestion',
        summary:
          'Validates span schemas, redacts sensitive keys, and persists trace trees for deterministic playback.',
        technologies: ['FastAPI'],
        x: 300,
        y: 120
      },
      {
        id: 'vector',
        label: 'Postgres + pgvector',
        layer: 'Persistence',
        summary:
          'Stores prompt revisions, golden datasets, rubric scores, and semantic embeddings of edge-case responses.',
        technologies: ['PostgreSQL', 'pgvector'],
        x: 520,
        y: 65
      },
      {
        id: 'evalq',
        label: 'Eval Queue',
        layer: 'Orchestration',
        summary:
          'Dispatches batch model comparisons and rubric checks asynchronously without blocking application traffic.',
        technologies: ['Redis', 'Python'],
        x: 520,
        y: 180
      },
      {
        id: 'console',
        label: 'Review Studio',
        layer: 'Interface',
        summary:
          'Enables side-by-side prompt diffing, trace waterfall inspection, and regression triage.',
        technologies: ['React', 'TypeScript'],
        x: 740,
        y: 120
      }
    ],
    architectureEdges: [
      { from: 'app', to: 'collector', label: 'Spans' },
      { from: 'collector', to: 'vector', label: 'Store' },
      { from: 'collector', to: 'evalq', label: 'Enqueue' },
      { from: 'evalq', to: 'vector', label: 'Scores' },
      { from: 'vector', to: 'console', label: 'Compare' }
    ],
    features: [
      {
        title: 'Prompt version registry',
        detail:
          'Tracks template revisions and input schemas so changes can be compared against identical test sets.'
      },
      {
        title: 'Structured evaluation pipelines',
        detail:
          'Supports deterministic assertions alongside rubric-based checks across curated regression cases.'
      },
      {
        title: 'Trace waterfall inspection',
        detail:
          'Breaks multi-step retrieval and generation chains into inspectable spans with timing and context metadata.'
      },
      {
        title: 'Embedding-assisted clustering',
        detail:
          'Uses pgvector similarity queries to group recurring failure responses for faster manual review.'
      }
    ],
    featureStages: {
      completed: [
        'OpenTelemetry-aligned trace span ingestion schema.',
        'Prompt version diffing and dataset evaluation run models.',
        'pgvector storage layout for failure-case similarity clustering.'
      ],
      inProgress: [
        'Asynchronous Redis evaluation worker and retry policies.',
        'Trace waterfall and side-by-side diff inspection UI.'
      ],
      planned: [
        'Pluggable rubric evaluator presets and CSV/JSONL export.',
        'CI pull-request regression check integration.'
      ]
    },
    engineeringDecisions: [
      {
        decision: 'OpenTelemetry-aligned trace schema',
        rationale:
          'Avoids proprietary lock-in and interoperates naturally with existing observability exporters.',
        tradeoff:
          'Slightly more verbose span payloads for lightweight single-prompt experiments.'
      },
      {
        decision: 'pgvector inside PostgreSQL',
        rationale:
          'Keeps vector search transactional alongside prompt metadata and evaluation runs.',
        tradeoff:
          'Dedicated vector engines remain faster at extreme billion-scale workloads.'
      }
    ],
    challenges: [
      {
        challenge: 'Evaluating non-deterministic model outputs honestly.',
        solution:
          'Combine deterministic structural checks with repeatable human-reviewable rubric records rather than opaque single scores.'
      },
      {
        challenge: 'Avoiding latency overhead on user-facing inference paths.',
        solution:
          'Batch and flush OpenTelemetry spans asynchronously off the critical request thread.'
      },
      {
        challenge: 'Keeping trace comparisons readable across nested chains.',
        solution:
          'Collapse identical boilerplate metadata and surface changed prompts, outputs, and timings first.'
      }
    ],
    verifiedStatusNote:
      'In development. No benchmark scores, latency SLAs, or production adoption figures are claimed until measured and published.',
    milestones: [
      'Architected trace span ingestion model around OpenTelemetry conventions.',
      'Designed side-by-side prompt diffing and dataset evaluation run concepts.',
      'Defined pgvector indexing strategy for failure-case similarity clustering.'
    ],
    githubUrl: null,
    liveDemoUrl: null,
    accentNote: 'Optical silver refraction'
  },
  {
    slug: 'codeatlas',
    number: '03',
    name: 'CodeAtlas',
    category: 'AI Code Intelligence',
    status: 'In Development',
    verificationStatus: 'Research',
    layout: 'split-right',
    coverImage: '/src/assets/images/codeatlas_cover_1798145243228.jpg',
    coverAlt:
      'Matte black anodized aluminum lattice planes and fine silver tension filaments forming a spatial dependency graph',
    shortDescription:
      'A developer platform for repository understanding, dependency analysis, semantic search, codebase Q&A, and change-impact exploration.',
    summary:
      'CodeAtlas parses source repositories into navigable syntax trees and dependency graphs, combining exact structural relationships with semantic retrieval.',
    problem:
      'Reading an unfamiliar codebase takes days of jumping between files, while naive text search misses structural callers, downstream modules, and architectural boundaries.',
    solution:
      'Extract exact symbols and imports via Tree-sitter into a directed NetworkX dependency graph, then fuse focused 2-hop structural context with AST-chunked pgvector retrieval.',
    motivation:
      'Created to make navigating complex multi-module codebases calmer and safer — answering both "where is this implemented?" and "what breaks if I change it?".',
    vision:
      'Combine deterministic AST parsing and graph traversal with semantic code search so engineers can inspect impact paths before modifying critical symbols.',
    systemDesign:
      'A Git-aware indexer parses only changed files via Tree-sitter, updates directed module edges inside NetworkX, refreshes function-scoped embeddings in pgvector, and serves hybrid context to a React graph explorer.',
    testingApproach:
      'Planned tests use fixture repositories with known circular imports, aliased paths, and symbol renames to verify exact caller/callee edge extraction.',
    lessonsLearned: [
      'Structural graph traversal beats similarity search whenever exact completeness matters for refactoring safety.',
      'Chunking code along AST node boundaries preserves real function semantics far better than arbitrary token counts.',
      'Focused 2-hop neighborhoods keep dependency visualizations legible on real repositories.'
    ],
    stack: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'Tree-sitter',
      'NetworkX',
      'PostgreSQL',
      'pgvector'
    ],
    architectureSummary:
      'Repositories are parsed incrementally with Tree-sitter, transformed into directed module and symbol graphs in NetworkX, indexed semantically in pgvector, and surfaced through FastAPI to an interactive graph explorer.',
    architectureNodes: [
      {
        id: 'repo',
        label: 'Git Repository',
        layer: 'Source',
        summary:
          'Reads file trees and commit diffs to identify changed modules for incremental re-indexing.',
        technologies: ['Python', 'Git'],
        x: 100,
        y: 120
      },
      {
        id: 'ast',
        label: 'Tree-sitter Parser',
        layer: 'Extraction',
        summary:
          'Extracts deterministic AST symbols, imports, function signatures, and call sites across languages.',
        technologies: ['Tree-sitter'],
        x: 300,
        y: 120
      },
      {
        id: 'graph',
        label: 'NetworkX Graph',
        layer: 'Topology',
        summary:
          'Builds directed dependency and caller/callee graphs for blast-radius and cycle inspection.',
        technologies: ['NetworkX'],
        x: 520,
        y: 65
      },
      {
        id: 'semantic',
        label: 'Vector Index',
        layer: 'Retrieval',
        summary:
          'Pairs structural symbol summaries with pgvector embeddings for hybrid semantic and exact lookup.',
        technologies: ['PostgreSQL', 'pgvector'],
        x: 520,
        y: 180
      },
      {
        id: 'explorer',
        label: 'Atlas UI',
        layer: 'Interface',
        summary:
          'Combines interactive dependency paths, source context panels, and grounded codebase Q&A.',
        technologies: ['React', 'TypeScript', 'FastAPI'],
        x: 740,
        y: 120
      }
    ],
    architectureEdges: [
      { from: 'repo', to: 'ast', label: 'Parse' },
      { from: 'ast', to: 'graph', label: 'Edges' },
      { from: 'ast', to: 'semantic', label: 'Chunks' },
      { from: 'graph', to: 'explorer', label: 'Impact' },
      { from: 'semantic', to: 'explorer', label: 'Context' }
    ],
    features: [
      {
        title: 'AST-grounded symbol extraction',
        detail:
          'Uses Tree-sitter grammars rather than brittle regexes to resolve classes, functions, and imports.'
      },
      {
        title: 'Dependency & impact paths',
        detail:
          'Traces upstream dependencies and downstream consumers to highlight modules affected by an edit.'
      },
      {
        title: 'Hybrid semantic retrieval',
        detail:
          'Merges exact symbol matching with embedding similarity so architectural questions stay anchored to real files.'
      },
      {
        title: 'Grounded codebase Q&A design',
        detail:
          'Requires every generated explanation to cite exact repository paths and symbol definitions.'
      }
    ],
    featureStages: {
      completed: [
        'AST symbol extraction specification using Tree-sitter grammars.',
        'Directed dependency graph schema in NetworkX for import and caller edges.',
        'Hybrid graph + pgvector retrieval design for grounded Q&A.'
      ],
      inProgress: [
        'Incremental Git diff indexer avoiding full repository re-parses.',
        'Interactive neighborhood-scoped graph exploration UI.'
      ],
      planned: [
        'TypeScript and Python alias resolution fixtures.',
        'Pull-request change-impact summary export.'
      ]
    },
    engineeringDecisions: [
      {
        decision: 'Tree-sitter over regex parsing',
        rationale:
          'Delivers consistent structural accuracy across polyglot repositories and partial edits.',
        tradeoff:
          'Requires language-specific query definitions for each supported grammar.'
      },
      {
        decision: 'Hybrid graph + vector retrieval',
        rationale:
          'Vector similarity alone misses transitive imports; graph traversal restores deterministic completeness.',
        tradeoff:
          'Higher indexing coordination between graph updates and embedding refreshes.'
      }
    ],
    challenges: [
      {
        challenge: 'Resolving cross-file dynamic imports and path aliases.',
        solution:
          'Parse tsconfig/pyproject path mappings before emitting directed graph edges.'
      },
      {
        challenge: 'Keeping large dependency graphs legible in the browser.',
        solution:
          'Default to focused 2-hop ego subgraphs around the selected symbol with progressive expansion.'
      },
      {
        challenge: 'Preserving function scope inside retrieval chunks.',
        solution:
          'Chunk along AST node boundaries rather than fixed token windows.'
      }
    ],
    verifiedStatusNote:
      'In development. Designed as a local-first and self-hostable developer intelligence architecture without fabricated accuracy benchmarks.',
    milestones: [
      'Structured AST extraction pipeline model using Tree-sitter grammars.',
      'Defined NetworkX directed graph schema for caller and import relationships.',
      'Mapped hybrid retrieval workflow pairing structural context with pgvector.'
    ],
    githubUrl: null,
    liveDemoUrl: null,
    accentNote: 'Anodized slate lattice'
  },
  {
    slug: 'datamesh',
    number: '04',
    name: 'DataMesh',
    category: 'Enterprise Data Engineering',
    status: 'In Development',
    verificationStatus: 'In Development',
    layout: 'editorial-wide',
    coverImage: '/src/assets/images/datamesh_cover_1798145246659.jpg',
    coverAlt:
      'Parallel sculpted basalt and satin pewter conduits converging across a dark architectural floor representing structured data pipelines',
    shortDescription:
      'A data platform for ingestion, transformation, visual pipelines, orchestration, quality checks, and data lineage.',
    summary:
      'DataMesh unifies high-throughput local columnar processing with declarative pipeline orchestration, explicit quality assertions, and column-level lineage visibility.',
    problem:
      'Analytical pipelines frequently decay into opaque chains of scheduled scripts where schema drift goes unnoticed and debugging downstream breakages requires manual tracing across tables.',
    solution:
      'Run Polars and DuckDB stages against immutable Parquet artifacts in MinIO, gating every promotion behind declarative schema/null assertions and storing DAG lineage in PostgreSQL.',
    motivation:
      'Explores how modern single-node columnar tools like DuckDB and Polars can deliver reliable pipeline orchestration and lineage transparency without unnecessary cluster complexity.',
    vision:
      'Offer a transparent pipeline control plane where transformations, validation rules, object artifacts, and lineage edges live side by side.',
    systemDesign:
      'Every stage reads immutable Parquet artifacts from MinIO, transforms them via Polars or DuckDB, passes declarative quality checks before promotion, and logs execution lineage edges in PostgreSQL.',
    testingApproach:
      'Planned checks cover idempotent retry verification, malformed schema rejection tests, and deterministic Parquet snapshot diffs.',
    lessonsLearned: [
      'Most analytical pipelines start dramatically simpler and easier to debug with DuckDB/Polars before ever needing distributed clusters.',
      'Atomic staging-to-curated promotion makes partial pipeline failures painless to retry safely.',
      'Classifying schema changes as additive vs. breaking keeps alerting calm and high-signal.'
    ],
    stack: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'PostgreSQL',
      'DuckDB',
      'Polars',
      'Redis',
      'MinIO'
    ],
    architectureSummary:
      'Raw datasets land in S3-compatible MinIO buckets; Polars and DuckDB execute fast columnar transformations orchestrated via Redis-backed tasks, while PostgreSQL tracks pipeline DAGs, quality checks, and lineage graphs.',
    architectureNodes: [
      {
        id: 'sources',
        label: 'Data Sources',
        layer: 'Ingestion',
        summary:
          'Pulls CSV, Parquet, and API snapshots into immutable versioned landing zones.',
        technologies: ['Python', 'MinIO'],
        x: 100,
        y: 120
      },
      {
        id: 'compute',
        label: 'Polars + DuckDB',
        layer: 'Transform',
        summary:
          'Executes vectorized columnar transformations and SQL aggregations with minimal cluster overhead.',
        technologies: ['Polars', 'DuckDB'],
        x: 310,
        y: 120
      },
      {
        id: 'checks',
        label: 'Quality Gate',
        layer: 'Validation',
        summary:
          'Enforces null thresholds, uniqueness invariants, and schema contracts before publishing outputs.',
        technologies: ['Python', 'FastAPI'],
        x: 520,
        y: 65
      },
      {
        id: 'orch',
        label: 'DAG Orchestrator',
        layer: 'Scheduling',
        summary:
          'Manages dependency ordering, retry policies, and run history with Redis queues and PostgreSQL state.',
        technologies: ['Redis', 'PostgreSQL'],
        x: 520,
        y: 180
      },
      {
        id: 'lineage',
        label: 'Pipeline & Lineage UI',
        layer: 'Observability',
        summary:
          'Visualizes transformation stages, check outcomes, and upstream-to-downstream dataset lineage.',
        technologies: ['React', 'TypeScript'],
        x: 740,
        y: 120
      }
    ],
    architectureEdges: [
      { from: 'sources', to: 'compute', label: 'Parquet' },
      { from: 'compute', to: 'checks', label: 'Assert' },
      { from: 'orch', to: 'compute', label: 'Trigger' },
      { from: 'checks', to: 'lineage', label: 'Lineage' },
      { from: 'orch', to: 'lineage', label: 'Status' }
    ],
    features: [
      {
        title: 'Visual DAG & step builder',
        detail:
          'Connects ingestion, SQL/Polars transformation, and quality verification steps into inspectable graphs.'
      },
      {
        title: 'Declarative quality gates',
        detail:
          'Halts broken downstream publishes when schema drift, nulls, or row-count anomalies are detected.'
      },
      {
        title: 'S3-compatible artifact storage',
        detail:
          'Persists intermediate Parquet outputs in MinIO so steps can be replayed cleanly without re-fetching sources.'
      },
      {
        title: 'Transparent lineage mapping',
        detail:
          'Documents how curated analytical outputs derive from raw tables and intermediate transformations.'
      }
    ],
    featureStages: {
      completed: [
        'MinIO landing-to-curated Parquet artifact layout.',
        'Declarative validation gate contracts tied to transformation stages.',
        'Lineage metadata schema linked to DAG run identifiers.'
      ],
      inProgress: [
        'DuckDB / Polars execution adapters with atomic output writes.',
        'Visual pipeline stage inspector and failure triage view.'
      ],
      planned: [
        'Scheduled cron triggers and backfill range runner.',
        'Column-level transformation lineage extraction.'
      ]
    },
    engineeringDecisions: [
      {
        decision: 'DuckDB + Polars over heavy distributed Spark defaults',
        rationale:
          'Single-node columnar engines handle substantial analytical workloads with dramatically simpler operations.',
        tradeoff:
          'Extremely large multi-terabyte shuffles still favor distributed execution engines.'
      },
      {
        decision: 'Parquet on MinIO between stages',
        rationale:
          'Preserves typed schemas, enables step-level inspection, and simplifies local reproduction.',
        tradeoff:
          'Adds object storage serialization boundaries between tightly coupled transforms.'
      }
    ],
    challenges: [
      {
        challenge: 'Handling schema drift without silently breaking downstream jobs.',
        solution:
          'Separate additive non-breaking columns from contract-breaking type changes inside validation gates.'
      },
      {
        challenge: 'Guaranteeing idempotent retries during partial pipeline failures.',
        solution:
          'Write outputs to run-scoped staging prefixes and promote atomically only after checks pass.'
      },
      {
        challenge: 'Keeping multi-stage lineage readable on compact viewports.',
        solution:
          'Group steps into layer lanes with interactive focus highlighting for upstream and downstream paths.'
      }
    ],
    verifiedStatusNote:
      'In development. Engineered as an architectural exploration in modern single-node data tooling; no fabricated throughput claims.',
    milestones: [
      'Established MinIO landing-to-curated Parquet artifact structure.',
      'Modeled declarative validation gate contracts alongside transformation stages.',
      'Defined lineage metadata tables in PostgreSQL linked to DAG execution runs.'
    ],
    githubUrl: null,
    liveDemoUrl: null,
    accentNote: 'Satin pewter & basalt'
  },
  {
    slug: 'syncspace',
    number: '05',
    name: 'SyncSpace',
    category: 'Real-Time Collaborative Workspace',
    status: 'In Development',
    verificationStatus: 'Prototype',
    layout: 'split-left',
    coverImage: '/src/assets/images/syncspace_cover_1798145246299.jpg',
    coverAlt:
      'Interlocking translucent frosted smoked-glass monolith panels balanced in quiet equilibrium representing CRDT synchronization',
    shortDescription:
      'An offline-first collaborative workspace with simultaneous document editing, CRDT synchronization, presence, and team collaboration.',
    summary:
      'SyncSpace explores local-first software craft — enabling instant edits without waiting on network round-trips and converging concurrent collaborator updates cleanly through Yjs CRDTs.',
    problem:
      'Traditional request-response editors lose changes during brief disconnects, introduce jarring merge overwrites, and stall typing latency when collaboration scales across regions.',
    solution:
      'Apply every keystroke locally to an offline-persisted Yjs CRDT document, fan out binary delta frames over FastAPI WebSockets + Redis Pub/Sub, and compact durable checkpoints into PostgreSQL.',
    motivation:
      'Built to study conflict-free replicated data types and resilient reconnection mechanics — giving collaborative web software the immediacy of local desktop tools.',
    vision:
      'Keep every keystroke local and immediate while synchronizing deltas reliably over WebSockets, with explicit awareness indicators and durable server snapshots.',
    systemDesign:
      'Edits apply immediately to an in-browser Yjs document persisted offline. A FastAPI WebSocket relay exchanges binary update frames across workers via Redis pub/sub while compacting durable checkpoints into PostgreSQL.',
    testingApproach:
      'Planned testing uses simulated network partitions, out-of-order frame delivery, and concurrent multi-tab edit convergence assertions.',
    lessonsLearned: [
      'Separating ephemeral cursor awareness from durable CRDT update logs keeps storage clean and predictable.',
      'Local-first UX makes software feel instantaneous even on unreliable connections.',
      'Watermark-based log compaction prevents binary CRDT histories from bloating cold document loads.'
    ],
    stack: [
      'React',
      'TypeScript',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Redis',
      'Yjs',
      'WebSockets'
    ],
    architectureSummary:
      'Client editors mutate a local Yjs CRDT document persisted offline in the browser, stream binary state deltas over FastAPI WebSockets, fan out presence and updates via Redis pub/sub, and compact document snapshots in PostgreSQL.',
    architectureNodes: [
      {
        id: 'client',
        label: 'Local CRDT Doc',
        layer: 'Browser',
        summary:
          'Applies immediate keystrokes to a local Yjs structure backed by offline browser persistence.',
        technologies: ['React', 'TypeScript', 'Yjs'],
        x: 100,
        y: 120
      },
      {
        id: 'ws',
        label: 'WebSocket Relay',
        layer: 'Transport',
        summary:
          'Exchanges compact binary Yjs update frames and ephemeral cursor presence payloads with reconnection backoff.',
        technologies: ['WebSockets', 'FastAPI'],
        x: 310,
        y: 120
      },
      {
        id: 'pubsub',
        label: 'Redis Pub/Sub',
        layer: 'Fan-out',
        summary:
          'Broadcasts room deltas across multiple stateless FastAPI socket workers so sessions stay synchronized.',
        technologies: ['Redis'],
        x: 530,
        y: 65
      },
      {
        id: 'snapshot',
        label: 'Snapshot Store',
        layer: 'Durability',
        summary:
          'Periodically compacts append-only update logs into durable PostgreSQL document checkpoints.',
        technologies: ['PostgreSQL', 'Python'],
        x: 530,
        y: 180
      },
      {
        id: 'peers',
        label: 'Collaborators',
        layer: 'Convergence',
        summary:
          'Every connected peer converges mathematically to the same document state regardless of message ordering.',
        technologies: ['Yjs', 'React'],
        x: 740,
        y: 120
      }
    ],
    architectureEdges: [
      { from: 'client', to: 'ws', label: 'Delta' },
      { from: 'ws', to: 'pubsub', label: 'Broadcast' },
      { from: 'ws', to: 'snapshot', label: 'Persist' },
      { from: 'pubsub', to: 'peers', label: 'Sync' },
      { from: 'snapshot', to: 'peers', label: 'Hydrate' }
    ],
    features: [
      {
        title: 'Offline-first document editing',
        detail:
          'Maintains responsive local edits when offline and reconciles pending state vectors automatically upon reconnect.'
      },
      {
        title: 'Conflict-free CRDT convergence',
        detail:
          'Eliminates destructive last-write-wins overwrites using Yjs mathematical state merging.'
      },
      {
        title: 'Ephemeral presence & awareness',
        detail:
          'Separates transient cursor and selection states from durable document updates to keep storage clean.'
      },
      {
        title: 'Compacted snapshot persistence',
        detail:
          'Balances fast append logging with periodic binary compaction so cold-loading older documents stays snappy.'
      }
    ],
    featureStages: {
      completed: [
        'Client Yjs synchronization and reconnection state machine design.',
        'Channel separation between durable updates and ephemeral presence.',
        'PostgreSQL snapshot compaction schema.'
      ],
      inProgress: [
        'FastAPI WebSocket relay integrated with Redis pub/sub fan-out.',
        'Quiet connectivity indicator reflecting local/reconnecting/synced states.'
      ],
      planned: [
        'IndexedDB offline document cache recovery.',
        'Room-level permission enforcement on socket handshakes.'
      ]
    },
    engineeringDecisions: [
      {
        decision: 'Yjs CRDTs instead of central Operational Transformation',
        rationale:
          'Natural support for offline edits and peer-agnostic reconnection without a single serializing sequencer.',
        tradeoff:
          'Binary state grows over long histories unless periodic garbage collection and compaction are managed.'
      },
      {
        decision: 'Dedicated ephemeral channel for presence',
        rationale:
          'Cursor movements never bloat the persistent document update log.',
        tradeoff:
          'Requires handling dual message envelopes cleanly inside the WebSocket relay.'
      }
    ],
    challenges: [
      {
        challenge: 'Compacting document logs without interrupting live edits.',
        solution:
          'Merge historical update chunks up to a monotonic sequence watermark while appending incoming deltas concurrently.'
      },
      {
        challenge: 'Communicating sync state honestly without interface clutter.',
        solution:
          'Use subtle single-line text labels only when offline or reconnecting rather than noisy status dots.'
      },
      {
        challenge: 'Authenticating upgrades reliably over WebSockets.',
        solution:
          'Verify short-lived scoped tokens during the initial handshake before subscribing to Redis room channels.'
      }
    ],
    verifiedStatusNote:
      'In development. Focused on local-first architecture and deterministic sync guarantees; no inflated concurrency claims.',
    milestones: [
      'Modeled client Yjs sync protocol and reconnection state machine.',
      'Separated durable update persistence from ephemeral Redis awareness channels.',
      'Defined snapshot compaction flow backed by PostgreSQL binary checkpoints.'
    ],
    githubUrl: null,
    liveDemoUrl: null,
    accentNote: 'Smoked frosted glass'
  }
];
