// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { it } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import yaml from 'yaml';

it('separates stable and gated alpha publishing', () => {
  const workflow = yaml.parse(
    fs.readFileSync(
      new URL(
        '../.github/workflows/design-tokens-publish.yml',
        import.meta.url,
      ),
      'utf8',
    ),
  );
  assert.deepEqual(workflow.on.push.branches, [
    'hpe-design-tokens-v3.0.0-alpha',
  ]);
  assert.ok(workflow.on.workflow_dispatch);
  assert.match(workflow.jobs.publish.if, /workflow_dispatch/);
  assert.match(
    workflow.jobs['alpha-candidate'].if,
    /github\.event_name == 'push'/,
  );
  assert.match(
    workflow.jobs['alpha-publish'].if,
    /github\.event_name == 'push'/,
  );
  assert.match(
    workflow.jobs['alpha-publish'].if,
    /DESIGN_TOKENS_ALPHA_PUBLISH_ENABLED == 'true'/,
  );
  assert.equal(workflow.jobs['alpha-publish'].needs, 'alpha-candidate');
  assert.equal(workflow.jobs['alpha-publish'].concurrency.queue, 'max');
  assert.equal(
    workflow.jobs['alpha-candidate'].permissions['id-token'],
    undefined,
  );
  assert.equal(workflow.jobs['alpha-publish'].permissions['id-token'], 'write');
});

it('allows a manual Figma skip while requiring the stable update', () => {
  const workflow = yaml.parse(
    fs.readFileSync(
      new URL(
        '../.github/workflows/update-design-tokens-stable.yml',
        import.meta.url,
      ),
      'utf8',
    ),
  );
  assert.equal(workflow.on.workflow_dispatch.inputs.sync_figma.default, true);
  assert.deepEqual(workflow.on.push.paths, [
    'packages/hpe-design-tokens/**',
    '!packages/hpe-design-tokens/src/scripts/release-stable.js',
  ]);
  const job = workflow.jobs['update-design-tokens-stable'];
  assert.equal(job.permissions.contents, 'write');
  const stable = job.steps.find(step => step.id === 'stable');
  const figma = job.steps.find(step => step.id === 'figma');
  assert.equal(stable.if, undefined);
  assert.match(stable.env.GH_TOKEN, /^\$\{\{ github\.token \}\}$/);
  assert.match(stable.run, /gh auth setup-git --hostname github\.com/);
  assert.match(
    figma.if,
    /^\$\{\{ github\.event_name != 'workflow_dispatch' \|\| inputs\.sync_figma \}\}$/,
  );
  const summary = job.steps.find(
    step => step.name === 'Record stable and Figma status',
  );
  assert.match(summary.if, /^\$\{\{ always\(\) \}\}$/);
  assert.match(summary.run, /Explicitly skipped for this manual run/);
});

it('updates a stable Git remote without embedding a token in its URL', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'tokens-stable-test-'));
  try {
    const remote = path.join(root, 'remote.git');
    const seed = path.join(root, 'seed');
    const work = path.join(root, 'work');
    const config = path.join(root, 'gitconfig');
    fs.mkdirSync(seed);
    fs.mkdirSync(work);
    const env = {
      ...process.env,
      CI: 'true',
      GH_TOKEN: 'local-test-token',
      GIT_CONFIG_GLOBAL: config,
      GIT_CONFIG_NOSYSTEM: '1',
      GIT_CONFIG_COUNT: '0',
      GIT_TERMINAL_PROMPT: '0',
    };
    const git = (...args) =>
      execFileSync('git', args, { cwd: root, env, stdio: 'pipe' });
    git('init', '--bare', '--quiet', remote);
    git('init', '--quiet', seed);
    git('-C', seed, 'config', 'user.name', 'Test');
    git('-C', seed, 'config', 'user.email', 'test@example.invalid');
    fs.writeFileSync(path.join(seed, 'initial'), 'initial');
    git('-C', seed, 'add', 'initial');
    git('-C', seed, 'commit', '--quiet', '-m', 'Initial');
    git('-C', seed, 'push', '--quiet', remote, 'HEAD:design-tokens-stable');
    git('config', '--file', config, 'user.name', 'Test');
    git('config', '--file', config, 'user.email', 'test@example.invalid');
    git(
      'config',
      '--file',
      config,
      `url.${pathToFileURL(remote).href}.insteadOf`,
      'https://github.com/grommet/hpe-design-system.git',
    );
    git(
      'config',
      '--file',
      config,
      `url.${pathToFileURL(path.join(root, 'blocked')).href}.insteadOf`,
      'https://',
    );
    [
      'package.json',
      'README.md',
      'COPYRIGHT.md',
      'LICENSE',
      'dist/esm/index.js',
      'dist/grommet/index.js',
      'src/types/esm/index.d.ts',
      'src/types/grommet/index.d.ts',
    ].forEach(file => {
      const target = path.join(work, file);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, file);
    });
    execFileSync(
      process.execPath,
      [
        fileURLToPath(
          new URL(
            '../packages/hpe-design-tokens/src/scripts/release-stable.js',
            import.meta.url,
          ),
        ),
        '--branch=design-tokens-stable',
      ],
      { cwd: work, env, stdio: 'pipe' },
    );
    assert.equal(
      git('--git-dir', remote, 'show', 'design-tokens-stable:dist/esm/index.js')
        .toString()
        .trim(),
      'dist/esm/index.js',
    );
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
