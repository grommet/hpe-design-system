// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { describe, it } from 'node:test';
import { publishAlpha } from './publish-design-tokens-alpha.mjs';

function fixture(current = '3.0.0-alpha.1') {
  const bytes = Buffer.from('candidate');
  const previousCommit = 'a'.repeat(40);
  const candidateCommit = 'b'.repeat(40);
  const laterCommit = 'c'.repeat(40);
  const metadata = {
    package: 'hpe-design-tokens',
    version: '3.0.0-alpha.2',
    run_id: '42',
    commit_sha: candidateCommit,
    sha256: createHash('sha256').update(bytes).digest('hex'),
  };
  const state = {
    versions: {
      [current]: {
        hpeDesignTokensAlpha: {
          commit: current === '3.0.0-alpha.3' ? laterCommit : previousCommit,
        },
      },
    },
    'dist-tags': { latest: '2.5.0', alpha: current },
  };
  const commands = [];
  const waits = [];
  const options = {
    metadata,
    bytes,
    getPackage: async () => structuredClone(state),
    getTarball: async () => bytes,
    smoke: async () => {},
    sleep: async milliseconds => {
      waits.push(milliseconds);
    },
    isAncestor: async (ancestor, descendant) =>
      [previousCommit, candidateCommit, laterCommit].indexOf(ancestor) <
      [previousCommit, candidateCommit, laterCommit].indexOf(descendant),
    npm: async args => {
      commands.push(args);
      if (args[0] === 'publish') {
        state.versions[metadata.version] = {
          dist: { tarball: 'registry-url' },
          hpeDesignTokensAlpha: {
            commit: candidateCommit,
            runId: metadata.run_id,
          },
        };
        state['dist-tags']['ci-42'] = metadata.version;
      } else if (args[1] === 'add') {
        state['dist-tags'].alpha = metadata.version;
      } else if (args[1] === 'rm') {
        delete state['dist-tags']['ci-42'];
      }
    },
  };
  return { options, state, commands, waits };
}

describe('alpha publication', () => {
  it('publishes the tested tarball and advances only alpha', async () => {
    const { options, state, commands } = fixture();
    await publishAlpha(options);
    assert.equal(state['dist-tags'].alpha, options.metadata.version);
    assert.equal(state['dist-tags'].latest, '2.5.0');
    assert.equal(state['dist-tags']['ci-42'], undefined);
    assert.deepEqual(
      commands.map(args => args.slice(0, 2)),
      [
        ['publish', '--ignore-scripts'],
        ['dist-tag', 'add'],
        ['dist-tag', 'rm'],
      ],
    );
  });

  it('does not move the tag backward when an older run finishes later', async () => {
    const { options, state, commands } = fixture('3.0.0-alpha.3');
    await publishAlpha(options);
    assert.equal(state['dist-tags'].alpha, '3.0.0-alpha.3');
    assert.equal(
      commands.some(args => args[1] === 'add'),
      false,
    );
    assert.equal(state['dist-tags']['ci-42'], undefined);
  });

  it('waits beyond 40 seconds for complete publication metadata and the temporary tag', async () => {
    const { options, commands, waits } = fixture();
    const getPackage = options.getPackage;
    let reads = 0;
    options.getPackage = async () => {
      const state = await getPackage();
      if (commands.at(-1)?.[0] === 'publish') {
        reads += 1;
        if (reads <= 5) delete state.versions[options.metadata.version];
        else if (reads === 6)
          delete state.versions[options.metadata.version].dist.tarball;
        else if (reads === 7) delete state['dist-tags']['ci-42'];
      }
      return state;
    };
    const result = await publishAlpha(options);
    assert.equal(result.alpha, options.metadata.version);
    assert.deepEqual(waits, Array(7).fill(10000));
    assert.equal(commands.filter(args => args[0] === 'publish').length, 1);
    assert.equal(commands.at(-1)[1], 'rm');
  });

  it('waits for alpha promotion and temporary tag removal to propagate', async () => {
    const { options, commands, waits, state } = fixture();
    state['dist-tags']['ci-older-run'] = '3.0.0-alpha.1';
    const getPackage = options.getPackage;
    let promotionReads = 0;
    let cleanupReads = 0;
    options.getPackage = async () => {
      const snapshot = await getPackage();
      if (commands.at(-1)?.[1] === 'add' && promotionReads++ < 3)
        snapshot['dist-tags'].alpha = '3.0.0-alpha.1';
      if (commands.at(-1)?.[1] === 'rm' && cleanupReads++ < 2)
        snapshot['dist-tags']['ci-42'] = options.metadata.version;
      return snapshot;
    };
    const result = await publishAlpha(options);
    assert.equal(result.alpha, options.metadata.version);
    assert.deepEqual(waits, Array(5).fill(10000));
    assert.equal(state['dist-tags']['ci-42'], undefined);
    assert.equal(state['dist-tags']['ci-older-run'], '3.0.0-alpha.1');
  });

  it('fails explicitly after five minutes of polling each registry mutation', async () => {
    for (const phase of ['publish', 'add', 'rm']) {
      const { options, commands, waits } = fixture();
      const getPackage = options.getPackage;
      options.getPackage = async () => {
        const state = await getPackage();
        const command = commands.at(-1);
        if (phase === 'publish' && command?.[0] === 'publish')
          delete state.versions[options.metadata.version];
        if (phase === 'add' && command?.[1] === 'add')
          state['dist-tags'].alpha = '3.0.0-alpha.1';
        if (phase === 'rm' && command?.[1] === 'rm')
          state['dist-tags']['ci-42'] = options.metadata.version;
        return state;
      };
      await assert.rejects(
        publishAlpha(options),
        phase === 'publish'
          ? /not visible/
          : phase === 'add'
            ? /alpha tag does not point/
            : /Temporary tag ci-42 is still visible/,
      );
      assert.deepEqual(waits, Array(30).fill(10000));
      assert.equal(
        phase === 'publish' ? commands.at(-1)[0] : commands.at(-1)[1],
        phase,
      );
    }
  });

  it('fails closed if the temporary tag changes during cleanup verification', async () => {
    const { options, commands, waits } = fixture();
    const getPackage = options.getPackage;
    options.getPackage = async () => {
      const state = await getPackage();
      if (commands.at(-1)?.[1] === 'rm')
        state['dist-tags']['ci-42'] = '3.0.0-alpha.99';
      return state;
    };
    await assert.rejects(publishAlpha(options), /ci-42 changed unexpectedly/);
    assert.deepEqual(waits, []);
  });

  it('reuses an already published identical artifact after a partial failure', async () => {
    const { options, state, commands } = fixture();
    state.versions[options.metadata.version] = {
      dist: { tarball: 'registry-url' },
      hpeDesignTokensAlpha: {
        commit: options.metadata.commit_sha,
        runId: options.metadata.run_id,
      },
    };
    state['dist-tags']['ci-42'] = options.metadata.version;
    await publishAlpha(options);
    assert.equal(
      commands.some(args => args[0] === 'publish'),
      false,
    );
    assert.equal(state['dist-tags'].alpha, options.metadata.version);
    assert.equal(state['dist-tags']['ci-42'], undefined);
  });

  it('does not advance alpha if registry bytes or consumer validation fail', async () => {
    for (const failure of ['bytes', 'consumer']) {
      const { options, state, commands } = fixture();
      if (failure === 'bytes')
        options.getTarball = async () => Buffer.from('different');
      else
        options.smoke = async () => {
          throw new Error('consumer failed');
        };
      await assert.rejects(publishAlpha(options));
      assert.equal(state['dist-tags'].alpha, '3.0.0-alpha.1');
      assert.equal(
        commands.some(args => args[1] === 'add'),
        false,
      );
    }
  });

  it('uses commit order rather than workflow run numbers when runs arrive out of order', async () => {
    const { options, state } = fixture('3.0.0-alpha.3');
    state.versions['3.0.0-alpha.3'].hpeDesignTokensAlpha.commit = 'a'.repeat(
      40,
    );
    await publishAlpha(options);
    assert.equal(state['dist-tags'].alpha, options.metadata.version);
  });

  it('fails closed for registry errors and unexpected alpha versions', async () => {
    const unavailable = fixture();
    unavailable.options.getPackage = async () => {
      throw new Error('registry unavailable');
    };
    await assert.rejects(
      publishAlpha(unavailable.options),
      /registry unavailable/,
    );
    assert.deepEqual(unavailable.commands, []);

    const unexpected = fixture('3.0.0-beta.1');
    await assert.rejects(
      publishAlpha(unexpected.options),
      /Unexpected alpha version/,
    );
    assert.equal(unexpected.state['dist-tags'].alpha, '3.0.0-beta.1');
  });

  it('does not advance alpha when registry metadata is incomplete', async () => {
    const { options, state, commands } = fixture();
    let reads = 0;
    const getPackage = options.getPackage;
    options.getPackage = async () => {
      reads += 1;
      return reads === 3 ? { versions: state.versions } : getPackage();
    };
    await assert.rejects(
      publishAlpha(options),
      /missing versions or dist-tags/,
    );
    assert.equal(state['dist-tags'].alpha, '3.0.0-alpha.1');
    assert.equal(
      commands.some(args => args[1] === 'add'),
      false,
    );
  });

  it('rejects candidate evidence that does not match the artifact', async () => {
    const { options, commands } = fixture();
    options.metadata.sha256 = 'wrong';
    await assert.rejects(publishAlpha(options), /digest/);
    assert.deepEqual(commands, []);
  });
});
