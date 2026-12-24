export interface JourneyEntry {
  period: string;
  phase: string;
  title: string;
  description: string;
  editable?: boolean;
}

export const journeyEntries: JourneyEntry[] = [
  {
    period: 'Foundations',
    phase: 'Technical Learning',
    title: 'Core Computer Science & Programming',
    description:
      'Built strong fundamentals in Python, Java, SQL, data structures, and relational modeling — treating readability and problem decomposition as first principles.'
  },
  {
    period: 'Full-Stack Craft',
    phase: 'Engineering Practice',
    title: 'End-to-End Web Architecture',
    description:
      'Expanded from backend APIs with FastAPI, PostgreSQL, and Redis into modern React and TypeScript interfaces designed with restraint, accessibility, and speed.'
  },
  {
    period: 'AI & Data Systems',
    phase: 'Applied Exploration',
    title: 'Intelligent & Data-Driven Pipelines',
    description:
      'Focused energy on machine learning workflows, structured evaluation loops, vector retrieval, and reproducible data processing architectures.'
  },
  {
    period: 'Current Chapter',
    phase: 'Project Portfolio',
    title: 'Five Flagship System Studies',
    description:
      'Actively designing and building QuantPulse, NeuralOps, CodeAtlas, DataMesh, and SyncSpace to explore market data, AI observability, code intelligence, data pipelines, and real-time collaboration.'
  },
  {
    period: 'Editable Entry',
    phase: 'Education & Experience',
    title: 'Academic Background & Milestones',
    description:
      'Update this entry in src/config/journey.ts with your degree, institution, hackathons, internships, or verified engineering milestones.',
    editable: true
  },
  {
    period: 'Next Horizon',
    phase: 'Future Direction',
    title: 'Engineering Impact at Scale',
    description:
      'Seeking collaborative opportunities to ship reliable software systems, practical AI products, and thoughtful developer tools.'
  }
];
