// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { setTimeout } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

const name = 'hpe-design-tokens';
const registry = 'https://registry.npmjs.org/hpe-design-tokens';
const alphaPattern = /^3\.0\.0-alpha\.([1-9]\d*)$/;

const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const runNumber = version => {
  const match = alphaPattern.exec(version);
  if (!match) throw new Error(`Unexpected alpha version: ${version}`);
  return BigInt(match[1]);
};

export async function publishAlpha({
  metadata,
  bytes,
  getPackage,
  getTarball,
  npm,
  smoke,
  isAncestor,
  sleep = setTimeout,
}) {
  const number = runNumber(metadata.version);
  if (
    metadata.package !== name ||
    metadata.sha256 !== digest(bytes) ||
    !/^[0-9a-f]{40}$/.test(metadata.commit_sha ?? '')
  ) {
    throw new Error(
      'Candidate package name or digest does not match its evidence.',
    );
  }
  const temporaryTag = `ci-${metadata.run_id}`;
  if (!/^[0-9]+$/.test(metadata.run_id)) throw new Error('Invalid run ID.');

  const readState = async () => {
    const state = await getPackage();
    if (!state.versions || !state['dist-tags']) {
      throw new Error('Registry metadata is missing versions or dist-tags.');
    }
    return state;
  };
  const waitForState = async (ready, message) => {
    for (let attempt = 0; attempt <= 30; attempt += 1) {
      const state = await readState();
      if (ready(state)) return state;
      if (attempt === 30) throw new Error(message);
      console.log(`${message} Retrying in 10 seconds (${attempt + 1}/30).`);
      await sleep(10000);
    }
  };
  let state = await readState();
  const temporaryVersion = state['dist-tags'][temporaryTag];
  if (temporaryVersion && temporaryVersion !== metadata.version) {
    throw new Error(`Temporary tag ${temporaryTag} points to another version.`);
  }
  const needsPublish = !state.versions[metadata.version];
  if (needsPublish) {
    await npm([
      'publish',
      '--ignore-scripts',
      '--access',
      'public',
      '--tag',
      temporaryTag,
    ]);
  }
  state = await waitForState(
    state =>
      Boolean(state.versions[metadata.version]?.dist?.tarball) &&
      (!needsPublish || state['dist-tags'][temporaryTag] === metadata.version),
    `Published version ${metadata.version} is not visible in the registry.`,
  );
  const published = state.versions?.[metadata.version];
  if (
    published.hpeDesignTokensAlpha?.commit !== metadata.commit_sha ||
    published.hpeDesignTokensAlpha?.runId !== metadata.run_id
  ) {
    throw new Error(
      'Registry metadata does not match the candidate commit and run.',
    );
  }
  const registryBytes = await getTarball(published.dist.tarball);
  if (digest(registryBytes) !== metadata.sha256) {
    throw new Error('Registry tarball does not match the candidate artifact.');
  }
  await smoke(registryBytes);

  state = await readState();
  const current = state['dist-tags']?.alpha;
  let advance = !current;
  if (current) {
    const currentNumber = runNumber(current);
    const currentCommit =
      state.versions?.[current]?.hpeDesignTokensAlpha?.commit;
    if (!/^[0-9a-f]{40}$/.test(currentCommit ?? '')) {
      throw new Error('Current alpha version has no valid source commit.');
    }
    if (currentCommit === metadata.commit_sha) {
      advance = currentNumber < number;
    } else if (await isAncestor(currentCommit, metadata.commit_sha)) {
      advance = true;
    } else if (!(await isAncestor(metadata.commit_sha, currentCommit))) {
      throw new Error(
        'Alpha candidate and current tag have unrelated commit histories.',
      );
    }
  }
  if (advance) {
    await npm(['dist-tag', 'add', `${name}@${metadata.version}`, 'alpha']);
    state = await waitForState(
      state => state['dist-tags'].alpha === metadata.version,
      'Registry alpha tag does not point to the published version.',
    );
  }
  if (state['dist-tags']?.[temporaryTag] === metadata.version) {
    await npm(['dist-tag', 'rm', name, temporaryTag]);
    state = await waitForState(state => {
      const version = state['dist-tags'][temporaryTag];
      if (version && version !== metadata.version) {
        throw new Error(`Temporary tag ${temporaryTag} changed unexpectedly.`);
      }
      return !version;
    }, `Temporary tag ${temporaryTag} is still visible in the registry.`);
  } else if (state['dist-tags']?.[temporaryTag]) {
    throw new Error(`Temporary tag ${temporaryTag} changed unexpectedly.`);
  }
  return { version: metadata.version, alpha: state['dist-tags']?.alpha };
}

async function request(url) {
  const response = await fetch(url, {
    cache: 'no-store',
    headers: { 'Cache-Control': 'no-cache' },
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok)
    throw new Error(`Registry request failed: ${response.status} ${url}`);
  return response;
}

async function main(directory) {
  if (!directory) throw new Error('An artifact directory is required.');
  const metadata = JSON.parse(
    fs.readFileSync(path.join(directory, 'release-metadata.json')),
  );
  const filenames = fs
    .readdirSync(directory)
    .filter(file => file.endsWith('.tgz'));
  if (filenames.length !== 1)
    throw new Error('Expected exactly one candidate tarball.');
  if (
    metadata.version !== `3.0.0-alpha.${process.env.GITHUB_RUN_NUMBER}` ||
    metadata.run_id !== process.env.GITHUB_RUN_ID ||
    metadata.commit_sha !== process.env.GITHUB_SHA
  ) {
    throw new Error(
      'Candidate evidence does not match the current workflow run.',
    );
  }
  const tarball = path.resolve(directory, filenames[0]);
  const result = await publishAlpha({
    metadata,
    bytes: fs.readFileSync(tarball),
    getPackage: async () =>
      (await request(`${registry}?cache-bust=${randomUUID()}`)).json(),
    getTarball: async url => {
      const parsed = new URL(url);
      if (
        parsed.protocol !== 'https:' ||
        parsed.hostname !== 'registry.npmjs.org'
      ) {
        throw new Error(`Unexpected registry tarball URL: ${url}`);
      }
      return Buffer.from(await (await request(url)).arrayBuffer());
    },
    isAncestor: async (ancestor, descendant) => {
      const result = spawnSync('git', [
        'merge-base',
        '--is-ancestor',
        ancestor,
        descendant,
      ]);
      if (result.status === 0) return true;
      if (result.status === 1) return false;
      throw new Error(
        `Unable to compare commits: ${result.stderr?.toString() || result.error}`,
      );
    },
    npm: async args => {
      const command = args[0] === 'publish' ? [...args, tarball] : args;
      execFileSync('npm', command, { stdio: 'inherit' });
    },
    smoke: async bytes => {
      const directory = fs.mkdtempSync(
        path.join(os.tmpdir(), 'tokens-alpha-consumer-'),
      );
      try {
        fs.writeFileSync(
          path.join(directory, 'package.json'),
          '{"private":true}\n',
        );
        fs.writeFileSync(path.join(directory, 'package.tgz'), bytes);
        execFileSync(
          'npm',
          [
            'install',
            '--ignore-scripts',
            '--no-audit',
            '--no-fund',
            './package.tgz',
          ],
          {
            cwd: directory,
            stdio: 'inherit',
          },
        );
        execFileSync(
          process.execPath,
          [
            '--input-type=module',
            '-e',
            "await import('hpe-design-tokens'); await import('hpe-design-tokens/grommet');",
          ],
          {
            cwd: directory,
            stdio: 'inherit',
          },
        );
        execFileSync(
          process.execPath,
          [
            '-e',
            "require('hpe-design-tokens'); require('hpe-design-tokens/grommet');",
          ],
          {
            cwd: directory,
            stdio: 'inherit',
          },
        );
      } finally {
        fs.rmSync(directory, { recursive: true, force: true });
      }
    },
  });
  console.log(
    JSON.stringify({
      ...result,
      commit_sha: metadata.commit_sha,
      sha256: metadata.sha256,
    }),
  );
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      `## Design tokens alpha\n\n- Version: ${result.version}\n- Alpha tag: ${result.alpha}\n- Commit: ${metadata.commit_sha}\n- SHA-256: ${metadata.sha256}\n`,
    );
  }
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  main(process.argv[2]).catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
}
