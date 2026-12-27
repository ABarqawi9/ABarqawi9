import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Short label for the project picker on the homepage. */
      short: z.string().max(16),
      summary: z.string(),
      /** The one thing a visitor should remember. */
      finding: z.string(),
      kind: z.string(),
      tech: z.array(z.string()).min(1),
      order: z.number().int(),
      draft: z.boolean().default(false),
      repo: z.url(),
      demo: z.url().optional(),
      /** Arrangement of the dots. See src/lib/formations.ts. */
      formation: z.enum(['happiness', 'airlines', 'todo', 'deck', 'stack']),
      caption: z.string(),
      figure: z.object({ src: image(), alt: z.string(), caption: z.string() }).optional(),
      bars: z.object({ title: z.string(), max: z.number(), items: z.array(z.object({ label: z.string(), value: z.number() })) }).optional(),
    }),
});

const experience = defineCollection({
  loader: file('src/data/experience.json'),
  schema: z.object({
    order: z.number().int(),
    role: z.string(),
    organisation: z.string(),
    note: z.string().optional(),
    place: z.string(),
    start: z.string().regex(/^\d{4}-\d{2}$/),
    end: z.string().regex(/^\d{4}-\d{2}$/).nullable(),
    points: z.array(z.string()).min(1),
  }),
});

export const collections = { projects, experience };
