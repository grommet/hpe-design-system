// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { scenarios } from './fixtures.js';
import {
  makeReview,
  nextReview,
  report,
  validateReview,
} from './human-review.js';
import type { HumanReview, Rating } from './human-review.js';

const knowledge = { revision: 'abc', dirty: false, contentDigest: 'digest' };
const context = {
  date: '2026-12-24',
  host: 'host',
  model: 'model',
  packageVersion: '1',
  workspace: 'revision',
  configuration: 'none',
};

function complete(record: HumanReview, rating: Rating) {
  let next = nextReview(record, scenarios);
  while (next) {
    record.reviews.push({
      scenarioId: next.scenario.id,
      dimension: next.dimension.id,
      rating,
      evidence: 'sanitized',
      reasoning: 'reviewed',
    });
    next = nextReview(record, scenarios);
  }
  return record;
}

describe('human review', () => {
  it('reports partial and complete human ratings without counting missing or unable as passes', () => {
    const record = makeReview(scenarios, 'held-out', knowledge, context);
    record.reviews.push({
      scenarioId: 'vue-form',
      dimension: 'outcome',
      rating: 'unable to assess',
      evidence: 'missing',
      reasoning: 'not observable',
    });
    const partial = report(record, scenarios);
    expect(partial.complete).toBe(false);
    expect(partial.byDimension.outcome).toEqual({
      pass: 0,
      fail: 0,
      'unable to assess': 1,
      pending: 1,
    });
    expect(partial.byDimension.task.pending).toBe(2);
    const baseline = complete(
      makeReview(scenarios, 'held-out', knowledge, context),
      'pass',
    );
    const candidate = complete(
      makeReview(scenarios, 'held-out', knowledge, context),
      'fail',
    );
    const comparison = report(candidate, scenarios, baseline);
    expect(comparison.complete).toBe(true);
    expect(comparison.tasks[0].reviews[0]).toMatchObject({
      rating: 'fail',
      before: 'pass',
    });
    expect(comparison.byType.framework.fail).toBe(5);
    expect(() => report(record, scenarios, baseline)).toThrow(
      'complete reviews',
    );
  });

  it('rejects changed fixtures, corrupted ratings, and mismatched splits', () => {
    const record = complete(
      makeReview(scenarios, 'baseline', knowledge, context),
      'pass',
    );
    expect(() =>
      validateReview(
        record,
        scenarios.map(item => ({ ...item, prompt: `${item.prompt}!` })),
      ),
    ).toThrow('incompatible');
    const broken = structuredClone(record);
    broken.reviews[0].reasoning = '';
    expect(() => validateReview(broken, scenarios)).toThrow(
      'Invalid human-review record',
    );
    broken.reviews[0].reasoning = 'reviewed';
    broken.reviews[0].dimension = 'routing';
    expect(() => validateReview(broken, scenarios)).toThrow('ordered');
    expect(() =>
      report(
        record,
        scenarios,
        complete(makeReview(scenarios, 'held-out', knowledge, context), 'pass'),
      ),
    ).toThrow('Incompatible baseline');
  });

  it('resumes saved ratings, validates input, and generates reports without overwriting', () => {
    const directory = mkdtempSync(path.join(os.tmpdir(), 'human-review-'));
    const file = path.join(directory, 'progress.json');
    const baseline = path.join(directory, 'baseline.json');
    const output = path.join(directory, 'report.json');
    const cli = fileURLToPath(
      new URL('./human-review-cli.ts', import.meta.url),
    );
    const run = (input: string, ...args: string[]) =>
      spawnSync(process.execPath, ['--import', 'tsx', cli, ...args], {
        input,
        encoding: 'utf8',
      });
    try {
      const first = run(
        [
          'yes',
          '2026-12-24',
          'host',
          'model',
          '1',
          'revision',
          'none',
          'wrong',
          'pass',
          'safe evidence',
          'safe reasoning',
          ':quit',
          '',
        ].join('\n'),
        '--file',
        file,
        '--held-out',
      );
      expect(first.status, first.stderr).toBe(0);
      expect(first.stdout).toContain('Invalid rating');
      expect(JSON.parse(readFileSync(file, 'utf8')).reviews).toHaveLength(1);
      const resumed = run(
        [
          'yes',
          'unable to assess',
          'not available',
          'missing',
          ':quit',
          '',
        ].join('\n'),
        '--file',
        file,
      );
      expect(resumed.status, resumed.stderr).toBe(0);
      expect(resumed.stdout).toContain('Task completion');
      expect(JSON.parse(readFileSync(file, 'utf8')).reviews).toHaveLength(2);
      const interrupted = run(
        ['yes', 'fail', 'unfinished evidence', ''].join('\n'),
        '--file',
        file,
      );
      expect(interrupted.status, interrupted.stderr).toBe(0);
      expect(JSON.parse(readFileSync(file, 'utf8')).reviews).toHaveLength(2);
      const result = run('', '--file', file, '--report', '--output', output);
      expect(result.status, result.stderr).toBe(0);
      expect(JSON.parse(readFileSync(output, 'utf8')).complete).toBe(false);
      expect(
        run('', '--file', file, '--report', '--output', output).status,
      ).toBe(1);
      expect(
        run('', '--file', file, '--report', '--compare', file).stderr,
      ).toContain('complete reviews');
      const remaining = Array.from({ length: 10 }, () => [
        'fail',
        'safe evidence',
        'safe reasoning',
      ]).flat();
      const finished = run(
        ['yes', ...remaining, ''].join('\n'),
        '--file',
        file,
      );
      expect(finished.status, finished.stderr).toBe(0);
      expect(finished.stdout).toContain('Review complete');
      expect(JSON.parse(readFileSync(file, 'utf8')).reviews).toHaveLength(12);
      writeFileSync(
        baseline,
        JSON.stringify(
          complete(
            makeReview(scenarios, 'held-out', knowledge, context),
            'pass',
          ),
        ),
      );
      const comparison = run(
        '',
        '--file',
        file,
        '--report',
        '--compare',
        baseline,
      );
      expect(comparison.status, comparison.stderr).toBe(0);
      expect(JSON.parse(comparison.stdout).tasks[0].reviews[1]).toMatchObject({
        rating: 'unable to assess',
        before: 'pass',
      });
      writeFileSync(file, '{"schemaVersion":1}');
      expect(run('', '--file', file, '--report').stderr).toContain(
        'Invalid or incompatible',
      );
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  }, 20_000);
});
