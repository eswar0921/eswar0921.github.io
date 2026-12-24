import assert from 'node:assert/strict';
import {
  askEswarRequestSchema,
  contactSchema,
  journalEditorSchema
} from '../src/lib/validation.ts';
import { PORTFOLIO_SOURCES, matchPortfolioSources } from '../src/lib/portfolioKnowledge.ts';
import {
  fuzzyMatchScore,
  parseMarkdownBlocks,
  tokenizeInlineMarkdown
} from '../src/lib/safeMarkdown.ts';
import { getApprovedRecommendations, type Recommendation } from '../src/config/recommendations.ts';
import { getValidMetrics, type EngineeringMetric } from '../src/config/metrics.ts';
import { changelogSeed, getPublishedChangelog } from '../src/config/changelog.ts';
import { buildVCardString, escapeVCardValue } from '../src/lib/vcard.ts';

function run(name: string, fn: () => void) {
  try {
    fn();
    console.log(`PASS · ${name}`);
  } catch (err) {
    console.error(`FAIL · ${name}`);
    throw err;
  }
}

run('contactSchema accepts valid categorized submission', () => {
  const result = contactSchema.safeParse({
    name: 'Aarav',
    email: 'aarav@example.com',
    category: 'Technical Collaboration',
    subject: 'NeuralOps discussion',
    message: 'Interested in collaborating on OpenTelemetry evaluation harnesses.'
  });
  assert.equal(result.success, true);
});

run('contactSchema rejects invalid email and short message', () => {
  const result = contactSchema.safeParse({
    name: 'A',
    email: 'not-an-email',
    category: 'General Contact',
    subject: 'Hi',
    message: 'Short'
  });
  assert.equal(result.success, false);
});

run('askEswarRequestSchema enforces length bounds', () => {
  assert.equal(askEswarRequestSchema.safeParse({ question: 'x' }).success, false);
  assert.equal(
    askEswarRequestSchema.safeParse({
      question: 'Tell me about QuantPulse and TimescaleDB.'
    }).success,
    true
  );
  assert.equal(
    askEswarRequestSchema.safeParse({ question: 'a'.repeat(601) }).success,
    false
  );
});

run('journalEditorSchema validates slug safety', () => {
  const bad = journalEditorSchema.safeParse({
    slug: 'Invalid Slug!',
    title: 'Valid Title',
    category: 'Architecture',
    excerpt: 'A concise valid summary string.',
    tags: ['test'],
    markdown: '## Heading\nBody text long enough.',
    published: false
  });
  assert.equal(bad.success, false);
});

run('matchPortfolioSources links relevant portfolio routes', () => {
  const sources = matchPortfolioSources(
    'What is KILLCHAIN AI in CyberForge?',
    'It reconstructs cyber attack paths mapped to MITRE ATT&CK.'
  );
  assert.ok(sources.some((s) => s.href === '/hackathons/killchain-ai'));
});

run('parseMarkdownBlocks handles headings, lists, quotes, and code safely', () => {
  const md = `# Title\n\nParagraph with **bold** and <script>alert(1)</script>.\n\n- One\n- Two\n\n> Quoted\n\n\`\`\`ts\nconst x = 1;\n\`\`\``;
  const blocks = parseMarkdownBlocks(md);
  assert.equal(blocks[0].type, 'heading');
  assert.equal(blocks[1].type, 'paragraph');
  assert.equal(blocks[2].type, 'list');
  assert.equal(blocks[3].type, 'quote');
  assert.equal(blocks[4].type, 'code');
  const tokens = tokenizeInlineMarkdown('Text **strong** `code` *em*');
  assert.ok(tokens.some((t) => t.type === 'strong' && t.value === 'strong'));
  assert.ok(tokens.some((t) => t.type === 'code' && t.value === 'code'));
  assert.ok(tokens.some((t) => t.type === 'em' && t.value === 'em'));
});

run('fuzzyMatchScore ranks exact matches above partial matches', () => {
  const exact = fuzzyMatchScore('quant', 'QuantPulse Case Study');
  const partial = fuzzyMatchScore('quant', 'Quick architectural notes');
  assert.ok(exact > partial);
});

run('ecosystem source matching resolves ADRs and Privacy Center', () => {
  const adrSources = matchPortfolioSources('Where are the ADR architecture tradeoffs?', '');
  assert.ok(adrSources.some((s) => s.href === '/decisions'));
  const privSources = matchPortfolioSources('What is your privacy consent policy?', '');
  assert.ok(privSources.some((s) => s.href === '/privacy'));
});

run('recommendations require both explicit approval and permissionGranted', () => {
  const sample: Recommendation[] = [
    {
      id: '1',
      name: 'No Permission',
      role: 'Mentor',
      relationship: 'Mentor',
      feedback: 'Approved but missing consent.',
      date: '2026-12-20',
      approved: true,
      permissionGranted: false
    },
    {
      id: '2',
      name: 'Not Approved',
      role: 'Professor',
      relationship: 'Professor',
      feedback: 'Consented but pending admin review.',
      date: '2026-12-21',
      approved: false,
      permissionGranted: true
    },
    {
      id: '3',
      name: 'Valid Entry',
      role: 'Collaborator',
      relationship: 'Project Collaborator',
      feedback: 'Verified feedback.',
      date: '2026-12-22',
      approved: true,
      permissionGranted: true
    }
  ];
  const visible = getApprovedRecommendations(sample);
  assert.equal(visible.length, 1);
  assert.equal(visible[0].id, '3');
});

run('verified metrics filter hides incomplete benchmark entries', () => {
  const sample: EngineeringMetric[] = [
    {
      id: 'incomplete',
      name: 'Latency',
      value: '12',
      unit: 'ms',
      measuredDate: '2026-12-20',
      method: '',
      projectSlug: 'quantpulse',
      projectName: 'QuantPulse',
      environment: 'Local'
    },
    {
      id: 'complete',
      name: 'Query latency',
      value: '18',
      unit: 'ms',
      measuredDate: '2026-12-20',
      method: 'k6 100 VU script',
      projectSlug: 'quantpulse',
      projectName: 'QuantPulse',
      environment: 'Node 22 / Local'
    }
  ];
  const valid = getValidMetrics(sample);
  assert.equal(valid.length, 1);
  assert.equal(valid[0].id, 'complete');
});

run('changelog returns published entries sorted newest first', () => {
  const list = getPublishedChangelog(changelogSeed);
  assert.ok(list.length >= 1);
  for (let i = 1; i < list.length; i++) {
    assert.ok(list[i - 1].date >= list[i].date);
  }
});

run('vCard escapes reserved characters safely', () => {
  assert.equal(escapeVCardValue('A; B, C\nD\\E'), 'A\\; B\\, C\\nD\\\\E');
  const vcf = buildVCardString({
    fullName: 'Eswar',
    roleTitle: 'Engineer; Builder',
    email: 'gounieswar09@gmail.com',
    websiteUrl: 'https://example.com',
    note: 'Line 1\nLine 2'
  });
  assert.ok(vcf.includes('BEGIN:VCARD'));
  assert.ok(vcf.includes('TITLE:Engineer\\; Builder'));
  assert.ok(vcf.includes('NOTE:Line 1\\nLine 2'));
  assert.ok(vcf.endsWith('END:VCARD'));
});

run('PORTFOLIO_SOURCES strictly excludes /vault and /admin from ASK ESWAR', () => {
  assert.equal(PORTFOLIO_SOURCES.some((s) => s.href.startsWith('/vault')), false);
  assert.equal(PORTFOLIO_SOURCES.some((s) => s.href.startsWith('/admin')), false);
  assert.equal(PORTFOLIO_SOURCES.some((s) => s.href === '/changelog'), true);
  assert.equal(PORTFOLIO_SOURCES.some((s) => s.href === '/card'), true);
});

console.log('\nAll validation, safety, gating, and source-matching checks passed.');
