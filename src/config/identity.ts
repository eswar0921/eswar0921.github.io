export interface IdentityDimension {
  index: string;
  title: string;
  role: string;
  description: string;
  target: string;
}

export const identityDimensions: IdentityDimension[] = [
  {
    index: '01',
    title: 'THE ENGINEER',
    role: 'Foundation',
    description: 'Building software, intelligent systems and practical solutions.',
    target: 'projects'
  },
  {
    index: '02',
    title: 'THE TRADER',
    role: 'Observation',
    description: 'Studying financial markets, probability, risk and price behaviour.',
    target: 'markets'
  },
  {
    index: '03',
    title: 'THE BUILDER',
    role: 'Momentum',
    description: 'Experimenting with ideas, developing products and solving real problems.',
    target: 'hackathons'
  },
  {
    index: '04',
    title: 'THE FUTURE INVESTOR',
    role: 'Direction',
    description: 'Learning to recognize business opportunities and support meaningful innovation.',
    target: 'ventures'
  }
];
