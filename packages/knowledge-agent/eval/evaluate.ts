// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { createHash } from 'node:crypto';
import { listCapabilities } from '../src/capabilities.js';
import type { CapabilityCatalog } from '../src/capabilities.js';
import { searchKnowledge } from '../src/context-generator.js';
import type { KnowledgeSnapshot } from '../src/knowledge.js';
import type { Scenario } from './fixtures.js';

export interface Evaluation {
  schemaVersion: 1;
  suiteDigest: string;
  split: Scenario['split'];
  knowledge: { revision: string; dirty: boolean; contentDigest: string };
  humanReview: 'not-run';
  tasks: {
    id: string;
    type: string;
    checks: { name: string; passed: boolean }[];
  }[];
  byType: Record<string, { passed: number; total: number }>;
}

export function fixtureDigest(fixtures: Scenario[], split: Scenario['split']) {
  const selected = fixtures.filter(fixture => fixture.split === split);
  if (
    !selected.length ||
    new Set(selected.map(item => item.id)).size !== selected.length
  ) {
    throw new Error('Evaluation split must contain scenarios with unique IDs.');
  }
  return createHash('sha256').update(JSON.stringify(selected)).digest('hex');
}

export function evaluate(
  fixtures: Scenario[],
  split: Scenario['split'],
  snapshot: KnowledgeSnapshot,
  catalog: CapabilityCatalog,
): Evaluation {
  const selected = fixtures.filter(fixture => fixture.split === split);
  const suiteDigest = fixtureDigest(fixtures, split);
  const available = new Set(listCapabilities(catalog).map(item => item.id));
  const tasks = selected.map(fixture => ({
    id: fixture.id,
    type: fixture.type,
    checks: fixture.checks.map((check, index) => {
      if (check.kind === 'capability') {
        return {
          name: `${index}:capability:${check.id}`,
          passed: available.has(check.id) === check.available,
        };
      }
      const result = searchKnowledge(
        snapshot,
        'source',
        check.query,
        'framework' in check ? check.framework : undefined,
      );
      if (check.kind === 'source') {
        return {
          name: `${index}:source:${check.source}`,
          passed: result.sources.some(source => source.id === check.source),
        };
      }
      if (check.kind === 'status') {
        return {
          name: `${index}:status:${check.expected}`,
          passed: result.status === check.expected,
        };
      }
      return {
        name: `${index}:conceptual:${check.framework}`,
        passed:
          result.frameworkStatus === 'conceptual' &&
          result.diagnostics.some(item => item.code === 'conceptual-framework'),
      };
    }),
  }));
  const byType: Evaluation['byType'] = {};
  tasks.forEach(task => {
    const summary = (byType[task.type] ??= { passed: 0, total: 0 });
    task.checks.forEach(check => {
      summary.total += 1;
      if (check.passed) summary.passed += 1;
    });
  });
  return {
    schemaVersion: 1,
    suiteDigest,
    split,
    knowledge: {
      revision: snapshot.sourceRevision,
      dirty: snapshot.dirty,
      contentDigest: snapshot.contentDigest,
    },
    humanReview: 'not-run',
    tasks,
    byType,
  };
}

export function compare(current: Evaluation, baseline: Evaluation) {
  if (
    !baseline ||
    typeof baseline !== 'object' ||
    baseline.schemaVersion !== 1 ||
    baseline.split !== current.split ||
    baseline.suiteDigest !== current.suiteDigest ||
    baseline.humanReview !== 'not-run' ||
    !baseline.knowledge ||
    typeof baseline.knowledge.revision !== 'string' ||
    typeof baseline.knowledge.dirty !== 'boolean' ||
    typeof baseline.knowledge.contentDigest !== 'string' ||
    !Array.isArray(baseline.tasks) ||
    baseline.tasks.length !== current.tasks.length
  ) {
    throw new Error(
      'Incompatible baseline: schema, split, or fixtures differ.',
    );
  }
  return current.tasks.map((task, index) => {
    const prior = baseline.tasks[index];
    if (
      !prior ||
      prior.id !== task.id ||
      prior.type !== task.type ||
      !Array.isArray(prior.checks) ||
      prior.checks.length !== task.checks.length ||
      prior.checks.some(
        (check, i) =>
          check.name !== task.checks[i].name ||
          typeof check.passed !== 'boolean',
      )
    ) {
      throw new Error(
        'Incompatible baseline: task or check definitions differ.',
      );
    }
    return {
      id: task.id,
      type: task.type,
      checks: task.checks.map((check, i) => ({
        name: check.name,
        before: prior.checks[i].passed,
        after: check.passed,
      })),
    };
  });
}
