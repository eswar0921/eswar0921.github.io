import type { EntryStatus } from './types';

export type ExperienceCategory =
  | 'Technical Experience'
  | 'Independent Projects'
  | 'Hackathon Experience'
  | 'Financial Markets'
  | 'Entrepreneurial Interests';

export interface ExperienceEntry {
  id: string;
  category: ExperienceCategory;
  period: string;
  title: string;
  summary: string;
  focusAreas: string[];
  status: EntryStatus;
  editableNote?: string;
}

export const experienceCategories: Array<'All' | ExperienceCategory> = [
  'All',
  'Technical Experience',
  'Independent Projects',
  'Hackathon Experience',
  'Financial Markets',
  'Entrepreneurial Interests'
];

// Honest timeline grounded strictly in stated academic, builder, hackathon, market, and venture directions.
// Zero invented employers, job titles, internships, or employment dates.
export const experienceEntries: ExperienceEntry[] = [
  {
    id: 'cse-education',
    category: 'Technical Experience',
    period: 'Foundation',
    title: 'Computer Science & Engineering Studies',
    summary:
      'Building core grounding in algorithms, data structures, relational databases, operating systems, computer networks, and structured software engineering.',
    focusAreas: ['CS Fundamentals', 'Python', 'Java', 'SQL'],
    status: 'In Progress',
    editableNote: 'Add your institution name, degree title, and confirmed years in src/config/experience.ts.'
  },
  {
    id: 'fullstack-cloud',
    category: 'Technical Experience',
    period: 'Engineering Track',
    title: 'Full-Stack, Cloud & Intelligent Systems Practice',
    summary:
      'Designing end-to-end web services, REST APIs, typed React frontends, container workflows, and applied AI/ML experiments grounded in reproducible engineering.',
    focusAreas: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Docker'],
    status: 'In Progress'
  },
  {
    id: 'cybersecurity-systems',
    category: 'Technical Experience',
    period: 'Security Focus',
    title: 'Cybersecurity & Attack-Path Analysis Exploration',
    summary:
      'Studying event correlation, MITRE ATT&CK taxonomy, hybrid rule-based and ML anomaly detection, and graph-structured threat reconstruction.',
    focusAreas: ['Cybersecurity', 'MITRE ATT&CK', 'Graph Analysis', 'AI/ML Detection'],
    status: 'In Progress'
  },
  {
    id: 'flagship-builds',
    category: 'Independent Projects',
    period: 'Ongoing Builds',
    title: 'Five Flagship System Studies',
    summary:
      'Independently architecting QuantPulse, NeuralOps, CodeAtlas, DataMesh, and SyncSpace — exploring market microstructure, AI evaluation, code intelligence, data pipelines, and CRDT collaboration.',
    focusAreas: ['System Design', 'Data Engineering', 'AI Evaluation', 'Local-First'],
    status: 'In Progress'
  },
  {
    id: 'cyberforge',
    category: 'Hackathon Experience',
    period: 'Hackathon',
    title: 'CyberForge — Mitigata (KILLCHAIN AI)',
    summary:
      'Participated in a cybersecurity-focused hackathon building around attack path reconstruction, event correlation, and MITRE ATT&CK progression mapping.',
    focusAreas: ['KILLCHAIN AI', 'Security Graphs', 'Collaborative Build'],
    status: 'Participated'
  },
  {
    id: 'global-ai-hack',
    category: 'Hackathon Experience',
    period: 'Hackathon',
    title: 'Global AI Hackathon — Geek Room (FACTORA AI)',
    summary:
      'Collaborated as team "gobal hack" on FACTORA AI, an intelligent answer verification gateway focused on claim extraction, live evidence checks, and freshness scoring.',
    focusAreas: ['Claim Verification', 'Live Research', 'Freshness Scoring'],
    status: 'In Progress'
  },
  {
    id: 'gavs-tech4bharat',
    category: 'Hackathon Experience',
    period: 'Hackathon Submission',
    title: 'GAVS Hackathon — Tech4Bharat (DISHA AI)',
    summary:
      'Submitted concept with Pragathi for Rural Youth Jobs — Problem 8.2: an agentic AI career navigation and skill-discovery assistant.',
    focusAreas: ['Agentic AI', 'Career Navigation', 'Rural Youth Jobs'],
    status: 'Idea Submitted'
  },
  {
    id: 'deployfest',
    category: 'Hackathon Experience',
    period: 'Preparation',
    title: 'DeployFest — Google Cloud + GenAI Hackathon',
    summary:
      'Preparing cloud-native deployment and generative AI prototyping foundations ahead of verified event participation.',
    focusAreas: ['Google Cloud', 'Generative AI', 'Cloud Deployment'],
    status: 'Preparing'
  },
  {
    id: 'markets-active',
    category: 'Financial Markets',
    period: 'Independent Study',
    title: 'Active Market Research & Independent Trading',
    summary:
      'Studying Forex (including XAUUSD research and scalping structure), Indian equity markets, and cryptocurrency through market structure, liquidity, volatility, and disciplined risk management.',
    focusAreas: ['Forex', 'XAUUSD', 'Indian Equities', 'Cryptocurrency'],
    status: 'In Progress'
  },
  {
    id: 'venture-exploration',
    category: 'Entrepreneurial Interests',
    period: 'Long-Term Horizon',
    title: 'Startups, Business Fundamentals & Future Investing',
    summary:
      'Learning revenue models, unit economics, market sizing, and founder-market fit with the long-term ambition to build sustainable ventures and eventually invest in promising early-stage teams.',
    focusAreas: ['Startups', 'SaaS & FinTech', 'Valuation Fundamentals'],
    status: 'Future Goal'
  }
];
