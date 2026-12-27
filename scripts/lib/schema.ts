import { z } from 'zod';

export const PaletteSchema = z.enum(['cyan', 'violet', 'emerald', 'amber', 'rose']);

export const SceneTypeSchema = z.enum([
  'hook',
  'stat',
  'bar_chart',
  'timeline',
  'process',
  'compare',
  'code',
  'concept',
  'outro',
]);

export const PlanSceneSchema = z.object({
  type: SceneTypeSchema,
  badge: z.string().min(1).max(32),
  headline: z.string().min(3).max(90),
  subtext: z.string().min(3).max(160),
  narration: z.string().min(10).max(600),
  statValue: z.number().optional(),
  statPrefix: z.string().optional(),
  statSuffix: z.string().optional(),
  statLabel: z.string().optional(),
  statDelta: z.string().optional(),
  chartItems: z
    .array(
      z.object({
        label: z.string(),
        value: z.number(),
        unit: z.string().optional(),
      }),
    )
    .optional(),
  timelineItems: z
    .array(
      z.object({
        marker: z.string(),
        label: z.string(),
        detail: z.string(),
      }),
    )
    .optional(),
  steps: z.array(z.string()).optional(),
  compareLeft: z
    .object({
      heading: z.string(),
      points: z.array(z.string()),
      accent: z.boolean().optional(),
    })
    .optional(),
  compareRight: z
    .object({
      heading: z.string(),
      points: z.array(z.string()),
      accent: z.boolean().optional(),
    })
    .optional(),
  codeLanguage: z.string().optional(),
  codeLines: z.array(z.string()).optional(),
  conceptCenter: z.string().optional(),
  conceptNodes: z.array(z.string()).optional(),
});

export const VideoScriptPlanSchema = z.object({
  title: z.string().min(5).max(95),
  description: z.string().min(20).max(2000),
  tags: z.array(z.string()).min(3).max(15),
  palette: PaletteSchema,
  thumbnail: z.object({
    kicker: z.string().min(2).max(24),
    headlineTop: z.string().min(2).max(20),
    headlineBottom: z.string().min(2).max(20),
    accentWord: z.string().min(2).max(20),
    statPill: z.string().optional(),
  }),
  scenes: z.array(PlanSceneSchema).min(4).max(18),
});

export type VideoScriptPlan = z.infer<typeof VideoScriptPlanSchema>;

/**
 * Plain JSON Schema passed to Gemini Interactions API `response_format.schema`.
 */
export const VIDEO_PLAN_JSON_SCHEMA = {
  type: 'object',
  properties: {
    title: { type: 'string', description: 'Catchy, accurate YouTube title under 90 chars.' },
    description: {
      type: 'string',
      description: 'SEO-friendly YouTube description with concise summary and hashtags.',
    },
    tags: {
      type: 'array',
      items: { type: 'string' },
      description: '8-12 relevant YouTube keyword tags.',
    },
    palette: {
      type: 'string',
      enum: ['cyan', 'violet', 'emerald', 'amber', 'rose'],
      description: 'Color theme matching the topic energy.',
    },
    thumbnail: {
      type: 'object',
      properties: {
        kicker: { type: 'string', description: '2 words max uppercase label, e.g. AI EXPLAINED' },
        headlineTop: { type: 'string', description: '2-3 punchy uppercase words' },
        headlineBottom: { type: 'string', description: '2-3 punchy uppercase words' },
        accentWord: { type: 'string', description: 'Short high-contrast callout e.g. 10,000 CORES' },
        statPill: { type: 'string', description: 'Optional tiny stat badge e.g. 65X FASTER' },
      },
      required: ['kicker', 'headlineTop', 'headlineBottom', 'accentWord'],
    },
    scenes: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          type: {
            type: 'string',
            enum: [
              'hook',
              'stat',
              'bar_chart',
              'timeline',
              'process',
              'compare',
              'code',
              'concept',
              'outro',
            ],
          },
          badge: { type: 'string', description: '2-3 uppercase words category kicker.' },
          headline: { type: 'string', description: 'Short bold on-screen headline (3-8 words).' },
          subtext: { type: 'string', description: 'One concise supporting sentence.' },
          narration: {
            type: 'string',
            description:
              'Natural spoken English voiceover script for this scene (no stage directions).',
          },
          statValue: { type: 'number' },
          statPrefix: { type: 'string' },
          statSuffix: { type: 'string' },
          statLabel: { type: 'string' },
          statDelta: { type: 'string' },
          chartItems: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                label: { type: 'string' },
                value: { type: 'number' },
                unit: { type: 'string' },
              },
              required: ['label', 'value'],
            },
          },
          timelineItems: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                marker: { type: 'string' },
                label: { type: 'string' },
                detail: { type: 'string' },
              },
              required: ['marker', 'label', 'detail'],
            },
          },
          steps: { type: 'array', items: { type: 'string' } },
          compareLeft: {
            type: 'object',
            properties: {
              heading: { type: 'string' },
              points: { type: 'array', items: { type: 'string' } },
              accent: { type: 'boolean' },
            },
            required: ['heading', 'points'],
          },
          compareRight: {
            type: 'object',
            properties: {
              heading: { type: 'string' },
              points: { type: 'array', items: { type: 'string' } },
              accent: { type: 'boolean' },
            },
            required: ['heading', 'points'],
          },
          codeLanguage: { type: 'string' },
          codeLines: { type: 'array', items: { type: 'string' } },
          conceptCenter: { type: 'string' },
          conceptNodes: { type: 'array', items: { type: 'string' } },
        },
        required: ['type', 'badge', 'headline', 'subtext', 'narration'],
      },
    },
  },
  required: ['title', 'description', 'tags', 'palette', 'thumbnail', 'scenes'],
};
