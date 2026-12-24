// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { loadSourceCapabilityCatalog } from '../src/source-capabilities.js';
import { loadSourceKnowledge } from '../src/source-knowledge.js';
import { compare, evaluate } from './evaluate.js';
import { scenarios } from './fixtures.js';

const snapshot = loadSourceKnowledge({ strict: true });
const catalog = loadSourceCapabilityCatalog();

describe('concierge evaluation', () => {
  it('runs the baseline retrieval checks without claiming human review', () => {
    const result = evaluate(scenarios, 'baseline', snapshot, catalog);

    expect(result.humanReview).toBe('not-run');
    expect(result.tasks.map(task => task.id)).not.toContain('vue-form');
    expect(
      result.tasks.flatMap(task => task.checks).every(check => check.passed),
    ).toBe(true);
    expect(result.byType.implementation).toEqual({ passed: 3, total: 3 });
  });

  it('reports an actual missing source and compares each check', () => {
    const baseline = evaluate(scenarios, 'baseline', snapshot, catalog);
    const changed = {
      ...snapshot,
      content: {
        ...snapshot.content,
        patterns: snapshot.content.patterns.filter(
          pattern => pattern.id !== 'login-form',
        ),
      },
    };
    const current = evaluate(scenarios, 'baseline', changed, catalog);
    const login = compare(current, baseline).find(
      task => task.id === 'login-guidance',
    );

    expect(login?.checks[0]).toMatchObject({ before: true, after: false });
    expect(current.byType.implementation).toEqual({ passed: 2, total: 3 });
  });

  it('runs held-out cases only when explicitly selected', () => {
    const heldOut = evaluate(scenarios, 'held-out', snapshot, catalog);
    expect(heldOut.tasks.map(task => task.id)).toEqual([
      'vue-form',
      'existing-page-audit',
    ]);
    expect(
      heldOut.tasks.flatMap(task => task.checks).every(check => check.passed),
    ).toBe(true);
    expect(() =>
      compare(heldOut, evaluate(scenarios, 'baseline', snapshot, catalog)),
    ).toThrow('Incompatible baseline');
  });

  it('rejects altered fixtures and incomplete comparison records', () => {
    const current = evaluate(scenarios, 'baseline', snapshot, catalog);
    const changedFixtures = scenarios.map(item =>
      item.id === 'login-guidance'
        ? { ...item, prompt: 'Changed prompt' }
        : item,
    );
    expect(() =>
      compare(
        current,
        evaluate(changedFixtures, 'baseline', snapshot, catalog),
      ),
    ).toThrow('Incompatible baseline');
    expect(() => compare(current, { ...current, tasks: [] })).toThrow(
      'Incompatible baseline',
    );
    const changedCheck = structuredClone(current);
    changedCheck.tasks[0].checks[0].name = 'different';
    expect(() => compare(current, changedCheck)).toThrow(
      'Incompatible baseline',
    );
  });

  it('writes and compares records without overwriting them', () => {
    const directory = mkdtempSync(path.join(os.tmpdir(), 'concierge-eval-'));
    const baseline = path.join(directory, 'baseline.json');
    const candidate = path.join(directory, 'candidate.json');
    const cli = fileURLToPath(new URL('./cli.ts', import.meta.url));
    const run = (...args: string[]) =>
      spawnSync(process.execPath, ['--import', 'tsx', cli, ...args], {
        encoding: 'utf8',
      });
    try {
      const first = run('--output', baseline);
      expect(first.status, first.stderr).toBe(0);
      expect(run('--output', baseline).status).toBe(1);
      const next = run('--compare', baseline, '--output', candidate);
      expect(next.status, next.stderr).toBe(0);
      const result = JSON.parse(readFileSync(candidate, 'utf8'));
      expect(result.humanReview).toBe('not-run');
      expect(result.baselineKnowledge).toEqual(result.knowledge);
      expect(result.comparison[0].checks[0]).toMatchObject({
        before: true,
        after: true,
      });
      const incompatible = run('--held-out', '--compare', baseline);
      expect(incompatible.status).toBe(1);
      expect(incompatible.stderr).toContain('Incompatible baseline');
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  }, 20_000);
});
