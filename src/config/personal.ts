export interface PersonalConfig {
  name: string;
  wordmark: string;
  tagline: string;
  brandStatement: string;
  heroHeadlineLine1: string;
  heroHeadlineLine2: string;
  heroSubcopy: string;
  email: string;
  location: string;
  aboutHeading: string;
  aboutLead: string;
  aboutParagraphs: string[];
  philosophyStatements: {
    index: string;
    title: string;
    detail: string;
  }[];
  interests: string[];
  professionalDirection: string;
  contactHeadline: string;
  contactSubcopy: string;
  footerLine: string;
}

export const personal: PersonalConfig = {
  name: 'Eswar',
  wordmark: 'ESWAR',
  tagline: 'A Study in Digital Craft',
  brandStatement: 'Building ideas into intelligent systems.',
  heroHeadlineLine1: 'Building ideas into',
  heroHeadlineLine2: 'intelligent systems.',
  heroSubcopy:
    'I create software, explore intelligent technologies, and engineer meaningful digital experiences.',
  email: 'gounieswar09@gmail.com',
  location: 'Available for remote & collaborative engineering',
  aboutHeading: 'Curiosity creates. Engineering makes it real.',
  aboutLead:
    'I am Eswar — a developer drawn to the intersection of software architecture, applied machine learning, and restrained digital craft.',
  aboutParagraphs: [
    'My work begins with understanding how a system actually behaves under real constraints: how data moves, where complexity hides, and which abstractions hold up when requirements evolve.',
    'Rather than chasing surface polish alone, I build full-stack and data-intensive products end to end — pairing reliable backend services and structured storage with quiet, responsive interfaces.',
    'Every project in this archive is an ongoing study in turning open-ended technical curiosity into tangible, inspectable software.'
  ],
  philosophyStatements: [
    {
      index: '01',
      title: 'Clarity before cleverness',
      detail:
        'Good systems remain readable six months later. Explicit data contracts, narrow boundaries, and observable failure modes matter more than fragile novelty.'
    },
    {
      index: '02',
      title: 'End-to-end ownership',
      detail:
        'From schema design and API throughput to interaction latency and typography, technical quality emerges when every layer speaks the same language.'
    },
    {
      index: '03',
      title: 'Measured intelligence',
      detail:
        'Machine learning and AI components belong inside disciplined engineering loops — evaluated, traceable, and grounded in verifiable system behavior.'
    }
  ],
  interests: [
    'Software engineering',
    'Artificial intelligence',
    'Machine learning',
    'Full-stack development',
    'Data-driven systems',
    'Practical product engineering'
  ],
  professionalDirection:
    'Focused on software engineering, AI systems, and data infrastructure roles where careful architecture and thoughtful product execution converge.',
  contactHeadline: 'Have something interesting in mind?',
  contactSubcopy:
    "Let's connect, exchange ideas, and build something meaningful.",
  footerLine: 'Designed with intention. Built with engineering.'
};
