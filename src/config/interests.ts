export interface InterestNode {
  id: string;
  label: string;
  cluster: 'Engineering' | 'Markets' | 'Ventures';
  description: string;
  relatedLink?: { label: string; to: string };
  related: string[];
  x: number;
  y: number;
}

export const interestNodes: InterestNode[] = [
  {
    id: 'ai-ml',
    label: 'AI & Machine Learning',
    cluster: 'Engineering',
    description: 'Exploring evaluation loops, retrieval pipelines, and grounded applied intelligence.',
    relatedLink: { label: 'NeuralOps', to: '/projects/neuralops' },
    related: ['agents', 'software-eng', 'quant'],
    x: 195,
    y: 72
  },
  {
    id: 'software-eng',
    label: 'Software Engineering',
    cluster: 'Engineering',
    description: 'Architecting clear, maintainable systems that stay reliable under real constraints.',
    relatedLink: { label: 'CodeAtlas', to: '/projects/codeatlas' },
    related: ['fullstack', 'cloud', 'ai-ml'],
    x: 345,
    y: 118
  },
  {
    id: 'fullstack',
    label: 'Full-Stack Development',
    cluster: 'Engineering',
    description: 'Connecting typed APIs, relational data layers, and restrained responsive interfaces.',
    relatedLink: { label: 'SyncSpace', to: '/projects/syncspace' },
    related: ['software-eng', 'product-design', 'cloud'],
    x: 205,
    y: 185
  },
  {
    id: 'cybersecurity',
    label: 'Cybersecurity',
    cluster: 'Engineering',
    description: 'Reconstructing attack progressions, correlating security events, and defending systems.',
    relatedLink: { label: 'KILLCHAIN AI', to: '/hackathons/killchain-ai' },
    related: ['software-eng', 'cloud', 'agents'],
    x: 108,
    y: 120
  },
  {
    id: 'cloud',
    label: 'Cloud Computing',
    cluster: 'Engineering',
    description: 'Containerized deployments, reliable infrastructure, and scalable API foundations.',
    relatedLink: { label: 'DeployFest', to: '/hackathons/deployfest' },
    related: ['software-eng', 'fullstack', 'cybersecurity'],
    x: 140,
    y: 268
  },
  {
    id: 'agents',
    label: 'Automation & AI Agents',
    cluster: 'Engineering',
    description: 'Building structured workflows where tools, reasoning, and verification work together.',
    relatedLink: { label: 'DISHA AI', to: '/hackathons/disha-ai' },
    related: ['ai-ml', 'cybersecurity', 'startups'],
    x: 300,
    y: 44
  },
  {
    id: 'product-design',
    label: 'Product Design',
    cluster: 'Ventures',
    description: 'Translating technical capability into quiet, intuitive, purposeful digital craft.',
    relatedLink: { label: 'SyncSpace', to: '/projects/syncspace' },
    related: ['fullstack', 'entrepreneurship', 'strategy'],
    x: 325,
    y: 265
  },
  {
    id: 'quant',
    label: 'Quantitative Finance',
    cluster: 'Markets',
    description: 'Studying order-flow structure, reproducible backtesting, and probabilistic risk.',
    relatedLink: { label: 'QuantPulse', to: '/projects/quantpulse' },
    related: ['algo-trading', 'forex', 'ai-ml'],
    x: 505,
    y: 65
  },
  {
    id: 'algo-trading',
    label: 'Algorithmic Trading',
    cluster: 'Markets',
    description: 'Turning rule-based market hypotheses into testable, bias-free execution research.',
    relatedLink: { label: 'QuantPulse', to: '/projects/quantpulse' },
    related: ['quant', 'forex', 'software-eng'],
    x: 645,
    y: 55
  },
  {
    id: 'forex',
    label: 'Forex Trading',
    cluster: 'Markets',
    description: 'Analyzing currency liquidity, XAUUSD behavior, volatility, and trading discipline.',
    relatedLink: { label: 'Markets section', to: '/#markets' },
    related: ['quant', 'indian-stocks', 'crypto'],
    x: 785,
    y: 95
  },
  {
    id: 'indian-stocks',
    label: 'Indian Stock Markets',
    cluster: 'Markets',
    description: 'Learning equity research, market trends, and capital management over the long term.',
    relatedLink: { label: 'Markets section', to: '/#markets' },
    related: ['forex', 'investment-research', 'crypto'],
    x: 760,
    y: 198
  },
  {
    id: 'crypto',
    label: 'Cryptocurrency',
    cluster: 'Markets',
    description: 'Observing digital asset volatility, 24/7 liquidity regimes, and fintech infrastructure.',
    relatedLink: { label: 'Markets section', to: '/#markets' },
    related: ['forex', 'indian-stocks', 'algo-trading'],
    x: 840,
    y: 155
  },
  {
    id: 'entrepreneurship',
    label: 'Entrepreneurship',
    cluster: 'Ventures',
    description: 'Exploring how ideas mature into resilient products and sustainable businesses.',
    relatedLink: { label: 'Ventures section', to: '/#ventures' },
    related: ['startups', 'strategy', 'product-design'],
    x: 470,
    y: 235
  },
  {
    id: 'startups',
    label: 'Startup Ecosystems',
    cluster: 'Ventures',
    description: 'Following how early-stage teams identify sharp problems and earn distribution.',
    relatedLink: { label: 'Ventures section', to: '/#ventures' },
    related: ['entrepreneurship', 'agents', 'investment-research'],
    x: 495,
    y: 150
  },
  {
    id: 'strategy',
    label: 'Business Strategy',
    cluster: 'Ventures',
    description: 'Studying pricing power, competitive moats, unit economics, and market positioning.',
    relatedLink: { label: 'Ventures section', to: '/#ventures' },
    related: ['entrepreneurship', 'investment-research', 'product-design'],
    x: 525,
    y: 310
  },
  {
    id: 'investment-research',
    label: 'Investment Research',
    cluster: 'Ventures',
    description: 'Developing analytical rigor to evaluate enduring companies and future opportunities.',
    relatedLink: { label: 'Ventures section', to: '/#ventures' },
    related: ['indian-stocks', 'strategy', 'startups'],
    x: 685,
    y: 295
  }
];
