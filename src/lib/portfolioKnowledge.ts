// Pure data module with zero asset/Vite imports so both client and server.ts can safely import it.

export interface PortfolioSourceRef {
  id: string;
  label: string;
  href: string;
  keywords: string[];
  summary: string;
}

export const PORTFOLIO_KNOWLEDGE_PROMPT = `
You are "ASK ESWAR", an automated AI portfolio guide for Eswar's personal portfolio website ("ESWAR — A Study in Digital Craft", tagline: "Building ideas into intelligent systems.").

STRICT RULES:
1. You are an AI guide grounded strictly in published portfolio facts. NEVER pretend to be Eswar personally ("I am an AI guide for Eswar's portfolio...").
2. NEVER invent employers, job titles, internships, dates, awards, prizes, certificates, rankings, user counts, performance benchmarks, publications, DOIs, trading profits, account balances, or active startup investments.
3. If asked about something not explicitly documented in the portfolio knowledge below, state clearly that it is not published in the portfolio yet and suggest contacting Eswar directly at gounieswar09@gmail.com.
4. Trading and financial-market answers must be framed strictly as personal research and learning interests — NEVER investment advice or live performance claims.
5. Keep answers concise, calm, precise, and factual (typically 2–5 sentences or a tight bullet list). Avoid marketing fluff or hype.

PUBLISHED PORTFOLIO FACTS:
- Identity: Eswar — multidisciplinary Computer Science & Engineering builder focused on software engineering, AI/ML systems, full-stack & data platforms, hackathon prototyping, financial market research (Forex/XAUUSD, Indian Stock Market, Cryptocurrency), entrepreneurship learning, and future investing ambition.
- Email: gounieswar09@gmail.com
- Flagship Projects (all currently In Development / active architectural studies — no fabricated live metrics or public repos yet):
  1. QuantPulse (/projects/quantpulse): Quantitative trading & market microstructure research platform — Python, FastAPI, React, TypeScript, PostgreSQL, TimescaleDB, Redis, Plotly. Order-flow inspection, deterministic event-driven backtesting, risk analytics.
  2. NeuralOps (/projects/neuralops): AI evaluation & LLM observability platform — Python, FastAPI, React, TypeScript, PostgreSQL, pgvector, Redis, OpenTelemetry. Prompt version registry, regression evaluation pipelines, trace waterfall inspection.
  3. CodeAtlas (/projects/codeatlas): AI code intelligence platform — Python, FastAPI, React, TypeScript, Tree-sitter, NetworkX, PostgreSQL, pgvector. AST parsing, dependency/impact graphs, hybrid semantic retrieval.
  4. DataMesh (/projects/datamesh): Single-node data engineering platform — Python, FastAPI, React, TypeScript, DuckDB, Polars, PostgreSQL, Redis, MinIO. Parquet pipelines, declarative quality gates, lineage tracking.
  5. SyncSpace (/projects/syncspace): Offline-first real-time collaborative workspace — React, TypeScript, Python, FastAPI, Yjs CRDTs, WebSockets, Redis Pub/Sub, PostgreSQL. Conflict-free editing, presence, snapshot compaction.
- Hackathons (honest status, zero fake prizes/rankings):
  1. CyberForge — Mitigata (/hackathons/killchain-ai): KILLCHAIN AI — Participated. Cyber attack path reconstruction, event correlation, MITRE ATT&CK mapping, hybrid rule + AI/ML detection, graph progression visualization.
  2. Global AI Hackathon — Geek Room (/hackathons/factora-ai): FACTORA AI — In Progress, team "gobal hack". AI answer verification gateway, claim extraction, live web evidence comparison, information freshness scoring.
  3. GAVS Tech4Bharat (/hackathons/disha-ai): DISHA AI — Idea Submitted, team: Eswar and Pragathi. Rural Youth Jobs Problem 8.2 — agentic career navigation, skill discovery, pathway mapping.
  4. DeployFest — Google Cloud + GenAI (/hackathons/deployfest): Preparation stage only — Google Cloud deployment and generative AI application readiness.
- Markets & Research (educational research only, NOT investment advice):
  - Studies Forex (including XAUUSD), Indian Stock Market (equities & macro context), and Cryptocurrency (spot structure & volatility).
  - Follows a 6-stage study loop: Context → Structure → Thesis → Risk → Execution Notes → Post-Review.
- Ventures & Future Investing:
  - Aspiring entrepreneur & future startup investor (learning phase only, NOT an active VC fund or angel portfolio).
  - Uses a 14-point startup analysis template covering problem, market, business model, moat, unit economics, founder dynamics, technology leverage, and risk.
- Research, Lab & Roadmap:
  - Tracks ongoing research notes (AI/ML, cybersecurity, quant finance, architecture), small software experiments in the Product Builder Lab, and editable focus goals in the Roadmap. No fabricated IEEE papers or DOIs.
- Site Features:
  - Recruiter Quick-View (/recruiter), Engineering Journal (/journal), Personal Brand & Media Kit (/brand-kit), Local Content Studio (/admin — browser-local workspace with JSON backup; cloud database declined), Interactive 12-node Knowledge Graph, Command Palette (Ctrl+K / Cmd+K).
`.trim();

export const PORTFOLIO_SOURCES: PortfolioSourceRef[] = [
  {
    id: 'quantpulse',
    label: 'QuantPulse Case Study',
    href: '/projects/quantpulse',
    keywords: ['quantpulse', 'quant', 'trading', 'backtest', 'timescaledb', 'order flow', 'microstructure'],
    summary: 'Quantitative market research & backtesting platform.'
  },
  {
    id: 'neuralops',
    label: 'NeuralOps Case Study',
    href: '/projects/neuralops',
    keywords: ['neuralops', 'llm', 'eval', 'evaluation', 'observability', 'opentelemetry', 'prompt', 'trace'],
    summary: 'AI evaluation and OpenTelemetry observability platform.'
  },
  {
    id: 'codeatlas',
    label: 'CodeAtlas Case Study',
    href: '/projects/codeatlas',
    keywords: ['codeatlas', 'ast', 'tree-sitter', 'networkx', 'codebase', 'dependency', 'semantic'],
    summary: 'AI code intelligence and dependency graph explorer.'
  },
  {
    id: 'datamesh',
    label: 'DataMesh Case Study',
    href: '/projects/datamesh',
    keywords: ['datamesh', 'duckdb', 'polars', 'parquet', 'minio', 'pipeline', 'lineage', 'data engineering'],
    summary: 'Single-node columnar data platform and lineage studio.'
  },
  {
    id: 'syncspace',
    label: 'SyncSpace Case Study',
    href: '/projects/syncspace',
    keywords: ['syncspace', 'yjs', 'crdt', 'offline', 'collaborative', 'websocket', 'realtime', 'real-time'],
    summary: 'Offline-first collaborative workspace built on Yjs CRDTs.'
  },
  {
    id: 'killchain',
    label: 'KILLCHAIN AI (CyberForge)',
    href: '/hackathons/killchain-ai',
    keywords: ['killchain', 'cyberforge', 'mitigata', 'cyber', 'security', 'mitre', 'att&ck', 'attack'],
    summary: 'Attack path reconstruction and MITRE ATT&CK mapping hackathon entry.'
  },
  {
    id: 'factora',
    label: 'FACTORA AI (Global AI Hackathon)',
    href: '/hackathons/factora-ai',
    keywords: ['factora', 'geek room', 'gobal hack', 'verification', 'claim', 'freshness', 'global ai'],
    summary: 'AI answer verification gateway built with team gobal hack.'
  },
  {
    id: 'disha',
    label: 'DISHA AI (Tech4Bharat)',
    href: '/hackathons/disha-ai',
    keywords: ['disha', 'gavs', 'tech4bharat', 'pragathi', 'rural', 'youth', 'career', '8.2'],
    summary: 'Agentic career navigation idea submitted with Pragathi.'
  },
  {
    id: 'deployfest',
    label: 'DeployFest Preparation',
    href: '/hackathons/deployfest',
    keywords: ['deployfest', 'google cloud', 'gcp', 'genai'],
    summary: 'Preparation track for Google Cloud + GenAI hackathon.'
  },
  {
    id: 'recruiter',
    label: 'Recruiter Quick-View',
    href: '/recruiter',
    keywords: ['recruiter', 'hire', 'hiring', 'resume', 'cv', 'job', 'role', 'skills', 'experience', 'profile'],
    summary: 'Concise professional profile, skills, projects, and hackathons.'
  },
  {
    id: 'markets',
    label: 'Markets & Intelligence Journal',
    href: '/#market-journal',
    keywords: ['forex', 'xauusd', 'gold', 'indian', 'stock', 'nifty', 'crypto', 'cryptocurrency', 'market', 'trading'],
    summary: 'Educational market research across Forex, Indian equities, and Crypto.'
  },
  {
    id: 'startups',
    label: 'Startup Research & Thesis',
    href: '/#startup-research',
    keywords: ['startup', 'investor', 'invest', 'venture', 'business', 'thesis', 'entrepreneur', 'founder'],
    summary: '14-point startup analysis framework and aspirational investing notes.'
  },
  {
    id: 'research',
    label: 'Research & Publications',
    href: '/#research',
    keywords: ['research', 'paper', 'publication', 'study', 'ieee', 'experiment'],
    summary: 'Active research explorations across AI, security, and quant finance.'
  },
  {
    id: 'lab',
    label: 'Product Builder Lab',
    href: '/#lab',
    keywords: ['lab', 'prototype', 'utility', 'agent', 'builder', 'idea'],
    summary: 'Small software experiments and prototype explorations.'
  },
  {
    id: 'roadmap',
    label: 'Current Focus & Roadmap',
    href: '/#roadmap',
    keywords: ['roadmap', 'goal', 'focus', 'working towards', 'future', 'learning', 'plan'],
    summary: 'Editable learning, building, and research roadmap.'
  },
  {
    id: 'journal',
    label: 'Engineering Journal',
    href: '/journal',
    keywords: ['journal', 'blog', 'article', 'note', 'writing', 'markdown'],
    summary: 'Technical notes and editable Markdown publishing workspace.'
  },
  {
    id: 'brandkit',
    label: 'Personal Brand & Media Kit',
    href: '/brand-kit',
    keywords: ['brand', 'media', 'logo', 'monogram', 'bio', 'press', 'kit'],
    summary: 'Wordmark, monogram, downloadable bio, and profile guidance.'
  },
  {
    id: 'contact',
    label: 'Contact Eswar',
    href: '/#contact',
    keywords: ['contact', 'email', 'reach', 'message', 'collaborate', 'gounieswar'],
    summary: 'Direct collaboration categories and contact form.'
  },
  {
    id: 'archive',
    label: 'Personal Digital Archive',
    href: '/archive',
    keywords: ['archive', 'notes', 'diagram', 'discovery', 'resource'],
    summary: 'Searchable knowledge library with public/private visibility.'
  },
  {
    id: 'opportunities',
    label: 'Global Opportunities & Radar',
    href: '/opportunities',
    keywords: ['opportunity', 'opportunities', 'radar', 'deadline', 'conference', 'community'],
    summary: 'Public opportunities and private deadline tracker.'
  },
  {
    id: 'decisions',
    label: 'Engineering Decision Records',
    href: '/decisions',
    keywords: ['adr', 'decision', 'tradeoff', 'architecture', 'timescaledb', 'duckdb', 'yjs'],
    summary: 'Six documented architectural decision records.'
  },
  {
    id: 'library',
    label: 'Personal Learning Library',
    href: '/library',
    keywords: ['book', 'course', 'paper', 'library', 'reading', 'kleppmann', 'mitre'],
    summary: 'Books, technical documentation, courses, and research papers.'
  },
  {
    id: 'pipeline',
    label: 'Ideas & Opportunity Pipeline',
    href: '/pipeline',
    keywords: ['pipeline', 'idea', 'feasibility', 'competitor'],
    summary: 'Software and business idea lifecycle tracker.'
  },
  {
    id: 'talks',
    label: 'Talks & Presentations',
    href: '/talks',
    keywords: ['talk', 'presentation', 'slide', 'demo', 'video', 'walkthrough'],
    summary: 'Editable archive for demos, decks, and recordings.'
  },
  {
    id: 'updates',
    label: 'Build in Public Log',
    href: '/updates',
    keywords: ['build in public', 'update', 'changelog', 'progress', 'lesson'],
    summary: 'Development updates and lessons learned.'
  },
  {
    id: 'insights',
    label: 'Personal Intelligence Dashboard',
    href: '/insights',
    keywords: ['insight', 'dashboard', 'count', 'snapshot', 'metric'],
    summary: 'Real computed counts across portfolio records.'
  },
  {
    id: 'privacy',
    label: 'Privacy & Security Center',
    href: '/privacy',
    keywords: ['privacy', 'security', 'consent', 'analytics', 'policy', 'localstorage'],
    summary: 'Transparency, security safeguards, and consent controls.'
  },
  {
    id: 'changelog',
    label: 'Portfolio Changelog',
    href: '/changelog',
    keywords: ['release', 'version', 'changelog', 'rss', 'history', 'updates'],
    summary: 'Chronological verified release notes and RSS 2.0 feed.'
  },
  {
    id: 'card',
    label: 'Digital Business Card',
    href: '/card',
    keywords: ['business card', 'vcard', 'vcf', 'qr', 'share', 'connect'],
    summary: 'Minimalist contact card with offline QR code and vCard download.'
  }
];

export function matchPortfolioSources(question: string, answer: string, maxResults = 3): PortfolioSourceRef[] {
  const haystack = `${question} ${answer}`.toLowerCase();
  const scored = PORTFOLIO_SOURCES.map((source) => {
    let score = 0;
    for (const kw of source.keywords) {
      if (haystack.includes(kw)) score += kw.length > 5 ? 3 : 2;
    }
    return { source, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, maxResults)
    .map((item) => item.source);

  return scored;
}
