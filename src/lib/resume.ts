import { personal } from '../config/personal';
import { projects } from '../config/projects';
import { skillCategories } from '../config/skills';
import { socialLinks } from '../config/social-links';

export function downloadResumeSummary(): void {
  if (socialLinks.resumeUrl) {
    const anchor = document.createElement('a');
    anchor.href = socialLinks.resumeUrl;
    anchor.download = 'ESWAR-Resume.pdf';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    return;
  }

  const lines: string[] = [
    `${personal.wordmark} — ${personal.tagline}`,
    personal.brandStatement,
    `Email: ${personal.email}`,
    '',
    'PROFILE',
    personal.aboutLead,
    ...personal.aboutParagraphs,
    '',
    'TECHNICAL CAPABILITIES',
    ...skillCategories.map((cat) => `${cat.title}: ${cat.skills.join(', ')}`),
    '',
    'SELECTED PROJECTS (Architecture & Development Studies)',
    ...projects.map(
      (p) =>
        `${p.number}. ${p.name} — ${p.category} [${p.status}]\n   ${p.shortDescription}\n   Stack: ${p.stack.join(', ')}`
    ),
    '',
    'NOTE',
    'Replace this generated summary by setting socialLinks.resumeUrl in src/config/social-links.ts to your PDF file inside public/resume/.'
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'ESWAR-Portfolio-Summary.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
