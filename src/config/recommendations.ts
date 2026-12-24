export interface Recommendation {
  id: string;
  name: string;
  role: string;
  organization?: string;
  relationship:
    | 'Professor'
    | 'Hackathon Teammate'
    | 'Project Collaborator'
    | 'Developer'
    | 'Mentor'
    | 'Project User';
  feedback: string;
  date: string;
  linkedinUrl?: string;
  avatarUrl?: string;
  sourceUrl?: string;
  approved: boolean;
  permissionGranted: boolean;
}

// Intentionally empty by default: never fabricate testimonials, endorsements, or identities.
// Only entries explicitly marked with both `approved: true` and `permissionGranted: true`
// will ever be rendered publicly.
export const recommendationsSeed: Recommendation[] = [];

export function getApprovedRecommendations(list: Recommendation[]): Recommendation[] {
  return list.filter(
    (item) =>
      item.approved === true &&
      item.permissionGranted === true &&
      item.name.trim().length > 0 &&
      item.feedback.trim().length > 0
  );
}
