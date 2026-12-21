import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse as parseYaml } from 'yaml';

// Every collection is plain Markdown (or YAML for the games log).
// `draft: true` hides an entry from the built site; it still shows in `npm run dev`.
// `sample: true` marks example entries that only exist to show the format.

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    // research and course projects go on /projects; explorations (things built to learn something) on /fun.
    group: z.enum(['research', 'course', 'exploration']).default('course'),
    // For course projects: the course, e.g. 'AI3603 Computer Vision'.
    course: z.string().optional(),
    // Instructor for a course project, mentors for research.
    people: z.string().optional(),
    // Shown on the project list and the project page, e.g. 'Solo', 'Team of 3, I built the model'.
    role: z.string().optional(),
    period: z.coerce.string().optional(),
    tools: z.array(z.string()).default([]),
    repo: z.string().url().optional(),
    demo: z.string().url().optional(),
    report: z.string().optional(),
    // Lower numbers come first on /projects.
    order: z.number().default(100),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    // Notes to yourself. Shown in dev only, never on the built site.
    todo: z.array(z.string()).default([]),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    sample: z.boolean().default(false),
  }),
});

const puzzles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/puzzles' }),
  schema: z.object({
    title: z.string(),
    added: z.coerce.date(),
    difficulty: z.enum(['easy', 'medium', 'hard']),
    tags: z.array(z.string()).default([]),
    // Optional: lets visitors check an answer before opening the solution.
    // Numbers and fractions ("3/4") are compared as numbers; anything else as text.
    answer: z.union([z.string(), z.number()]).optional(),
    source: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const seat = z.enum(['N', 'E', 'S', 'W']);
const bridge = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/bridge' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    event: z.string().optional(),
    // PBN deal string: first seat, then four hands clockwise, suits ♠.♥.♦.♣, T for ten, - for unknown.
    deal: z.string(),
    dealer: seat,
    vul: z.enum(['None', 'NS', 'EW', 'All']).default('None'),
    // Calls separated by spaces, starting with the dealer: 1NT P 3NT AP
    auction: z.string().optional(),
    contract: z.string().optional(),
    declarer: seat.optional(),
    lead: z.string().optional(),
    result: z.string().optional(),
    // The seat you held. It is drawn first and never hidden.
    you: seat.optional(),
    // Hands to keep face down until the reader clicks "Show all hands" (for problems).
    hide: z.array(seat).default([]),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    sample: z.boolean().default(false),
  }),
});

const games = defineCollection({
  loader: file('./src/data/games.yaml', {
    parser: (text) =>
      ((parseYaml(text) ?? []) as Record<string, unknown>[]).map((entry, i) => ({ id: `g${i}`, ...entry })),
  }),
  schema: z.object({
    date: z.coerce.date(),
    game: z.string(),
    number: z.union([z.string(), z.number()]).optional(),
    result: z.string(),
    note: z.string().optional(),
    sample: z.boolean().default(false),
  }),
});

// A date written as 2026, 2026-07 or 2026-07-15. Shown as "2026", "Jul 2026" or "Jul 2026".
const when = z
  .union([z.date(), z.string(), z.number()])
  .transform((v, ctx) => {
    if (v instanceof Date) return { date: v, precision: 'day' as const };
    const text = String(v).trim();
    const m = text.match(/^(\d{4})(?:-(\d{1,2}))?(?:-(\d{1,2}))?$/);
    if (!m) {
      ctx.addIssue({ code: 'custom', message: `"${text}" is not a date: write 2026, 2026-07 or 2026-07-15` });
      return z.NEVER;
    }
    const [, y, mo, d] = m;
    return {
      date: new Date(Date.UTC(+y, mo ? +mo - 1 : 0, d ? +d : 1)),
      precision: d ? ('day' as const) : mo ? ('month' as const) : ('year' as const),
    };
  });

const updates = defineCollection({
  loader: file('./src/data/updates.yaml', {
    parser: (text) =>
      ((parseYaml(text) ?? []) as Record<string, unknown>[]).map((entry, i) => ({ id: `u${i}`, ...entry })),
  }),
  schema: z.object({
    date: when,
    text: z.string(),
    link: z.string().optional(),
    kind: z.enum(['news', 'award']).default('news'),
  }),
});

// Courses: one entry per course in src/data/courses.yaml, grouped by semester on /courses.
const courses = defineCollection({
  loader: file('./src/data/courses.yaml', {
    parser: (text) =>
      ((parseYaml(text) ?? []) as Record<string, unknown>[]).map((entry, i) => ({ id: `c${i}`, ...entry })),
  }),
  schema: z.object({
    name: z.string(),
    code: z.coerce.string().optional(),
    // Semester number at university. Leave out for online or self-study courses.
    semester: z.number().int().positive().optional(),
    // Optional label shown next to the semester, e.g. "Monsoon 2025".
    term: z.coerce.string().optional(),
    // Where it was taken; leave out for courses at your university.
    where: z.string().optional(),
    area: z.string().optional(),
    credits: z.number().optional(),
    // Shown only if showGrades is true in src/site.config.ts.
    grade: z.coerce.string().optional(),
    note: z.string().optional(),
    link: z.string().optional(),
    // Listed under "Highlights" at the top of /courses.
    highlight: z.boolean().default(false),
    sample: z.boolean().default(false),
  }),
});

export const collections = { projects, posts, puzzles, bridge, games, updates, courses };
