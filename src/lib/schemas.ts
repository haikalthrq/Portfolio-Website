import { z } from 'astro/zod';

export const httpsUrl = z.url({ protocol: /^https$/ });

export const nonempty = z.string().trim().min(1);

export const isoDate = z.iso.date('Expected valid ISO date string in YYYY-MM-DD format');

export const accessLevelSchema = z.enum([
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
export const benchmarkConditionSchema = z.strictObject({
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

export const countedMetricSchema = z.strictObject({
  ...metricBaseFields,
  sampleSize: z.number().int().positive(),
});

export const nonCountMetricSchema = z.strictObject({
  ...metricBaseFields,
  sampleSize: z.null(),
  benchmarkCondition: benchmarkConditionSchema,
});

export const metricSchema = z.union([countedMetricSchema, nonCountMetricSchema]);

export type BenchmarkCondition = z.infer<typeof benchmarkConditionSchema>;
export type MetricRecord = z.infer<typeof metricSchema>;

export function uniqueIds(
  metrics: readonly { id: string }[],
  ctx: z.RefinementCtx,
  pathPrefix: readonly (string | number)[] = [],
  contextLabel?: string,
): void {
  const seenIds = new Set<string>();
  for (const [index, metric] of metrics.entries()) {
    if (seenIds.has(metric.id)) {
      ctx.addIssue({
        code: 'custom',
        path: [...pathPrefix, index, 'id'],
        message: contextLabel
          ? `Duplicate metric id "${metric.id}" in project "${contextLabel}"`
          : `Duplicate metric id "${metric.id}"`,
      });
    }
    seenIds.add(metric.id);
  }
}

export const metricsArraySchema = z
  .array(metricSchema)
  .min(1)
  .superRefine((metrics, ctx) => uniqueIds(metrics, ctx));

export const workLinksSchema = z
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

export const workSchema = z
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
    uniqueIds(entry.metrics, ctx, ['metrics'], entry.slug);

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
