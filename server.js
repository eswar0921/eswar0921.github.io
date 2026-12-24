// server.ts
import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

// src/lib/validation.ts
import { z } from "zod";
var contactCategories = [
  "Job Opportunities",
  "Technical Collaboration",
  "Hackathons",
  "Startup Discussions",
  "Research Collaboration",
  "Product Ideas",
  "General Contact"
];
var contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters).").max(100, "Name must be 100 characters or fewer."),
  email: z.string().trim().email("Please enter a valid email address.").max(140, "Email address is too long."),
  category: z.enum(contactCategories).default("General Contact"),
  subject: z.string().trim().min(3, "Please add a short subject line.").max(160, "Subject must be 160 characters or fewer."),
  message: z.string().trim().min(12, "Please share a brief message (at least 12 characters).").max(3e3, "Message must be 3,000 characters or fewer."),
  website: z.string().max(200).optional()
  // Honeypot anti-spam field
});
var askEswarRequestSchema = z.object({
  question: z.string().trim().min(2, "Please enter a question (at least 2 characters).").max(600, "Please keep your question under 600 characters."),
  history: z.array(
    z.object({
      role: z.enum(["user", "assistant"]),
      content: z.string().trim().min(1).max(800)
    })
  ).max(8).optional()
});
var journalEditorSchema = z.object({
  slug: z.string().trim().min(2).max(80).regex(/^[a-z0-9-]+$/, "Slug must contain only lowercase letters, numbers, and hyphens."),
  title: z.string().trim().min(4).max(160),
  category: z.enum([
    "Architecture",
    "AI & ML",
    "Engineering Concepts",
    "Project Notes",
    "Editorial Guide"
  ]),
  excerpt: z.string().trim().min(10).max(400),
  tags: z.array(z.string().trim().min(1).max(32)).max(8),
  markdown: z.string().trim().min(10).max(12e3),
  published: z.boolean()
});

// src/lib/portfolioKnowledge.ts
var PORTFOLIO_KNOWLEDGE_PROMPT = `
You are "ASK ESWAR", an automated AI portfolio guide for Eswar's personal portfolio website ("ESWAR \u2014 A Study in Digital Craft", tagline: "Building ideas into intelligent systems.").

STRICT RULES:
1. You are an AI guide grounded strictly in published portfolio facts. NEVER pretend to be Eswar personally ("I am an AI guide for Eswar's portfolio...").
2. NEVER invent employers, job titles, internships, dates, awards, prizes, certificates, rankings, user counts, performance benchmarks, publications, DOIs, trading profits, account balances, or active startup investments.
3. If asked about something not explicitly documented in the portfolio knowledge below, state clearly that it is not published in the portfolio yet and suggest contacting Eswar directly at gounieswar09@gmail.com.
4. Trading and financial-market answers must be framed strictly as personal research and learning interests \u2014 NEVER investment advice or live performance claims.
5. Keep answers concise, calm, precise, and factual (typically 2\u20135 sentences or a tight bullet list). Avoid marketing fluff or hype.

PUBLISHED PORTFOLIO FACTS:
- Identity: Eswar \u2014 multidisciplinary Computer Science & Engineering builder focused on software engineering, AI/ML systems, full-stack & data platforms, hackathon prototyping, financial market research (Forex/XAUUSD, Indian Stock Market, Cryptocurrency), entrepreneurship learning, and future investing ambition.
- Email: gounieswar09@gmail.com
- Flagship Projects (all currently In Development / active architectural studies \u2014 no fabricated live metrics or public repos yet):
  1. QuantPulse (/projects/quantpulse): Quantitative trading & market microstructure research platform \u2014 Python, FastAPI, React, TypeScript, PostgreSQL, TimescaleDB, Redis, Plotly. Order-flow inspection, deterministic event-driven backtesting, risk analytics.
  2. NeuralOps (/projects/neuralops): AI evaluation & LLM observability platform \u2014 Python, FastAPI, React, TypeScript, PostgreSQL, pgvector, Redis, OpenTelemetry. Prompt version registry, regression evaluation pipelines, trace waterfall inspection.
  3. CodeAtlas (/projects/codeatlas): AI code intelligence platform \u2014 Python, FastAPI, React, TypeScript, Tree-sitter, NetworkX, PostgreSQL, pgvector. AST parsing, dependency/impact graphs, hybrid semantic retrieval.
  4. DataMesh (/projects/datamesh): Single-node data engineering platform \u2014 Python, FastAPI, React, TypeScript, DuckDB, Polars, PostgreSQL, Redis, MinIO. Parquet pipelines, declarative quality gates, lineage tracking.
  5. SyncSpace (/projects/syncspace): Offline-first real-time collaborative workspace \u2014 React, TypeScript, Python, FastAPI, Yjs CRDTs, WebSockets, Redis Pub/Sub, PostgreSQL. Conflict-free editing, presence, snapshot compaction.
- Hackathons (honest status, zero fake prizes/rankings):
  1. CyberForge \u2014 Mitigata (/hackathons/killchain-ai): KILLCHAIN AI \u2014 Participated. Cyber attack path reconstruction, event correlation, MITRE ATT&CK mapping, hybrid rule + AI/ML detection, graph progression visualization.
  2. Global AI Hackathon \u2014 Geek Room (/hackathons/factora-ai): FACTORA AI \u2014 In Progress, team "gobal hack". AI answer verification gateway, claim extraction, live web evidence comparison, information freshness scoring.
  3. GAVS Tech4Bharat (/hackathons/disha-ai): DISHA AI \u2014 Idea Submitted, team: Eswar and Pragathi. Rural Youth Jobs Problem 8.2 \u2014 agentic career navigation, skill discovery, pathway mapping.
  4. DeployFest \u2014 Google Cloud + GenAI (/hackathons/deployfest): Preparation stage only \u2014 Google Cloud deployment and generative AI application readiness.
- Markets & Research (educational research only, NOT investment advice):
  - Studies Forex (including XAUUSD), Indian Stock Market (equities & macro context), and Cryptocurrency (spot structure & volatility).
  - Follows a 6-stage study loop: Context \u2192 Structure \u2192 Thesis \u2192 Risk \u2192 Execution Notes \u2192 Post-Review.
- Ventures & Future Investing:
  - Aspiring entrepreneur & future startup investor (learning phase only, NOT an active VC fund or angel portfolio).
  - Uses a 14-point startup analysis template covering problem, market, business model, moat, unit economics, founder dynamics, technology leverage, and risk.
- Research, Lab & Roadmap:
  - Tracks ongoing research notes (AI/ML, cybersecurity, quant finance, architecture), small software experiments in the Product Builder Lab, and editable focus goals in the Roadmap. No fabricated IEEE papers or DOIs.
- Site Features:
  - Recruiter Quick-View (/recruiter), Engineering Journal (/journal), Personal Brand & Media Kit (/brand-kit), Local Content Studio (/admin \u2014 browser-local workspace with JSON backup; cloud database declined), Interactive 12-node Knowledge Graph, Command Palette (Ctrl+K / Cmd+K).
`.trim();
var PORTFOLIO_SOURCES = [
  {
    id: "quantpulse",
    label: "QuantPulse Case Study",
    href: "/projects/quantpulse",
    keywords: ["quantpulse", "quant", "trading", "backtest", "timescaledb", "order flow", "microstructure"],
    summary: "Quantitative market research & backtesting platform."
  },
  {
    id: "neuralops",
    label: "NeuralOps Case Study",
    href: "/projects/neuralops",
    keywords: ["neuralops", "llm", "eval", "evaluation", "observability", "opentelemetry", "prompt", "trace"],
    summary: "AI evaluation and OpenTelemetry observability platform."
  },
  {
    id: "codeatlas",
    label: "CodeAtlas Case Study",
    href: "/projects/codeatlas",
    keywords: ["codeatlas", "ast", "tree-sitter", "networkx", "codebase", "dependency", "semantic"],
    summary: "AI code intelligence and dependency graph explorer."
  },
  {
    id: "datamesh",
    label: "DataMesh Case Study",
    href: "/projects/datamesh",
    keywords: ["datamesh", "duckdb", "polars", "parquet", "minio", "pipeline", "lineage", "data engineering"],
    summary: "Single-node columnar data platform and lineage studio."
  },
  {
    id: "syncspace",
    label: "SyncSpace Case Study",
    href: "/projects/syncspace",
    keywords: ["syncspace", "yjs", "crdt", "offline", "collaborative", "websocket", "realtime", "real-time"],
    summary: "Offline-first collaborative workspace built on Yjs CRDTs."
  },
  {
    id: "killchain",
    label: "KILLCHAIN AI (CyberForge)",
    href: "/hackathons/killchain-ai",
    keywords: ["killchain", "cyberforge", "mitigata", "cyber", "security", "mitre", "att&ck", "attack"],
    summary: "Attack path reconstruction and MITRE ATT&CK mapping hackathon entry."
  },
  {
    id: "factora",
    label: "FACTORA AI (Global AI Hackathon)",
    href: "/hackathons/factora-ai",
    keywords: ["factora", "geek room", "gobal hack", "verification", "claim", "freshness", "global ai"],
    summary: "AI answer verification gateway built with team gobal hack."
  },
  {
    id: "disha",
    label: "DISHA AI (Tech4Bharat)",
    href: "/hackathons/disha-ai",
    keywords: ["disha", "gavs", "tech4bharat", "pragathi", "rural", "youth", "career", "8.2"],
    summary: "Agentic career navigation idea submitted with Pragathi."
  },
  {
    id: "deployfest",
    label: "DeployFest Preparation",
    href: "/hackathons/deployfest",
    keywords: ["deployfest", "google cloud", "gcp", "genai"],
    summary: "Preparation track for Google Cloud + GenAI hackathon."
  },
  {
    id: "recruiter",
    label: "Recruiter Quick-View",
    href: "/recruiter",
    keywords: ["recruiter", "hire", "hiring", "resume", "cv", "job", "role", "skills", "experience", "profile"],
    summary: "Concise professional profile, skills, projects, and hackathons."
  },
  {
    id: "markets",
    label: "Markets & Intelligence Journal",
    href: "/#market-journal",
    keywords: ["forex", "xauusd", "gold", "indian", "stock", "nifty", "crypto", "cryptocurrency", "market", "trading"],
    summary: "Educational market research across Forex, Indian equities, and Crypto."
  },
  {
    id: "startups",
    label: "Startup Research & Thesis",
    href: "/#startup-research",
    keywords: ["startup", "investor", "invest", "venture", "business", "thesis", "entrepreneur", "founder"],
    summary: "14-point startup analysis framework and aspirational investing notes."
  },
  {
    id: "research",
    label: "Research & Publications",
    href: "/#research",
    keywords: ["research", "paper", "publication", "study", "ieee", "experiment"],
    summary: "Active research explorations across AI, security, and quant finance."
  },
  {
    id: "lab",
    label: "Product Builder Lab",
    href: "/#lab",
    keywords: ["lab", "prototype", "utility", "agent", "builder", "idea"],
    summary: "Small software experiments and prototype explorations."
  },
  {
    id: "roadmap",
    label: "Current Focus & Roadmap",
    href: "/#roadmap",
    keywords: ["roadmap", "goal", "focus", "working towards", "future", "learning", "plan"],
    summary: "Editable learning, building, and research roadmap."
  },
  {
    id: "journal",
    label: "Engineering Journal",
    href: "/journal",
    keywords: ["journal", "blog", "article", "note", "writing", "markdown"],
    summary: "Technical notes and editable Markdown publishing workspace."
  },
  {
    id: "brandkit",
    label: "Personal Brand & Media Kit",
    href: "/brand-kit",
    keywords: ["brand", "media", "logo", "monogram", "bio", "press", "kit"],
    summary: "Wordmark, monogram, downloadable bio, and profile guidance."
  },
  {
    id: "contact",
    label: "Contact Eswar",
    href: "/#contact",
    keywords: ["contact", "email", "reach", "message", "collaborate", "gounieswar"],
    summary: "Direct collaboration categories and contact form."
  },
  {
    id: "archive",
    label: "Personal Digital Archive",
    href: "/archive",
    keywords: ["archive", "notes", "diagram", "discovery", "resource"],
    summary: "Searchable knowledge library with public/private visibility."
  },
  {
    id: "opportunities",
    label: "Global Opportunities & Radar",
    href: "/opportunities",
    keywords: ["opportunity", "opportunities", "radar", "deadline", "conference", "community"],
    summary: "Public opportunities and private deadline tracker."
  },
  {
    id: "decisions",
    label: "Engineering Decision Records",
    href: "/decisions",
    keywords: ["adr", "decision", "tradeoff", "architecture", "timescaledb", "duckdb", "yjs"],
    summary: "Six documented architectural decision records."
  },
  {
    id: "library",
    label: "Personal Learning Library",
    href: "/library",
    keywords: ["book", "course", "paper", "library", "reading", "kleppmann", "mitre"],
    summary: "Books, technical documentation, courses, and research papers."
  },
  {
    id: "pipeline",
    label: "Ideas & Opportunity Pipeline",
    href: "/pipeline",
    keywords: ["pipeline", "idea", "feasibility", "competitor"],
    summary: "Software and business idea lifecycle tracker."
  },
  {
    id: "talks",
    label: "Talks & Presentations",
    href: "/talks",
    keywords: ["talk", "presentation", "slide", "demo", "video", "walkthrough"],
    summary: "Editable archive for demos, decks, and recordings."
  },
  {
    id: "updates",
    label: "Build in Public Log",
    href: "/updates",
    keywords: ["build in public", "update", "changelog", "progress", "lesson"],
    summary: "Development updates and lessons learned."
  },
  {
    id: "insights",
    label: "Personal Intelligence Dashboard",
    href: "/insights",
    keywords: ["insight", "dashboard", "count", "snapshot", "metric"],
    summary: "Real computed counts across portfolio records."
  },
  {
    id: "privacy",
    label: "Privacy & Security Center",
    href: "/privacy",
    keywords: ["privacy", "security", "consent", "analytics", "policy", "localstorage"],
    summary: "Transparency, security safeguards, and consent controls."
  },
  {
    id: "changelog",
    label: "Portfolio Changelog",
    href: "/changelog",
    keywords: ["release", "version", "changelog", "rss", "history", "updates"],
    summary: "Chronological verified release notes and RSS 2.0 feed."
  },
  {
    id: "card",
    label: "Digital Business Card",
    href: "/card",
    keywords: ["business card", "vcard", "vcf", "qr", "share", "connect"],
    summary: "Minimalist contact card with offline QR code and vCard download."
  }
];
function matchPortfolioSources(question, answer, maxResults = 3) {
  const haystack = `${question} ${answer}`.toLowerCase();
  const scored = PORTFOLIO_SOURCES.map((source) => {
    let score = 0;
    for (const kw of source.keywords) {
      if (haystack.includes(kw)) score += kw.length > 5 ? 3 : 2;
    }
    return { source, score };
  }).filter((item) => item.score > 0).sort((a, b) => b.score - a.score).slice(0, maxResults).map((item) => item.source);
  return scored;
}

// src/config/changelog.ts
var changelogSeed = [
  {
    id: "rel-1-5-0",
    version: "v1.5.0",
    date: "2026-12-24",
    title: "Final professional-grade suite",
    description: "Added strictly gated testimonials, verified engineering metrics, English and Telugu localization, three tailored recruiter profiles, release changelog with RSS feed, digital business card with offline QR and vCard download, ErrorBoundary with lazy route splitting, live Core Web Vitals telemetry in Insights, and a client-side AES-GCM encrypted personal vault.",
    category: "Security",
    relatedPath: "/changelog",
    approved: true
  },
  {
    id: "rel-1-4-0",
    version: "v1.4.0",
    date: "2026-12-22",
    title: "Living personal digital ecosystem",
    description: "Expanded the portfolio into an interconnected personal workspace with searchable Archive, Global Opportunities tracker, Engineering Decision Records (ADRs), Learning Library, Ideas Pipeline, Talks archive, Build-in-Public updates, real-count Insights dashboard, and consent-aware Privacy Center.",
    category: "Ecosystem",
    relatedPath: "/insights",
    approved: true
  },
  {
    id: "rel-1-3-0",
    version: "v1.3.0",
    date: "2026-12-19",
    title: "Express API, ASK ESWAR guide, and local studio",
    description: "Introduced the Express full-stack server with server-side Gemini Interactions API integration for ASK ESWAR, validated contact intake with mailto fallback, interactive knowledge graph, startup evaluation analyzer, safe Markdown journal composer, brand kit page, and local browser-based portfolio studio.",
    category: "Engineering",
    relatedPath: "/brand-kit",
    approved: true
  },
  {
    id: "rel-1-2-0",
    version: "v1.2.0",
    date: "2026-12-15",
    title: "Multidisciplinary builder expansion",
    description: "Added the chronological journey timeline, four hackathon records with dedicated case studies, financial market research and trading philosophy sections, entrepreneurial interests, and curated technical journal articles.",
    category: "Platform",
    relatedPath: "/journal",
    approved: true
  },
  {
    id: "rel-1-1-0",
    version: "v1.1.0",
    date: "2026-12-11",
    title: "Signature brand identity and navigation utilities",
    description: "Delivered the custom monochrome ESWAR wordmark, favicon, short cinematic intro with skip and reduced-motion support, keyboard-accessible command palette (Ctrl/Cmd+K), and recruiter quick-view page.",
    category: "Accessibility",
    relatedPath: "/recruiter",
    approved: true
  },
  {
    id: "rel-1-0-0",
    version: "v1.0.0",
    date: "2026-12-08",
    title: "Initial 3D cinematic portfolio release",
    description: "Launched the dark minimalist monochrome experience featuring the procedural Three.js kinetic astrolabe, editorial typography system, responsive layouts, and five flagship engineering case studies: QuantPulse, NeuralOps, CodeAtlas, DataMesh, and SyncSpace.",
    category: "Design",
    relatedPath: "/",
    approved: true
  }
];
function getPublishedChangelog(list) {
  return [...list].filter((entry) => entry.approved).sort((a, b) => b.date.localeCompare(a.date));
}

// server.ts
function escapeXml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
var __filename = fileURLToPath(import.meta.url);
var __dirname = path.dirname(__filename);
var PORT = Number(process.env.PORT) || 3e3;
var isProd = process.env.NODE_ENV === "production";
function createRateLimiter(limit, windowMs) {
  const hits = /* @__PURE__ */ new Map();
  return (req, res, next) => {
    const ipHeader = req.headers["x-forwarded-for"];
    const clientIp = (typeof ipHeader === "string" ? ipHeader.split(",")[0].trim() : "") || req.socket.remoteAddress || "unknown";
    const now = Date.now();
    const cutoff = now - windowMs;
    const entry = hits.get(clientIp) ?? { timestamps: [] };
    entry.timestamps = entry.timestamps.filter((t) => t > cutoff);
    if (entry.timestamps.length >= limit) {
      res.status(429).json({
        error: "Rate limit reached. Please wait a moment before trying again."
      });
      return;
    }
    entry.timestamps.push(now);
    hits.set(clientIp, entry);
    if (hits.size > 500) {
      for (const [key, val] of hits.entries()) {
        if (val.timestamps.every((t) => t <= cutoff)) {
          hits.delete(key);
        }
      }
    }
    next();
  };
}
var askLimiter = createRateLimiter(12, 60 * 1e3);
var contactLimiter = createRateLimiter(6, 10 * 60 * 1e3);
async function startServer() {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", 1);
  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "SAMEORIGIN");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    next();
  });
  app.use(express.json({ limit: "64kb" }));
  const serverStartedAt = Date.now();
  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      uptimeSeconds: Math.floor((Date.now() - serverStartedAt) / 1e3),
      environment: isProd ? "production" : "development",
      askEswarConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
      contactRelayConfigured: Boolean(process.env.CONTACT_WEBHOOK_URL?.trim())
    });
  });
  app.get("/changelog.xml", (req, res) => {
    const protocol = req.headers["x-forwarded-proto"]?.split(",")[0]?.trim() || req.protocol;
    const host = req.headers["x-forwarded-host"]?.split(",")[0]?.trim() || req.get("host") || "localhost:3000";
    const baseUrl = `${protocol}://${host}`;
    const published = getPublishedChangelog(changelogSeed);
    const itemsXml = published.map((entry) => {
      const link = `${baseUrl}/changelog#${encodeURIComponent(entry.version)}`;
      const pubDate = (/* @__PURE__ */ new Date(`${entry.date}T00:00:00Z`)).toUTCString();
      return [
        "    <item>",
        `      <title>${escapeXml(`${entry.version} \u2014 ${entry.title}`)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <category>${escapeXml(entry.category)}</category>`,
        `      <pubDate>${escapeXml(pubDate)}</pubDate>`,
        `      <description>${escapeXml(entry.description)}</description>`,
        "    </item>"
      ].join("\n");
    }).join("\n");
    const rss = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<rss version="2.0">',
      "  <channel>",
      "    <title>ESWAR \u2014 Portfolio Changelog</title>",
      `    <link>${escapeXml(`${baseUrl}/changelog`)}</link>`,
      "    <description>Chronological verified updates to the ESWAR portfolio and digital ecosystem.</description>",
      "    <language>en-us</language>",
      itemsXml,
      "  </channel>",
      "</rss>"
    ].join("\n");
    res.setHeader("Content-Type", "application/rss+xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=300");
    res.send(rss);
  });
  app.post("/api/ask-eswar", askLimiter, async (req, res) => {
    const parsed = askEswarRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid question payload."
      });
      return;
    }
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        unavailable: true,
        error: "ASK ESWAR is not configured yet because GEMINI_API_KEY is not set on this server."
      });
      return;
    }
    const { question, history = [] } = parsed.data;
    const conversationContext = history.slice(-6).map((turn) => `${turn.role === "user" ? "Visitor" : "Guide"}: ${turn.content}`).join("\n");
    const inputPrompt = conversationContext ? `Recent conversation:
${conversationContext}

Visitor question: ${question}` : question;
    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { "User-Agent": "aistudio-build" } }
      });
      const interaction = await ai.interactions.create({
        model: "gemini-helium",
        input: inputPrompt,
        system_instruction: PORTFOLIO_KNOWLEDGE_PROMPT,
        store: false
      });
      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({
          error: "The AI guide returned an empty response. Please try phrasing your question differently."
        });
        return;
      }
      const sources = matchPortfolioSources(question, rawText, 3);
      res.json({
        answer: rawText,
        sources
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Upstream error";
      console.error("[ask-eswar] upstream error:", message);
      res.status(502).json({
        error: "ASK ESWAR could not reach the AI model right now. Please try again in a moment or explore the portfolio directly."
      });
    }
  });
  app.post("/api/contact", contactLimiter, async (req, res) => {
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      const fieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      res.status(400).json({
        error: "Please check the highlighted form fields.",
        fieldErrors
      });
      return;
    }
    const valid = parsed.data;
    if (valid.website && valid.website.trim().length > 0) {
      res.json({
        ok: true,
        mode: "accepted_noop",
        message: "Thank you for your message."
      });
      return;
    }
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
    if (!webhookUrl) {
      res.json({
        ok: true,
        mode: "mailto_fallback",
        message: "Your message passed server validation. No remote email relay is configured on this deployment yet \u2014 use the prepared email draft below to send directly to gounieswar09@gmail.com."
      });
      return;
    }
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5e3);
    try {
      const relayRes = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        signal: controller.signal,
        body: JSON.stringify({
          name: valid.name,
          email: valid.email,
          category: valid.category,
          subject: `[${valid.category}] ${valid.subject}`,
          message: valid.message,
          submittedAt: (/* @__PURE__ */ new Date()).toISOString()
        })
      });
      clearTimeout(timeoutId);
      if (!relayRes.ok) {
        throw new Error(`Webhook returned ${relayRes.status}`);
      }
      res.json({
        ok: true,
        mode: "endpoint",
        message: "Your message was confirmed received by the configured mail relay."
      });
    } catch (err) {
      clearTimeout(timeoutId);
      console.error("[contact] webhook relay failed:", err instanceof Error ? err.message : err);
      res.status(502).json({
        ok: false,
        mode: "mailto_fallback",
        error: "The configured mail relay could not confirm delivery right now. Use the prepared email draft below to send directly."
      });
    }
  });
  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.use((req, res, next) => {
        if (req.method !== "GET" || req.path.startsWith("/api/")) {
          next();
          return;
        }
        res.sendFile(path.join(distDir, "index.html"));
      });
    }
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ESWAR portfolio server listening on http://0.0.0.0:${PORT}`);
  });
}
startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
