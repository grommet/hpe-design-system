// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { randomUUID } from 'node:crypto';
import {
  existsSync,
  readFileSync,
  renameSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import { createInterface } from 'node:readline';
import { parseArgs } from 'node:util';
import { loadSourceKnowledge } from '../src/source-knowledge.js';
import { scenarios } from './fixtures.js';
import {
  makeReview,
  nextReview,
  report,
  validateReview,
} from './human-review.js';
import type { HumanReview, Rating } from './human-review.js';

class Interrupted extends Error {}

function readRecord(file: string) {
  return validateReview(
    JSON.parse(readFileSync(file, 'utf8')) as unknown,
    scenarios,
  );
}

function save(file: string, record: HumanReview, initial = false) {
  const contents = `${JSON.stringify(record, null, 2)}\n`;
  if (initial) {
    writeFileSync(file, contents, { flag: 'wx', mode: 0o600 });
    return;
  }
  const temp = `${file}.${randomUUID()}.tmp`;
  try {
    writeFileSync(temp, contents, { flag: 'wx', mode: 0o600 });
    renameSync(temp, file);
  } finally {
    if (existsSync(temp)) unlinkSync(temp);
  }
}

async function main() {
  const { values } = parseArgs({
    options: {
      file: { type: 'string' },
      'held-out': { type: 'boolean', default: false },
      report: { type: 'boolean', default: false },
      compare: { type: 'string' },
      output: { type: 'string' },
    },
  });
  if (!values.file) throw new Error('Provide --file <local-progress.json>.');
  if (!values.report && (values.compare || values.output))
    throw new Error('--compare and --output require --report.');
  if (values.report) {
    if (values['held-out'])
      throw new Error('--held-out is only used when starting a review.');
    const result = report(
      readRecord(values.file),
      scenarios,
      values.compare ? readRecord(values.compare) : undefined,
    );
    const contents = `${JSON.stringify(result, null, 2)}\n`;
    if (values.output)
      writeFileSync(values.output, contents, { flag: 'wx', mode: 0o600 });
    else process.stdout.write(contents);
    return;
  }

  const input = createInterface({ input: process.stdin, crlfDelay: Infinity });
  input.on('SIGINT', () => input.close());
  const lines = input[Symbol.asyncIterator]();
  const ask = async (label: string) => {
    process.stdout.write(`${label}\n> `);
    const answer = await lines.next();
    if (answer.done || answer.value.trim() === ':quit') throw new Interrupted();
    return answer.value.trim();
  };
  const required = async (label: string) => {
    while (true) {
      const answer = await ask(label);
      if (answer) return answer;
      process.stdout.write('A non-empty answer is required.\n');
    }
  };
  try {
    process.stdout.write(
      'Human judgment only. Use fresh agent contexts and synthetic, non-sensitive projects. Never enter secrets, confidential code, or real-user data. Sanitize notes yourself; no automatic redaction is performed. Type :quit or press Ctrl+C to pause.\n',
    );
    let record: HumanReview;
    if (existsSync(values.file)) {
      record = readRecord(values.file);
      if (values['held-out'] && record.split !== 'held-out')
        throw new Error('Existing review is not the held-out split.');
      process.stdout.write(
        `Resuming ${record.split} review. Verify the recorded context before continuing:\n${JSON.stringify({ knowledge: record.knowledge, context: record.context }, null, 2)}\n`,
      );
      if (
        (
          await ask(
            'Continue with this same review context? Type yes to continue.',
          )
        ).toLowerCase() !== 'yes'
      )
        throw new Interrupted();
    } else {
      if (
        (
          await ask(
            'Confirm you will enter only sanitized, approved notes. Type yes to continue.',
          )
        ).toLowerCase() !== 'yes'
      )
        throw new Interrupted();
      const date = await required('Review date (for example 2026-12-24):');
      const host = await required('Host:');
      const model = await required('Model:');
      const packageVersion = await required('Installed agent/package version:');
      const workspace = await required(
        'Disposable workspace revision (or explicitly state unknown):',
      );
      const configuration = await required(
        'Relevant configuration and permissions (or explicitly state none/unknown):',
      );
      const snapshot = loadSourceKnowledge({ strict: true });
      record = makeReview(
        scenarios,
        values['held-out'] ? 'held-out' : 'baseline',
        {
          revision: snapshot.sourceRevision,
          dirty: snapshot.dirty,
          contentDigest: snapshot.contentDigest,
        },
        { date, host, model, packageVersion, workspace, configuration },
      );
      save(values.file, record, true);
    }
    let next = nextReview(record, scenarios);
    while (next) {
      const { scenario, dimension, index, total } = next;
      process.stdout.write(
        `\n[${index + 1}/${total}] ${scenario.id} (${scenario.type})\nPrompt: ${scenario.prompt}\nExpected: ${scenario.expected}\n${dimension.label}: ${dimension.criteria}\nUse unable to assess if not applicable or evidence is missing; it is not a pass.\n`,
      );
      let rating: Rating;
      while (true) {
        const answer = (
          await ask('Rating: pass / fail / unable to assess')
        ).toLowerCase();
        if (
          answer === 'pass' ||
          answer === 'fail' ||
          answer === 'unable to assess'
        ) {
          rating = answer;
          break;
        }
        process.stdout.write(
          'Invalid rating. Enter pass, fail, or unable to assess.\n',
        );
      }
      const evidence = await required(
        'Sanitized evidence (or explain what is missing):',
      );
      const reasoning = await required('Sanitized reviewer reasoning:');
      record.reviews.push({
        scenarioId: scenario.id,
        dimension: dimension.id,
        rating,
        evidence,
        reasoning,
      });
      save(values.file, record);
      next = nextReview(record, scenarios);
    }
    process.stdout.write(
      'Review complete. Use --report to generate a local report.\n',
    );
  } catch (error) {
    if (!(error instanceof Interrupted)) throw error;
    process.stdout.write(
      '\nPaused. Completed ratings are saved; an unfinished rating must be re-entered.\n',
    );
  } finally {
    input.close();
  }
}

main().catch(error => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
