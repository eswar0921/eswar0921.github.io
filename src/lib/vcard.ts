export interface VCardProfile {
  fullName: string;
  roleTitle: string;
  email: string;
  websiteUrl: string;
  note: string;
  linkedinUrl?: string;
  githubUrl?: string;
}

export function escapeVCardValue(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

export function buildVCardString(profile: VCardProfile): string {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${escapeVCardValue(profile.fullName)}`,
    `N:${escapeVCardValue(profile.fullName)};;;;`,
    `TITLE:${escapeVCardValue(profile.roleTitle)}`,
    `EMAIL;TYPE=INTERNET:${escapeVCardValue(profile.email)}`,
    `URL:${escapeVCardValue(profile.websiteUrl)}`,
    `NOTE:${escapeVCardValue(profile.note)}`
  ];

  if (profile.linkedinUrl) {
    lines.push(`X-SOCIALPROFILE;TYPE=linkedin:${escapeVCardValue(profile.linkedinUrl)}`);
  }
  if (profile.githubUrl) {
    lines.push(`X-SOCIALPROFILE;TYPE=github:${escapeVCardValue(profile.githubUrl)}`);
  }

  lines.push('END:VCARD');
  return lines.join('\r\n');
}
