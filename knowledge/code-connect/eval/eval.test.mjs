import assert from 'node:assert/strict';
import { mkdtemp, readFile, realpath, rm, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import {
  runBuild,
  scoreSource,
  summarizeRuns,
  writeRunRecord,
} from './eval.mjs';

const evalDirectory = path.dirname(fileURLToPath(import.meta.url));
const appDashboardFixture = JSON.parse(
  await readFile(
    path.join(evalDirectory, 'fixtures/app-dashboard/fixture.json'),
    'utf8',
  ),
);
const buttonSmokeFixture = JSON.parse(
  await readFile(
    path.join(evalDirectory, 'fixtures/button-smoke/fixture.json'),
    'utf8',
  ),
);
const fixture = name =>
  readFile(path.join(evalDirectory, 'fixtures', name), 'utf8');

test('counts mapped components through aliased imports', async () => {
  const metrics = scoreSource(
    await fixture('passing-page.jsx'),
    appDashboardFixture,
  );
  assert.equal(metrics.coverage.coveredTotal, 22);
  assert.equal(metrics.coverage.percent, 100);
  assert.deepEqual(metrics.coverage.components.Button, {
    expected: 21,
    actual: 21,
    covered: 21,
  });
  assert.deepEqual(metrics.coverage.components.Menu, {
    expected: 1,
    actual: 1,
    covered: 1,
  });
  assert.deepEqual(metrics.imports.disallowed, []);
  assert.equal(metrics.hygiene.clean, true);
});

test('scores the single Button smoke target', async () => {
  const source = `import { Button as Action } from 'grommet';
    export default () => <Action label="Label" primary size="small" />;`;
  const metrics = scoreSource(source, buttonSmokeFixture);
  assert.equal(metrics.coverage.coveredTotal, 1);
  assert.equal(metrics.coverage.percent, 100);
});

test('reports coverage, import, and hygiene failures', async () => {
  const metrics = scoreSource(
    await fixture('failing-page.jsx'),
    appDashboardFixture,
  );
  assert.equal(metrics.coverage.coveredTotal, 2);
  assert.deepEqual(metrics.imports.disallowed, ['not-allowed-package']);
  assert.deepEqual(metrics.hygiene.counts, {
    'inline-style': 1,
    'hard-coded-color': 2,
    'pixel-value': 2,
  });
});

test('checks dynamic imports and flags unresolved specifiers', () => {
  const source = `
    import 'grommet';
    import('not-allowed-package/subpath');
    import('@hpe-design/icons-grommet');
    import('./local');
    import(packageName);
    import(\`prefix/\${name}\`);
  `;
  const { imports } = scoreSource(source, buttonSmokeFixture);
  assert.deepEqual(imports.packages, [
    '@hpe-design/icons-grommet',
    'grommet',
    'not-allowed-package',
  ]);
  assert.deepEqual(imports.disallowed, ['not-allowed-package']);
  assert.deepEqual(imports.unresolved, [{ line: 6 }, { line: 7 }]);
});

test('checks hard-coded values nested in the border prop', () => {
  [appDashboardFixture, buttonSmokeFixture].forEach(target => {
    const source = `import { Box } from 'grommet';
      export default () => <Box border={{ color: '#ffffff', size: '2px' }} />;`;
    const { hygiene } = scoreSource(source, target);
    assert.equal(hygiene.clean, false);
    assert.deepEqual(hygiene.counts, {
      'hard-coded-color': 1,
      'pixel-value': 1,
    });
  });

  const tokenSource = `import { Box } from 'grommet';
    export default () => <Box border={{ color: 'border', side: 'bottom' }} />;`;
  assert.equal(
    scoreSource(tokenSource, appDashboardFixture).hygiene.clean,
    true,
  );
});

test('finds literal local constants used in checked props with correct scope', () => {
  const source = `
    const color = '#fff';
    const size = '2px';
    const unused = '#000';
    const View = () => <Box background={color} border={{ size }} />;
    const Shadowed = (color) => <Box background={color} />;
    const Token = () => { const color = 'background'; return <Box background={color} />; };
  `;
  const { hygiene } = scoreSource(source, buttonSmokeFixture);
  assert.deepEqual(hygiene.counts, { 'hard-coded-color': 1, 'pixel-value': 1 });
  assert.deepEqual(
    hygiene.findings.map(finding => finding.line),
    [5, 5],
  );
});

test('flags mapped components rendered inside iteration callbacks', () => {
  const source = `import { Button } from 'grommet';
    export default () => (
      <>
        <Button label="Save" />
        {['a', 'b', 'c'].map(label => <Button key={label} label={label} />)}
      </>
    );`;
  const { coverage } = scoreSource(source, buttonSmokeFixture);
  assert.equal(coverage.components.Button.actual, 2);
  assert.deepEqual(coverage.loopRendered, [{ component: 'Button', line: 5 }]);

  const flat = scoreSource(
    `import { Button } from 'grommet';
      export default () => <Button label="Save" />;`,
    buttonSmokeFixture,
  );
  assert.deepEqual(flat.coverage.loopRendered, []);
});

test('ignores ordinary text and unconfigured props', () => {
  const source =
    'export default () => <div title="24px #fff rgb(0,0,0)" ' +
    'data-size="10px" width="100%">#000</div>';
  const metrics = scoreSource(source, appDashboardFixture);
  assert.equal(metrics.hygiene.clean, true);
});

test('captures successful and failed build results', () => {
  assert.equal(runBuild('node -e "process.exit(0)"').status, 'pass');
  const failure = runBuild('node -e "process.exit(7)"');
  assert.equal(failure.status, 'fail');
  assert.equal(failure.exitCode, 7);
});

test('records relative build paths without changing the execution directory', () => {
  const repoRoot = path.resolve(evalDirectory, '../../..');
  const cwd = path.join(repoRoot, 'sandbox/grommet-app');
  const build = runBuild(
    `node -e "console.log(process.cwd()); console.error(process.cwd())"`,
    cwd,
  );
  assert.equal(build.status, 'pass');
  assert.equal(build.cwd, 'sandbox/grommet-app');
  const expectedLogPath = `.${path.sep}${path.join('sandbox', 'grommet-app')}`;
  assert.equal(build.stdout.trim(), expectedLogPath);
  assert.equal(build.stderr.trim(), expectedLogPath);
});

test('writes records without overwriting and summarizes per fixture', async () => {
  assert.deepEqual(summarizeRuns([], appDashboardFixture.id).conditions, {});
  const directory = await mkdtemp(path.join(os.tmpdir(), 'code-connect-eval-'));
  const record = {
    fixtureId: appDashboardFixture.id,
    runId: 'first-run',
    condition: 'mcp-cc',
    metadata: { isEvaluation: true },
    metrics: {
      coverage: { percent: 100 },
      hygiene: { clean: true },
      imports: { packages: ['grommet'] },
    },
    build: { status: 'pass' },
  };
  try {
    const recordPath = await writeRunRecord(directory, record);
    await assert.rejects(writeRunRecord(directory, record), { code: 'EEXIST' });
    assert.deepEqual(JSON.parse(await readFile(recordPath, 'utf8')), record);

    const summary = summarizeRuns(
      [
        record,
        {
          ...record,
          fixtureId: 'another-page',
          condition: 'screenshot',
        },
        {
          ...record,
          runId: 'tooling-check',
          metadata: { isEvaluation: false },
          metrics: {
            ...record.metrics,
            coverage: { percent: 0 },
          },
        },
      ],
      appDashboardFixture.id,
    );
    assert.equal(summary.fixtureId, appDashboardFixture.id);
    assert.equal(summary.conditions['mcp-cc'].runCount, 1);
    assert.equal(summary.conditions['mcp-cc'].meanCoveragePercent, 100);
    assert.equal(summary.conditions.screenshot, undefined);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test('summarizes explicit retries without hiding failed evaluations', () => {
  const first = {
    fixtureId: 'fixture',
    runNumber: 1,
    runId: 'first',
    condition: 'mcp-cc',
    metadata: { isEvaluation: true },
    metrics: {
      coverage: { percent: 0 },
      hygiene: { clean: false },
      imports: { packages: [] },
    },
    build: { status: 'fail' },
  };
  const retry = {
    ...first,
    runId: 'retry',
    metadata: {
      isEvaluation: true,
      supersedes: 'first',
      supersedeReason: 'Sandbox setup failed',
    },
    metrics: { ...first.metrics, coverage: { percent: 100 } },
    build: { status: 'pass' },
  };
  const summary = summarizeRuns([first, retry], 'fixture');
  assert.equal(summary.conditions['mcp-cc'].runCount, 1);
  assert.equal(summary.conditions['mcp-cc'].meanCoveragePercent, 100);
  assert.equal(
    summarizeRuns([first], 'fixture').conditions['mcp-cc'].buildPasses,
    0,
  );
  assert.throws(
    () => summarizeRuns([first, { ...retry, metadata: {} }], 'fixture'),
    /Duplicate active run number/,
  );
  assert.throws(
    () =>
      summarizeRuns(
        [
          first,
          { ...retry, metadata: { ...retry.metadata, supersedes: 'missing' } },
        ],
        'fixture',
      ),
    /Invalid superseded run/,
  );
  assert.throws(
    () =>
      summarizeRuns(
        [{ ...first, build: { status: 'pass' } }, retry],
        'fixture',
      ),
    /Invalid superseded run/,
  );
});

test('records an explicit CLI retry and summarizes only the replacement', async () => {
  const directory = await mkdtemp(
    path.join(os.tmpdir(), 'code-connect-retry-'),
  );
  const script = path.join(evalDirectory, 'eval.mjs');
  const args = [
    script,
    'score',
    '--source',
    path.join(evalDirectory, 'fixtures/passing-page.jsx'),
    '--condition',
    'mcp-cc',
    '--build',
    'node -e "process.exit(7)"',
    '--model',
    'test-model',
    '--prompt',
    'test prompt',
    '--run-number',
    '1',
    '--results-dir',
    directory,
  ];
  try {
    const first = spawnSync(process.execPath, [...args, '--run-id', 'first'], {
      encoding: 'utf8',
    });
    assert.equal(first.status, 1, first.stderr);
    assert.equal(JSON.parse(first.stdout).build.status, 'fail');

    const retry = spawnSync(
      process.execPath,
      [
        ...args,
        '--build',
        'node -e "process.exit(0)"',
        '--run-id',
        'retry',
        '--supersedes',
        'first',
        '--supersede-reason',
        'Sandbox setup failure',
      ],
      { encoding: 'utf8' },
    );
    assert.equal(retry.status, 0, retry.stderr);
    const summary = spawnSync(
      process.execPath,
      [script, 'summary', '--results-dir', directory],
      { encoding: 'utf8' },
    );
    assert.equal(summary.status, 0, summary.stderr);
    const condition = JSON.parse(summary.stdout).conditions['mcp-cc'];
    assert.equal(condition.runCount, 1);
    assert.equal(condition.buildPasses, 1);
    const firstPath = path.join(
      directory,
      'runs/app-dashboard-mcp-cc-first.json',
    );
    assert.equal(
      JSON.parse(await readFile(firstPath, 'utf8')).build.status,
      'fail',
    );
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test('fails the score command for an unresolved dynamic import', async () => {
  const directory = await mkdtemp(
    path.join(os.tmpdir(), 'code-connect-import-'),
  );
  const sourcePath = path.join(directory, 'Example.jsx');
  try {
    await writeFile(sourcePath, 'export default () => import(packageName);');
    const result = spawnSync(
      process.execPath,
      [
        path.join(evalDirectory, 'eval.mjs'),
        'score',
        '--source',
        sourcePath,
        '--condition',
        'screenshot',
        '--build',
        'node -e "process.exit(0)"',
        '--model',
        'test-model',
        '--prompt',
        'test prompt',
        '--run-number',
        '1',
        '--results-dir',
        directory,
      ],
      { encoding: 'utf8' },
    );
    assert.equal(result.status, 1, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout).metrics.imports.unresolved, [
      { line: 1 },
    ]);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test('scores and builds from paths with spaces without changing the source path', async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'code connect path '));
  const sourcePath = path.join(
    directory,
    process.platform === 'win32' ? 'Example.jsx' : 'Example\\literal.jsx',
  );
  const buildScript = path.join(directory, 'build script.cjs');
  const source = `
    const color = '#fff';
    const size = '2px';
    export default () => <Box background={color} border={{ size }} />;
  `;
  try {
    await writeFile(sourcePath, source);
    await writeFile(buildScript, 'process.stdout.write(process.cwd());');
    const result = spawnSync(
      process.execPath,
      [
        path.join(evalDirectory, 'eval.mjs'),
        'score',
        '--source',
        sourcePath,
        '--fixture',
        path.join(evalDirectory, 'fixtures/button-smoke/fixture.json'),
        '--condition',
        'screenshot',
        '--build',
        `node "${buildScript}"`,
        '--cwd',
        directory,
        '--model',
        'test-model',
        '--prompt',
        'test prompt',
        '--run-number',
        '1',
        '--results-dir',
        directory,
      ],
      { encoding: 'utf8' },
    );
    assert.equal(result.status, 0, result.stderr);
    const record = JSON.parse(result.stdout);
    assert.equal(record.build.status, 'pass');
    assert.equal(await realpath(record.build.stdout), await realpath(directory));
    assert.deepEqual(record.metrics.hygiene.counts, {
      'hard-coded-color': 1,
      'pixel-value': 1,
    });
    const expectedPath = path
      .relative(path.resolve(evalDirectory, '../../..'), sourcePath)
      .split(path.sep)
      .join('/');
    assert.equal(record.metadata.outputPath, expectedPath);
    assert.equal(record.metadata.source, expectedPath);
    if (process.platform !== 'win32')
      assert.ok(record.metadata.outputPath.endsWith('Example\\literal.jsx'));
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test('records CLI run provenance', async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'code connect cli '));
  const promptPath = path.join(directory, 'prompt file.txt');
  const prompt = 'Use the supplied Figma design as the implementation target.';
  const repoRoot = path.resolve(evalDirectory, '../../..');
  const sourcePath = path.join(evalDirectory, 'fixtures/passing-page.jsx');
  await writeFile(promptPath, prompt);

  try {
    const result = spawnSync(
      process.execPath,
      [
        path.join(evalDirectory, 'eval.mjs'),
        'score',
        '--source',
        sourcePath,
        '--condition',
        'screenshot',
        '--fixture',
        path.join(evalDirectory, 'fixtures/app-dashboard/fixture.json'),
        '--build',
        'node -e "process.exit(0)"',
        '--cwd',
        repoRoot,
        '--results-dir',
        path.join(directory, 'results'),
        '--run-number',
        '2',
        '--run-id',
        'provenance-check',
        '--model',
        'test-model',
        '--prompt-file',
        promptPath,
        '--mapping-commit',
        'test-mapping-commit',
      ],
      { cwd: repoRoot, encoding: 'utf8' },
    );
    assert.equal(result.status, 0, result.stderr);

    const recordPath = path.join(
      directory,
      'results/runs/app-dashboard-screenshot-provenance-check.json',
    );
    const record = JSON.parse(await readFile(recordPath, 'utf8'));
    assert.equal(record.schemaVersion, 1);
    assert.equal(record.fixtureId, appDashboardFixture.id);
    assert.equal(record.runNumber, 2);
    assert.equal(record.metadata.model, 'test-model');
    assert.equal(record.metadata.prompt, prompt);
    assert.equal(record.metadata.figmaFileKey, '4iURKcNplsUigS8LcGtVH0');
    assert.equal(record.metadata.figmaNodeId, '1:978');
    assert.equal(record.metadata.mappingCommit, 'test-mapping-commit');
    assert.equal(
      record.metadata.outputPath,
      'knowledge/code-connect/eval/fixtures/passing-page.jsx',
    );
    assert.equal(record.metadata.source, record.metadata.outputPath);
    assert.equal(
      record.metadata.promptFile,
      path.relative(repoRoot, promptPath).split(path.sep).join('/'),
    );
    assert.equal(
      record.metadata.fixtureFile,
      'knowledge/code-connect/eval/fixtures/app-dashboard/fixture.json',
    );
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test('rejects unknown options instead of silently using the default fixture', () => {
  const script = path.join(evalDirectory, 'eval.mjs');
  const result = spawnSync(
    process.execPath,
    [script, 'summary', '--fixtur', 'example.json'],
    { encoding: 'utf8' },
  );
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Unknown option: --fixtur/);
});
