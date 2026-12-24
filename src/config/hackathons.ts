import type { EntryStatus } from './types';
import type { ArchitectureEdge, ArchitectureNode } from './projects';

export interface HackathonCaseStudy {
  slug: string;
  number: string;
  event: string;
  organizer: string;
  projectName: string;
  tagline: string;
  status: EntryStatus;
  team: string;
  problemStatement: string;
  concept: string;
  focusAreas: string[];
  stack: string[];
  contribution: string;
  collaboration: string;
  architectureSummary: string;
  architectureNodes: ArchitectureNode[];
  architectureEdges: ArchitectureEdge[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
  verifiedOutcomes: string;
  disclaimer: string;
}

export const hackathons: HackathonCaseStudy[] = [
  {
    slug: 'killchain-ai',
    number: '01',
    event: 'CyberForge',
    organizer: 'Mitigata',
    projectName: 'KILLCHAIN AI',
    tagline: 'Cyber attack path reconstruction and MITRE ATT&CK progression mapping.',
    status: 'Participated',
    team: 'Hackathon participant (verify full team roster before publishing)',
    problemStatement:
      'Security alerts frequently arrive as isolated log entries across hosts and time windows, making it hard for analysts to reconstruct the full progression of a multi-stage intrusion.',
    concept:
      'KILLCHAIN AI explores correlating raw security events into a structured attack graph — combining rule-based indicators with AI/ML detection signals and mapping stages to the MITRE ATT&CK framework.',
    focusAreas: [
      'Cyber attack path reconstruction',
      'Security event correlation',
      'MITRE ATT&CK mapping',
      'Hybrid rule-based and AI/ML detection',
      'Attack progression visualization',
      'Graph-based attack reconstruction'
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'NetworkX / Graph Modeling', 'MITRE ATT&CK'],
    contribution:
      'Editable field: document Eswar’s exact verified modules, commits, and architecture responsibilities during CyberForge.',
    collaboration:
      'Collaborative hackathon prototyping under time constraints focused on linking telemetry ingestion, correlation rules, and visual attack progression.',
    architectureSummary:
      'Security logs pass through a normalization parser, hit both deterministic rule checks and ML anomaly scoring, map onto MITRE ATT&CK tactics, and render as directed progression paths.',
    architectureNodes: [
      {
        id: 'logs',
        label: 'Security Events',
        layer: 'Telemetry',
        summary: 'Ingests heterogeneous host, network, and authentication alert events into a unified timeline.',
        technologies: ['Python', 'JSON Logs'],
        x: 100,
        y: 120
      },
      {
        id: 'rules',
        label: 'Rule Engine',
        layer: 'Detection',
        summary: 'Evaluates deterministic signatures and known adversarial event sequences.',
        technologies: ['Python Rules'],
        x: 310,
        y: 65
      },
      {
        id: 'ml',
        label: 'AI/ML Scoring',
        layer: 'Detection',
        summary: 'Flags anomalous behavior patterns complementing strict rule-based triggers.',
        technologies: ['Python', 'ML Concepts'],
        x: 310,
        y: 180
      },
      {
        id: 'mitre',
        label: 'MITRE Mapper',
        layer: 'Correlation',
        summary: 'Links correlated alerts into chronological tactics and techniques along a directed attack graph.',
        technologies: ['MITRE ATT&CK', 'Graph Model'],
        x: 530,
        y: 120
      },
      {
        id: 'viz',
        label: 'Path Visualizer',
        layer: 'Interface',
        summary: 'Surfaces attack progression chains so investigators can inspect lateral steps quickly.',
        technologies: ['React', 'TypeScript'],
        x: 740,
        y: 120
      }
    ],
    architectureEdges: [
      { from: 'logs', to: 'rules', label: 'Match' },
      { from: 'logs', to: 'ml', label: 'Score' },
      { from: 'rules', to: 'mitre', label: 'Correlate' },
      { from: 'ml', to: 'mitre', label: 'Enrich' },
      { from: 'mitre', to: 'viz', label: 'Graph' }
    ],
    githubUrl: null,
    liveDemoUrl: null,
    verifiedOutcomes:
      'Recorded as hackathon participation. Exact completion scope, repository links, and individual contributions should be verified and updated in src/config/hackathons.ts before making final claims.',
    disclaimer: 'No prizes, rankings, certificates, or finalist positions are claimed.'
  },
  {
    slug: 'factora-ai',
    number: '02',
    event: 'Global AI Hackathon',
    organizer: 'Geek Room',
    projectName: 'FACTORA AI',
    tagline: 'Intelligent AI answer verification gateway with claim extraction and freshness scoring.',
    status: 'In Progress',
    team: 'Team gobal hack',
    problemStatement:
      'Generative AI responses frequently blend accurate facts with outdated claims or unsupported statements — creating risk when users rely on unverified answers for time-sensitive questions.',
    concept:
      'FACTORA AI acts as a verification layer between model output and the end user: extracting atomic factual claims, comparing them against live web evidence, and computing an explicit information freshness perspective.',
    focusAreas: [
      'Detecting outdated or unsupported AI claims',
      'Claim extraction',
      'Real-time web research',
      'Evidence comparison',
      'Information freshness scoring',
      'AI answer verification'
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Search / Evidence Pipeline', 'LLM Integration'],
    contribution:
      'Editable field: document Eswar’s specific verified contributions within team gobal hack.',
    collaboration:
      'Built collaboratively with team gobal hack during the Geek Room Global AI Hackathon exploring trustworthy AI response layers.',
    architectureSummary:
      'A draft AI response enters the gateway, splits into discrete testable claims, queries real-time sources for corroborating or conflicting evidence, evaluates recency, and returns a grounded verification breakdown.',
    architectureNodes: [
      {
        id: 'draft',
        label: 'AI Response',
        layer: 'Input',
        summary: 'Receives raw generated text requiring factual and temporal verification.',
        technologies: ['REST API'],
        x: 100,
        y: 120
      },
      {
        id: 'extract',
        label: 'Claim Extractor',
        layer: 'Parsing',
        summary: 'Decomposes prose into atomic, independently checkable factual statements.',
        technologies: ['Python', 'NLP / LLM'],
        x: 300,
        y: 120
      },
      {
        id: 'research',
        label: 'Live Web Search',
        layer: 'Evidence',
        summary: 'Retrieves current external references and publication timestamps for each extracted claim.',
        technologies: ['Web Retrieval'],
        x: 520,
        y: 65
      },
      {
        id: 'compare',
        label: 'Freshness & Compare',
        layer: 'Scoring',
        summary: 'Compares claim semantics against retrieved evidence and flags stale or unsupported points.',
        technologies: ['FastAPI', 'Python'],
        x: 520,
        y: 180
      },
      {
        id: 'report',
        label: 'Verified Output',
        layer: 'Interface',
        summary: 'Displays claim-by-claim status, evidence snippets, and recency notes transparently.',
        technologies: ['React', 'TypeScript'],
        x: 740,
        y: 120
      }
    ],
    architectureEdges: [
      { from: 'draft', to: 'extract', label: 'Split' },
      { from: 'extract', to: 'research', label: 'Query' },
      { from: 'extract', to: 'compare', label: 'Claims' },
      { from: 'research', to: 'compare', label: 'Sources' },
      { from: 'compare', to: 'report', label: 'Report' }
    ],
    githubUrl: null,
    liveDemoUrl: null,
    verifiedOutcomes:
      'Project concept and verification pipeline design documented honestly. Add confirmed repo URL, deployed demo link, and exact benchmark results only once verified.',
    disclaimer: 'No fabricated accuracy scores, awards, or rankings are claimed.'
  },
  {
    slug: 'disha-ai',
    number: '03',
    event: 'GAVS Hackathon — Tech4Bharat',
    organizer: 'GAVS / Tech4Bharat',
    projectName: 'DISHA AI',
    tagline: 'Digital Intelligent Skill & Hiring Assistant for rural youth career navigation.',
    status: 'Idea Submitted',
    team: 'Eswar and Pragathi',
    problemStatement:
      'Rural Youth Jobs — Problem 8.2: Many capable young learners in rural regions lack clear guidance connecting their existing abilities to attainable skills, training pathways, and relevant employment opportunities.',
    concept:
      'DISHA AI proposes an agentic career navigation assistant that discovers user strengths, maps actionable skill gaps, recommends accessible learning paths, and surfaces matching employment opportunities.',
    focusAreas: [
      'Agentic AI career navigation',
      'Skill discovery',
      'Career guidance',
      'Employment opportunities',
      'Rural youth empowerment'
    ],
    stack: ['Agentic AI Workflows', 'Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL'],
    contribution:
      'Joint ideation, problem decomposition, and solution framing alongside teammate Pragathi for Tech4Bharat Problem 8.2.',
    collaboration:
      'Two-member team (Eswar and Pragathi) aligning practical career discovery workflows with accessible digital guidance.',
    architectureSummary:
      'A guided learner profile feeds a skill-mapping agent that compares current strengths against realistic opportunity pathways, translating gaps into step-by-step recommendations.',
    architectureNodes: [
      {
        id: 'profile',
        label: 'Learner Input',
        layer: 'Onboarding',
        summary: 'Captures educational context, interests, location constraints, and current skills simply.',
        technologies: ['React', 'Accessible UI'],
        x: 100,
        y: 120
      },
      {
        id: 'agent',
        label: 'Career Agent',
        layer: 'Reasoning',
        summary: 'Structures personalized exploration across feasible skill tracks and adjacent roles.',
        technologies: ['Agentic AI', 'Python'],
        x: 310,
        y: 120
      },
      {
        id: 'skills',
        label: 'Skill Pathways',
        layer: 'Mapping',
        summary: 'Identifies practical training steps bridging current abilities with role requirements.',
        technologies: ['PostgreSQL'],
        x: 530,
        y: 65
      },
      {
        id: 'jobs',
        label: 'Opportunities',
        layer: 'Matching',
        summary: 'Aligns recommended tracks with realistic regional and remote employment openings.',
        technologies: ['FastAPI'],
        x: 530,
        y: 180
      },
      {
        id: 'guide',
        label: 'Guided Roadmap',
        layer: 'Interface',
        summary: 'Presents clear, encouraging next steps without overwhelming jargon.',
        technologies: ['React', 'TypeScript'],
        x: 740,
        y: 120
      }
    ],
    architectureEdges: [
      { from: 'profile', to: 'agent', label: 'Context' },
      { from: 'agent', to: 'skills', label: 'Gaps' },
      { from: 'agent', to: 'jobs', label: 'Fit' },
      { from: 'skills', to: 'guide', label: 'Plan' },
      { from: 'jobs', to: 'guide', label: 'Roles' }
    ],
    githubUrl: null,
    liveDemoUrl: null,
    verifiedOutcomes:
      'Registration and idea submitted for Rural Youth Jobs — Problem 8.2. Displayed accurately as Idea Submitted unless further build/round evidence is added.',
    disclaimer: 'No unverified shortlist, prize, or deployment claims are listed.'
  },
  {
    slug: 'deployfest',
    number: '04',
    event: 'DeployFest',
    organizer: 'Google Cloud + GenAI Hackathon',
    projectName: 'Cloud & GenAI Track',
    tagline: 'Preparation focused on Google Cloud deployment and generative AI application craft.',
    status: 'Preparing',
    team: 'Preparation stage (confirm team & project once finalized)',
    problemStatement:
      'Building reliable generative AI applications requires moving smoothly from local notebooks to reproducible cloud services, clear configuration boundaries, and observable deployments.',
    concept:
      'Currently tracked as preparation and skill-building across Google Cloud fundamentals, GenAI prototyping patterns, and resilient full-stack deployment.',
    focusAreas: [
      'Google Cloud',
      'Generative AI',
      'Cloud deployment',
      'AI-powered application development'
    ],
    stack: ['Google Cloud', 'Generative AI', 'Docker', 'FastAPI', 'React', 'TypeScript'],
    contribution:
      'Pre-event architecture preparation, deployment checklist setup, and prototyping readiness.',
    collaboration:
      'Pending confirmed team registration and final hackathon problem selection.',
    architectureSummary:
      'Baseline cloud reference layout separating containerized API services, managed secrets/configuration, generative AI endpoints, and a static-first web client.',
    architectureNodes: [
      {
        id: 'client',
        label: 'Web Frontend',
        layer: 'Interface',
        summary: 'Responsive React client consuming typed HTTPS service endpoints.',
        technologies: ['React', 'TypeScript'],
        x: 100,
        y: 120
      },
      {
        id: 'api',
        label: 'Container API',
        layer: 'Compute',
        summary: 'Dockerized Python/FastAPI service structured for stateless horizontal scaling.',
        technologies: ['Docker', 'FastAPI'],
        x: 310,
        y: 120
      },
      {
        id: 'genai',
        label: 'GenAI Service',
        layer: 'Intelligence',
        summary: 'Server-side model calls guarded by input validation and clear error states.',
        technologies: ['Generative AI'],
        x: 530,
        y: 120
      },
      {
        id: 'cloud',
        label: 'Cloud Deploy',
        layer: 'Infrastructure',
        summary: 'Environment configuration, health checks, and repeatable container releases.',
        technologies: ['Google Cloud'],
        x: 740,
        y: 120
      }
    ],
    architectureEdges: [
      { from: 'client', to: 'api', label: 'HTTPS' },
      { from: 'api', to: 'genai', label: 'Prompt' },
      { from: 'api', to: 'cloud', label: 'Deploy' }
    ],
    githubUrl: null,
    liveDemoUrl: null,
    verifiedOutcomes:
      'Shown accurately as preparation only until participation, project submission, and outputs are verified.',
    disclaimer: 'No completed participation, award, or deployment claims are listed.'
  }
];
