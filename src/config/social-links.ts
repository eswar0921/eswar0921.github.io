export interface SocialLinksConfig {
  email: string;
  githubUsername: string; // Set your GitHub username (or VITE_GITHUB_USERNAME) to enable live public profile data
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string | null; // Optional external PDF path (e.g. '/resume/eswar-resume.pdf')
  contactEndpoint: string; // Optional Formspree / backend POST endpoint via VITE_CONTACT_ENDPOINT
}

const envGithubUser =
  (import.meta.env.VITE_GITHUB_USERNAME as string | undefined)?.trim() || '';
const envContactEndpoint =
  (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() || '';

export const socialLinks: SocialLinksConfig = {
  email: 'gounieswar09@gmail.com',
  githubUsername: envGithubUser,
  githubUrl: envGithubUser
    ? `https://github.com/${envGithubUser}`
    : 'https://github.com',
  linkedinUrl: 'https://www.linkedin.com',
  resumeUrl: null,
  contactEndpoint: envContactEndpoint
};
