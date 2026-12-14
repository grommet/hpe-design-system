// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { describe, expect, it } from 'vitest';
import jscodeshift from 'jscodeshift';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import transform from '../transforms/migrate-theme-v8-to-v9-surfaces';

const run = (source, parser = 'babel') => {
  const records = [];
  const output = transform(
    { source, path: 'example.jsx' },
    { jscodeshift: jscodeshift.withParser(parser), report: record => records.push(JSON.parse(record)) },
  );
  return { output, records };
};

describe('surface migration', () => {
  it('uses roles and alternating tones, including aliased imports', () => {
    const source = `import { Page, PageContent, Box as Surface, Layer } from 'grommet';
const App = () => <Page background="background-back"><PageContent>
  <Surface background="background-front">
    <Surface background="background-front" />
  </Surface>
  <Layer background="background-floating">
    <Surface background="background-front" />
  </Layer>
</PageContent></Page>;`;
    const { output, records } = run(source);
    expect(output).not.toContain('background-back');
    expect(output).toContain('background-surface-tone-1');
    expect(output).toContain('background-surface-tone-2');
    expect(output).toContain('background-surface-floating');
    expect(records).toHaveLength(5);
    expect(run(output).output).toBeNull();
  });

  it('does not guess about collection containers, custom wrappers, or spreads', () => {
    const source = `import { Page, Box, DataTable } from 'grommet';
const App = () => <Page><Box background="background-front" pad="medium" round="small"><DataTable /></Box>
  <Custom><Box background="background-front" /></Custom>
  <Box background="background-front" {...props} />
</Page>;`;
    const { output, records } = run(source);
    expect(output).toBeNull();
    expect(records).toHaveLength(3);
    expect(records.every(record => record.action === 'review')).toBe(true);
  });

  it('handles TS generics and reports dynamic values without changing them', () => {
    const source = `import { Page, Box } from 'grommet';
const value = <T>(x: T) => x;
const App = () => <Page><Box background={active ? 'background-front' : 'background-back'} /></Page>;`;
    const { output, records } = run(source, 'tsx');
    expect(output).toBeNull();
    expect(records).toHaveLength(1);
    expect(records.every(record => record.action === 'review')).toBe(true);
  });

  it('reports native and custom collection boundaries for review', () => {
    const source = `import { Page, Box } from 'grommet';
const App = () => <Page>
  <Box background="background-front"><form /></Box>
  <Box background="background-front"><CustomContent /></Box>
</Page>;`;
    const { output, records } = run(source);
    expect(output).toBeNull();
    expect(records).toHaveLength(2);
    expect(records.every(record => record.action === 'review')).toBe(true);
  });

  it('does not interpret computed keys or duplicate props as static backgrounds', () => {
    const source = `import { Page, Box } from 'grommet';
const App = () => <Page>
  <Box background={{ [color]: 'background-front' }} />
  <Box background="background-front" background="other" />
</Page>;`;
    const { output, records } = run(source);
    expect(output).toBeNull();
    expect(records).toHaveLength(2);
    expect(records.every(record => record.action === 'review')).toBe(true);
  });

  it('does not transform shadowed imports or discard background object options', () => {
    const source = `import { Page, Card } from 'grommet';
const Shadowed = ({ Page }) => <Page background="background-back" />;
const App = () => <Page><Card background={{ color: 'background-front', dark: true }} /></Page>;`;
    const { output, records } = run(source);
    expect(output).toBeNull();
    expect(records).toHaveLength(2);
    expect(records.every(record => record.action === 'review')).toBe(true);
  });

  it('creates both reports, preserves sources in dry mode, and protects existing reports', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'surface-codemod-test-'));
    try {
      const source = `import { Page } from 'grommet';\nexport const App = () => <Page background="background-back" />;\n`;
      const file = path.join(dir, 'input.tsx');
      const report = path.join(dir, 'reports', 'migration.md');
      const cli = fileURLToPath(new URL('../bin/cli.js', import.meta.url));
      fs.writeFileSync(file, source);
      const invoke = (...args) => spawnSync(process.execPath, [cli, 'migrate-theme-v8-to-v9-surfaces', file, ...args], { encoding: 'utf8' });
      const dry = invoke('--dry', '--report', report);
      expect(dry.status, dry.stderr).toBe(0);
      expect(fs.readFileSync(file, 'utf8')).toBe(source);
      expect(JSON.parse(fs.readFileSync(report.replace(/\.md$/, '.json'), 'utf8')).records[0].action).toBe('removed-background');
      expect(fs.readFileSync(report, 'utf8')).toContain('Mode: dry');
      const blocked = invoke('--report', report);
      expect(blocked.status).not.toBe(0);
      expect(fs.readFileSync(file, 'utf8')).toBe(source);
      const applied = invoke('--report', report, '--overwrite-report');
      expect(applied.status, applied.stderr).toBe(0);
      expect(fs.readFileSync(file, 'utf8')).not.toContain('background-back');
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it('skips generated directories and symlinks, and fails safely on invalid syntax', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'surface-codemod-test-'));
    try {
      const source = `import { Page } from 'grommet'; export const App = () => <Page background="background-back" />;`;
      const file = path.join(dir, 'input.jsx');
      const generated = path.join(dir, 'node_modules');
      const report = path.join(dir, 'report.md');
      const cli = fileURLToPath(new URL('../bin/cli.js', import.meta.url));
      fs.writeFileSync(file, source);
      fs.mkdirSync(generated);
      fs.writeFileSync(path.join(generated, 'broken.js'), 'this is not valid javascript !!');
      fs.symlinkSync(generated, path.join(dir, 'linked'));
      const invoke = (...args) => spawnSync(process.execPath, [cli, 'migrate-theme-v8-to-v9-surfaces', dir, ...args], { encoding: 'utf8' });
      const scan = invoke('--scan', '--report', report);
      expect(scan.status, scan.stderr).toBe(0);
      expect(fs.readFileSync(file, 'utf8')).toBe(source);
      expect(JSON.parse(fs.readFileSync(report.replace(/\.md$/, '.json'), 'utf8')).mode).toBe('scan');
      const broken = path.join(dir, 'broken.ts');
      fs.writeFileSync(broken, 'const = ;');
      const invalid = invoke('--report', path.join(dir, 'invalid.md'));
      expect(invalid.status).not.toBe(0);
      expect(fs.readFileSync(file, 'utf8')).toBe(source);
      expect(fs.existsSync(path.join(dir, 'invalid.md'))).toBe(false);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});
