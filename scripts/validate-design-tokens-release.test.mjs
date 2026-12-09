// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { it } from 'node:test';
import { fileURLToPath } from 'node:url';

it('allows a CI alpha without weakening stable changelog validation', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'tokens-validation-'));
  try {
    const scripts = path.join(root, 'scripts');
    const pkg = path.join(root, 'packages/hpe-design-tokens');
    fs.mkdirSync(scripts, { recursive: true });
    fs.mkdirSync(pkg, { recursive: true });
    fs.copyFileSync(
      fileURLToPath(
        new URL('./validate-design-tokens-release.mjs', import.meta.url),
      ),
      path.join(scripts, 'validate-design-tokens-release.mjs'),
    );
    for (const file of [
      'dist/esm/index.js',
      'dist/esm/index.d.ts',
      'dist/cjs/index.cjs',
      'dist/grommet/index.js',
      'dist/grommet/index.d.ts',
      'dist/grommet/cjs/index.cjs',
      'dist/docs/index.js',
    ]) {
      fs.mkdirSync(path.dirname(path.join(pkg, file)), { recursive: true });
      fs.writeFileSync(path.join(pkg, file), '');
    }
    fs.writeFileSync(path.join(pkg, 'CHANGELOG.md'), '## 2.5.0\n');
    const writeVersion = version =>
      fs.writeFileSync(
        path.join(pkg, 'package.json'),
        JSON.stringify({
          name: 'hpe-design-tokens',
          version,
          files: ['dist', 'CHANGELOG.md', 'LICENSE', 'README.md'],
        }),
      );
    const run = (...args) =>
      spawnSync(
        process.execPath,
        [path.join(scripts, 'validate-design-tokens-release.mjs'), ...args],
        { encoding: 'utf8' },
      );
    writeVersion('3.0.0-alpha.2');
    assert.equal(run('--alpha', '--version=3.0.0-alpha.2').status, 0);
    assert.notEqual(run('--version=3.0.0-alpha.2').status, 0);
    assert.notEqual(run('--alpha', '--version=3.0.0-alpha.3').status, 0);
    writeVersion('2.5.0');
    assert.equal(run().status, 0);
    assert.notEqual(run('--alpha').status, 0);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
