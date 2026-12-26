import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const httpsUrl = z.url({ protocol: /^https$/ });

const nonempty = z.string().trim().min(1);

const isoDate = z.iso.date('Expected valid ISO date string in YYYY-MM-DD format');

const accessLevelSchema = z.enum([
  'public',
  'public_examples_login_for_free_query',
  'login_required',
  'open_source',
  'personal_portfolio_demo',
]);

/**
 * Every published metric must carry sample context, scope, evaluation method,
 * verifiable source URL, and explicit limitation (GOAL.md §6.2).
 * `sampleSize: null` is allowed only with a structured `benchmarkCondition`
 * object describing a non-count evaluation gate.
 */
const benchmarkConditionSchema = z.strictObject({
  kind: z.enum(['latency_gate', 'throughput_gate', 'resource_budget', 'protocol_gate']),
  workload: nonempty,
  threshold: nonempty,
});

const metricBaseFields = {
  id: z
    .string()
    .regex(/^[a-z0-9_]+$/, 'Metric id must use lowercase snake_case'),
  label: nonempty,
  value: nonempty,
  sampleUnit: nonempty,
  scope: nonempty,
  method: nonempty,
  sourceUrl: httpsUrl,
  limitation: nonempty,
};

const countedMetricSchema = z.strictObject({
  ...metricBaseFields,
  sampleSize: z.number().int().positive(),
});

const nonCountMetricSchema = z.strictObject({
  ...metricBaseFields,
  sampleSize: z.null(),
  benchmarkCondition: benchmarkConditionSchema,
});

const metricSchema = z.union([countedMetricSchema, nonCountMetricSchema]);

const workLinksSchema = z
  .strictObject({
    live: httpsUrl.optional(),
    showcase: httpsUrl.optional(),
    repo: httpsUrl.optional(),
    evaluation: httpsUrl.optional(),
    qaLog: httpsUrl.optional(),
    aiWorkflow: httpsUrl.optional(),
  })
  .refine((links) => Object.values(links).some(Boolean), {
    message: 'At least one verified resource link is required',
  });

const workSchema = z
  .strictObject({
    order: z.number().int().positive(),
    slug: z.string().regex(/^[a-z0-9-]+$/),
    title: nonempty,
    question: nonempty,
    summary: nonempty,
    period: nonempty,
    context: nonempty,
    category: z.enum(['flagship', 'research']).default('flagship'),
    accessLevel: accessLevelSchema,
    accessNote: nonempty.optional(),
    disclaimer: nonempty.optional(),
    role: z.array(nonempty).min(1),
    links: workLinksSchema,
    lastVerified: isoDate,
    metrics: z.array(metricSchema).min(1),
    featured: z.boolean().default(true),
  })
  .superRefine((entry, ctx) => {
    const seenIds = new Set<string>();
    for (const [index, metric] of entry.metrics.entries()) {
      if (seenIds.has(metric.id)) {
        ctx.addIssue({
          code: 'custom',
          path: ['metrics', index, 'id'],
          message: `Duplicate metric id "${metric.id}" in project "${entry.slug}"`,
        });
      }
      seenIds.add(metric.id);
    }

    const requiresPublicShowcase =
      entry.accessLevel === 'login_required' ||
      entry.accessLevel === 'public_examples_login_for_free_query';
    if (requiresPublicShowcase && !entry.links.showcase) {
      ctx.addIssue({
        code: 'custom',
        path: ['links', 'showcase'],
        message: `Entries with accessLevel "${entry.accessLevel}" must provide a valid links.showcase URL`,
      });
    }
  });

const work = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
  schema: workSchema,
});

export const collections = { work };
