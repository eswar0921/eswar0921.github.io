import 'dotenv/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { askEswarRequestSchema, contactSchema } from './src/lib/validation.ts';
import {
  PORTFOLIO_KNOWLEDGE_PROMPT,
  matchPortfolioSources
} from './src/lib/portfolioKnowledge.ts';
import { changelogSeed, getPublishedChangelog } from './src/config/changelog.ts';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

// Simple per-IP sliding window rate limiter for public API routes
interface RateEntry {
  timestamps: number[];
}

function createRateLimiter(limit: number, windowMs: number) {
  const hits = new Map<string, RateEntry>();

  return (req: Request, res: Response, next: NextFunction) => {
    const ipHeader = req.headers['x-forwarded-for'];
    const clientIp =
      (typeof ipHeader === 'string' ? ipHeader.split(',')[0].trim() : '') ||
      req.socket.remoteAddress ||
      'unknown';
    const now = Date.now();
    const cutoff = now - windowMs;
    const entry = hits.get(clientIp) ?? { timestamps: [] };
    entry.timestamps = entry.timestamps.filter((t) => t > cutoff);

    if (entry.timestamps.length >= limit) {
      res.status(429).json({
        error: 'Rate limit reached. Please wait a moment before trying again.'
      });
      return;
    }

    entry.timestamps.push(now);
    hits.set(clientIp, entry);

    // Opportunistic cleanup so memory stays bounded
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

const askLimiter = createRateLimiter(12, 60 * 1000);
const contactLimiter = createRateLimiter(6, 10 * 60 * 1000);

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Baseline security headers
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '64kb' }));

  const serverStartedAt = Date.now();

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.floor((Date.now() - serverStartedAt) / 1000),
      environment: isProd ? 'production' : 'development',
      askEswarConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
      contactRelayConfigured: Boolean(process.env.CONTACT_WEBHOOK_URL?.trim())
    });
  });

  app.get('/changelog.xml', (req, res) => {
    const protocol = (req.headers['x-forwarded-proto'] as string)?.split(',')[0]?.trim() || req.protocol;
    const host = (req.headers['x-forwarded-host'] as string)?.split(',')[0]?.trim() || req.get('host') || 'localhost:3000';
    const baseUrl = `${protocol}://${host}`;
    const published = getPublishedChangelog(changelogSeed);

    const itemsXml = published
      .map((entry) => {
        const link = `${baseUrl}/changelog#${encodeURIComponent(entry.version)}`;
        const pubDate = new Date(`${entry.date}T00:00:00Z`).toUTCString();
        return [
          '    <item>',
          `      <title>${escapeXml(`${entry.version} — ${entry.title}`)}</title>`,
          `      <link>${escapeXml(link)}</link>`,
          `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
          `      <category>${escapeXml(entry.category)}</category>`,
          `      <pubDate>${escapeXml(pubDate)}</pubDate>`,
          `      <description>${escapeXml(entry.description)}</description>`,
          '    </item>'
        ].join('\n');
      })
      .join('\n');

    const rss = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<rss version="2.0">',
      '  <channel>',
      '    <title>ESWAR — Portfolio Changelog</title>',
      `    <link>${escapeXml(`${baseUrl}/changelog`)}</link>`,
      '    <description>Chronological verified updates to the ESWAR portfolio and digital ecosystem.</description>',
      '    <language>en-us</language>',
      itemsXml,
      '  </channel>',
      '</rss>'
    ].join('\n');

    res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.send(rss);
  });

  app.post('/api/ask-eswar', askLimiter, async (req, res) => {
    const parsed = askEswarRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid question payload.'
      });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        unavailable: true,
        error:
          'ASK ESWAR is not configured yet because GEMINI_API_KEY is not set on this server.'
      });
      return;
    }

    const { question, history = [] } = parsed.data;
    const conversationContext = history
      .slice(-6)
      .map((turn) => `${turn.role === 'user' ? 'Visitor' : 'Guide'}: ${turn.content}`)
      .join('\n');

    const inputPrompt = conversationContext
      ? `Recent conversation:\n${conversationContext}\n\nVisitor question: ${question}`
      : question;

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
      });

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: inputPrompt,
        system_instruction: PORTFOLIO_KNOWLEDGE_PROMPT,
        store: false
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({
          error: 'The AI guide returned an empty response. Please try phrasing your question differently.'
        });
        return;
      }

      const sources = matchPortfolioSources(question, rawText, 3);
      res.json({
        answer: rawText,
        sources
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Upstream error';
      console.error('[ask-eswar] upstream error:', message);
      res.status(502).json({
        error:
          'ASK ESWAR could not reach the AI model right now. Please try again in a moment or explore the portfolio directly.'
      });
    }
  });

  app.post('/api/contact', contactLimiter, async (req, res) => {
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || 'form');
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      res.status(400).json({
        error: 'Please check the highlighted form fields.',
        fieldErrors
      });
      return;
    }

    const valid = parsed.data;

    // Silent honeypot sink for bots
    if (valid.website && valid.website.trim().length > 0) {
      res.json({
        ok: true,
        mode: 'accepted_noop',
        message: 'Thank you for your message.'
      });
      return;
    }

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
    if (!webhookUrl) {
      res.json({
        ok: true,
        mode: 'mailto_fallback',
        message:
          'Your message passed server validation. No remote email relay is configured on this deployment yet — use the prepared email draft below to send directly to gounieswar09@gmail.com.'
      });
      return;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    try {
      const relayRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        signal: controller.signal,
        body: JSON.stringify({
          name: valid.name,
          email: valid.email,
          category: valid.category,
          subject: `[${valid.category}] ${valid.subject}`,
          message: valid.message,
          submittedAt: new Date().toISOString()
        })
      });
      clearTimeout(timeoutId);

      if (!relayRes.ok) {
        throw new Error(`Webhook returned ${relayRes.status}`);
      }

      res.json({
        ok: true,
        mode: 'endpoint',
        message: 'Your message was confirmed received by the configured mail relay.'
      });
    } catch (err) {
      clearTimeout(timeoutId);
      console.error('[contact] webhook relay failed:', err instanceof Error ? err.message : err);
      res.status(502).json({
        ok: false,
        mode: 'mailto_fallback',
        error:
          'The configured mail relay could not confirm delivery right now. Use the prepared email draft below to send directly.'
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.use((req, res, next) => {
        if (req.method !== 'GET' || req.path.startsWith('/api/')) {
          next();
          return;
        }
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ESWAR portfolio server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
