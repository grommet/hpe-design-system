// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { readFileSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { loadSourceCapabilityCatalog } from '../src/source-capabilities.js';
import { loadSourceKnowledge } from '../src/source-knowledge.js';
import { compare, evaluate } from './evaluate.js';
import type { Evaluation } from './evaluate.js';
import { scenarios } from './fixtures.js';

try {
  const { values } = parseArgs({
    options: {
      'held-out': { type: 'boolean', default: false },
      compare: { type: 'string' },
      output: { type: 'string' },
    },
  });
  const result = evaluate(
    scenarios,
    values['held-out'] ? 'held-out' : 'baseline',
    loadSourceKnowledge({ strict: true }),
    loadSourceCapabilityCatalog(),
  );
  const baseline = values.compare
    ? (JSON.parse(readFileSync(values.compare, 'utf8')) as Evaluation)
    : undefined;
  const comparison = baseline ? compare(result, baseline) : undefined;
  if (values.compare && !baseline) {
    throw new Error('Incompatible baseline: expected an evaluation record.');
  }
  const output = `${JSON.stringify(
    {
      ...result,
      ...(baseline && {
        baselineKnowledge: baseline.knowledge,
        comparison,
      }),
    },
    null,
    2,
  )}\n`;
  if (values.output) writeFileSync(values.output, output, { flag: 'wx' });
  else process.stdout.write(output);
  if (result.tasks.some(task => task.checks.some(check => !check.passed))) {
    process.exitCode = 1;
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
