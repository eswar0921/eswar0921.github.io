import { z } from 'zod';

export const contactCategories = [
  'Job Opportunities',
  'Technical Collaboration',
  'Hackathons',
  'Startup Discussions',
  'Research Collaboration',
  'Product Ideas',
  'General Contact'
] as const;

export type ContactCategory = (typeof contactCategories)[number];

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(100, 'Name must be 100 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(140, 'Email address is too long.'),
  category: z.enum(contactCategories).default('General Contact'),
  subject: z
    .string()
    .trim()
    .min(3, 'Please add a short subject line.')
    .max(160, 'Subject must be 160 characters or fewer.'),
  message: z
    .string()
    .trim()
    .min(12, 'Please share a brief message (at least 12 characters).')
    .max(3000, 'Message must be 3,000 characters or fewer.'),
  website: z.string().max(200).optional() // Honeypot anti-spam field
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const askEswarRequestSchema = z.object({
  question: z
    .string()
    .trim()
    .min(2, 'Please enter a question (at least 2 characters).')
    .max(600, 'Please keep your question under 600 characters.'),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().trim().min(1).max(800)
      })
    )
    .max(8)
    .optional()
});

export type AskEswarRequest = z.infer<typeof askEswarRequestSchema>;

export const journalEditorSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/, 'Slug must contain only lowercase letters, numbers, and hyphens.'),
  title: z.string().trim().min(4).max(160),
  category: z.enum([
    'Architecture',
    'AI & ML',
    'Engineering Concepts',
    'Project Notes',
    'Editorial Guide'
  ]),
  excerpt: z.string().trim().min(10).max(400),
  tags: z.array(z.string().trim().min(1).max(32)).max(8),
  markdown: z.string().trim().min(10).max(12000),
  published: z.boolean()
});
