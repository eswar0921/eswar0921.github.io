export type AchievementCategory =
  | 'Verified'
  | 'Certification'
  | 'Completed Project'
  | 'Hackathon Milestone'
  | 'Education'
  | 'System Architecture'
  | 'Interactive Craft'
  | 'Open Slot';

export interface AchievementItem {
  index: string;
  category: AchievementCategory;
  dateLabel: string;
  title: string;
  detail: string;
  status: string;
  evidenceUrl?: string | null;
}

// Verified milestones ledger — zero fabricated awards, diplomas, or certificates.
export const achievements: AchievementItem[] = [
  {
    index: '01',
    category: 'Completed Project',
    dateLabel: 'Live Build',
    title: 'ESWAR Personal Digital Ecosystem & 3D Portfolio',
    detail:
      'Built a full-stack portfolio and digital ecosystem featuring procedural Three.js geometry, Express API routes (/api/ask-eswar, /api/contact), Zod validation, safe Markdown rendering, and WCAG-oriented navigation.',
    status: 'Verified live build',
    evidenceUrl: '/'
  },
  {
    index: '02',
    category: 'System Architecture',
    dateLabel: 'Portfolio Archive',
    title: 'Five End-to-End Platform Blueprints & Six ADRs',
    detail:
      'Documented architecture diagrams, engineering decision records, explicit tradeoffs, and testing strategies across QuantPulse, NeuralOps, CodeAtlas, DataMesh, and SyncSpace.',
    status: 'Verified archive',
    evidenceUrl: '/decisions'
  },
  {
    index: '03',
    category: 'Hackathon Milestone',
    dateLabel: 'Verified Entry',
    title: 'Multi-Hackathon Collaborative Prototyping',
    detail:
      'Recorded participation and submissions accurately across CyberForge (KILLCHAIN AI), Global AI Hackathon (FACTORA AI with team gobal hack), and GAVS Tech4Bharat (DISHA AI with Pragathi). No unverified prizes claimed.',
    status: 'Documented',
    evidenceUrl: '/opportunities'
  },
  {
    index: '04',
    category: 'Education',
    dateLabel: 'Editable Slot',
    title: 'Computer Science & Engineering Education',
    detail:
      'Add verified institution, degree details, coursework highlights, and graduation timeline in src/config/achievements.ts.',
    status: 'Editable',
    evidenceUrl: null
  },
  {
    index: '05',
    category: 'Certification',
    dateLabel: 'Open Slot',
    title: 'Verified Certifications & External Evidence',
    detail:
      'Reserved exclusively for confirmed certificates and official credential links — intentionally free of placeholder claims.',
    status: 'Open slot',
    evidenceUrl: null
  }
];
