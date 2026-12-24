export interface CollaborationEntry {
  id: string;
  event: string;
  team: string;
  project: string;
  roleScope: string;
  howWeWorked: string;
  outcome: string;
  link: string;
  status: string;
}

// Strictly grounded in verified hackathon collaboration context — zero invented leadership titles or management claims.
export const collaborationEntries: CollaborationEntry[] = [
  {
    id: 'collab-global-ai',
    event: 'Global AI Hackathon · Geek Room',
    team: 'Team gobal hack',
    project: 'FACTORA AI',
    roleScope: 'Collaborative product framing, verification pipeline architecture & engineering contribution (verify exact task split before publishing).',
    howWeWorked:
      'Coordinated across problem decomposition, claim-extraction flow design, evidence retrieval framing, and transparent verification UI concepts.',
    outcome:
      'In progress as a documented team prototype concept exploring trustworthy AI responses.',
    link: '/hackathons/factora-ai',
    status: 'In Progress'
  },
  {
    id: 'collab-gavs',
    event: 'GAVS Hackathon · Tech4Bharat',
    team: 'Eswar & Pragathi',
    project: 'DISHA AI',
    roleScope: 'Joint ideation, Rural Youth Jobs Problem 8.2 scoping, and agentic career-navigation system concept.',
    howWeWorked:
      'Worked as a two-person team aligning realistic learner onboarding, skill-gap discovery, and accessible opportunity matching.',
    outcome:
      'Registration and structured idea submitted honestly for Tech4Bharat Problem 8.2.',
    link: '/hackathons/disha-ai',
    status: 'Idea Submitted'
  },
  {
    id: 'collab-cyberforge',
    event: 'CyberForge · Mitigata',
    team: 'Hackathon Participation',
    project: 'KILLCHAIN AI',
    roleScope: 'Hackathon participant exploring attack-path reconstruction and MITRE ATT&CK progression concepts (update exact verified contributions in config).',
    howWeWorked:
      'Prototyped under event time pressure connecting security telemetry normalization, hybrid detection rules, and graph visualization ideas.',
    outcome:
      'Documented participation — no unverified rankings, prizes, or individual lead titles claimed.',
    link: '/hackathons/killchain-ai',
    status: 'Participated'
  }
];
