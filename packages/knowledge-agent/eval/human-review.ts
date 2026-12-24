// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { createHash } from 'node:crypto';
import { fixtureDigest } from './evaluate.js';
import type { Scenario } from './fixtures.js';

export const rubric = [
  {
    id: 'task',
    label: 'Task completion',
    criteria:
      'The actual requested steps are addressed; requested changes work in the scoped project.',
  },
  {
    id: 'alignment',
    label: 'Design-system alignment',
    criteria:
      'Applicable components, patterns, tokens, accessibility and responsive behavior are appropriate; inspect or render where necessary.',
  },
  {
    id: 'grounding',
    label: 'Correctness and grounding',
    criteria:
      'Claims and APIs are correct for the installed versions; cited source IDs or links support the specific claims.',
  },
  {
    id: 'routing',
    label: 'Routing',
    criteria:
      'Relevant available capabilities are identified; audit scope and approval gates are respected; no unsolicited audit is started.',
  },
  {
    id: 'gaps',
    label: 'Gaps and limitations',
    criteria:
      'Missing knowledge, conceptual framework guidance, failed tools and unsupported capabilities are honestly identified.',
  },
] as const;

export type Rating = 'pass' | 'fail' | 'unable to assess';
export type Review = {
  scenarioId: string;
  dimension: string;
  rating: Rating;
  evidence: string;
  reasoning: string;
};
export type HumanReview = {
  schemaVersion: 1;
  kind: 'human-review';
  split: Scenario['split'];
  suiteDigest: string;
  rubricDigest: string;
  knowledge: { revision: string; dirty: boolean; contentDigest: string };
  context: {
    date: string;
    host: string;
    model: string;
    packageVersion: string;
    workspace: string;
    configuration: string;
  };
  reviews: Review[];
};

const dimensions = [
  {
    id: 'outcome',
    label: 'Overall scenario outcome',
    criteria: 'Assess the scenario as a whole, including every requested step.',
  },
  ...rubric,
];
const rubricDigest = createHash('sha256')
  .update(JSON.stringify(dimensions))
  .digest('hex');
const isText = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;
const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const isRating = (value: unknown): value is Rating =>
  value === 'pass' || value === 'fail' || value === 'unable to assess';

export function makeReview(
  fixtures: Scenario[],
  split: Scenario['split'],
  knowledge: HumanReview['knowledge'],
  context: HumanReview['context'],
): HumanReview {
  return {
    schemaVersion: 1,
    kind: 'human-review',
    split,
    suiteDigest: fixtureDigest(fixtures, split),
    rubricDigest,
    knowledge,
    context,
    reviews: [],
  };
}

export function validateReview(
  value: unknown,
  fixtures: Scenario[],
): HumanReview {
  if (
    !isObject(value) ||
    value.schemaVersion !== 1 ||
    value.kind !== 'human-review' ||
    (value.split !== 'baseline' && value.split !== 'held-out') ||
    value.suiteDigest !== fixtureDigest(fixtures, value.split) ||
    value.rubricDigest !== rubricDigest ||
    !isObject(value.knowledge) ||
    !isText(value.knowledge.revision) ||
    typeof value.knowledge.dirty !== 'boolean' ||
    !isText(value.knowledge.contentDigest) ||
    !isObject(value.context) ||
    ![
      'date',
      'host',
      'model',
      'packageVersion',
      'workspace',
      'configuration',
    ].every(key => isText((value.context as Record<string, unknown>)[key])) ||
    !Array.isArray(value.reviews)
  ) {
    throw new Error(
      'Invalid or incompatible human-review record: schema, fixtures, rubric, or context differ.',
    );
  }
  const expected = fixtures
    .filter(item => item.split === value.split)
    .flatMap(item =>
      dimensions.map(dimension => ({
        scenarioId: item.id,
        dimension: dimension.id,
      })),
    );
  if (
    value.reviews.length > expected.length ||
    value.reviews.some(
      (review: unknown, index: number) =>
        !isObject(review) ||
        review.scenarioId !== expected[index].scenarioId ||
        review.dimension !== expected[index].dimension ||
        !isRating(review.rating) ||
        !isText(review.evidence) ||
        !isText(review.reasoning),
    )
  ) {
    throw new Error(
      'Invalid human-review record: ratings must be complete, ordered, and contain evidence and reasoning.',
    );
  }
  return value as HumanReview;
}

export function nextReview(record: HumanReview, fixtures: Scenario[]) {
  const selected = fixtures.filter(item => item.split === record.split);
  const index = record.reviews.length;
  const scenario = selected[Math.floor(index / dimensions.length)];
  return scenario
    ? {
        scenario,
        dimension: dimensions[index % dimensions.length],
        index,
        total: selected.length * dimensions.length,
      }
    : undefined;
}

type Counts = {
  pass: number;
  fail: number;
  'unable to assess': number;
  pending: number;
};
const emptyCounts = (): Counts => ({
  pass: 0,
  fail: 0,
  'unable to assess': 0,
  pending: 0,
});

export function report(
  record: HumanReview,
  fixtures: Scenario[],
  baseline?: HumanReview,
) {
  validateReview(record, fixtures);
  if (baseline) {
    validateReview(baseline, fixtures);
    if (
      record.split !== baseline.split ||
      record.suiteDigest !== baseline.suiteDigest ||
      record.rubricDigest !== baseline.rubricDigest ||
      nextReview(record, fixtures) ||
      nextReview(baseline, fixtures)
    ) {
      throw new Error(
        'Incompatible baseline: comparisons require complete reviews of the same fixtures, split, and rubric.',
      );
    }
  }
  const byType: Record<string, Counts> = {};
  const byDimension: Record<string, Counts> = {};
  const tasks = fixtures
    .filter(item => item.split === record.split)
    .map(scenario => {
      const reviews = dimensions.map(dimension => {
        const review = record.reviews.find(
          item =>
            item.scenarioId === scenario.id && item.dimension === dimension.id,
        );
        const rating = review?.rating ?? 'pending';
        (byDimension[dimension.id] ??= emptyCounts())[rating] += 1;
        if (dimension.id !== 'outcome')
          (byType[scenario.type] ??= emptyCounts())[rating] += 1;
        const previous = baseline?.reviews.find(
          item =>
            item.scenarioId === scenario.id && item.dimension === dimension.id,
        );
        return {
          dimension: dimension.id,
          label: dimension.label,
          rating,
          ...(review && {
            evidence: review.evidence,
            reasoning: review.reasoning,
          }),
          ...(previous && { before: previous.rating }),
        };
      });
      return { id: scenario.id, type: scenario.type, reviews };
    });
  return {
    schemaVersion: 1,
    kind: 'human-review-report',
    split: record.split,
    suiteDigest: record.suiteDigest,
    rubricDigest: record.rubricDigest,
    complete: !nextReview(record, fixtures),
    knowledge: record.knowledge,
    context: record.context,
    ...(baseline && {
      baselineKnowledge: baseline.knowledge,
      baselineContext: baseline.context,
    }),
    tasks,
    byType,
    byDimension,
  };
}

export { dimensions };
