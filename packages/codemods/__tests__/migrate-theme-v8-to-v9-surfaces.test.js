// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
/* eslint-disable max-len */
import { describe, expect, it } from 'vitest';
import jscodeshift from 'jscodeshift';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'cross-spawn';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import transform from '../transforms/migrate-theme-v8-to-v9-surfaces';

const createDirectoryLink = (target, linkPath) => {
  fs.symlinkSync(target, linkPath, process.platform === 'win32' ? 'junction' : 'dir');
};

const run = (source, parser = 'babel') => {
  const records = [];
  const output = transform(
    { source, path: 'example.jsx' },
    { jscodeshift: jscodeshift.withParser(parser), report: record => records.push(JSON.parse(record)) },
  );
  return { output, records };
};

describe('surface migration', () => {
  it('maps front to tone 1 even when nested and preserves floating roots', () => {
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
    expect(output).toContain('<Page background="background-surface-base">');
    expect(output).toContain('background-surface-tone-1');
    expect(output).not.toContain('background-surface-tone-2');
    expect(output).toContain('background-surface-floating');
    expect(records).toHaveLength(5);
    expect(run(output).output).toBeNull();
  });

  it('maps front across collection containers, custom wrappers and spreads', () => {
    const source = `import { Page, Box, DataTable } from 'grommet';
const App = () => <Page><Box background="background-front" pad="medium" round="small"><DataTable /></Box>
  <Custom><Box background="background-front" /></Custom>
  <Box background="background-front" {...props} />
</Page>;`;
    const { output, records } = run(source);
    expect(output).toContain('<Custom><Box background="background-surface-tone-1" /></Custom>');
    expect(output).toContain('<Box background="background-surface-tone-1" {...props} />');
    expect(records).toHaveLength(3);
    expect(records.every(record => record.action === 'mapped-background' && record.assumed)).toBe(true);
  });

  it('maps unproven front and back defaults while preserving spreads and object options', () => {
    const source = `import { Box } from 'grommet';
const Front = props => <Box background="background-front" {...props} />;
const Back = props => <Box {...props} background={{ color: 'background-back', dark: true }} />;`;
    const { output, records } = run(source);
    expect(output).toContain('background="background-surface-tone-1" {...props}');
    expect(output).toMatch(/\{\.\.\.props\} background=\{\{\s*color: ["']background-surface-base["'],\s*dark: true\s*\}\}/);
    expect(records).toHaveLength(2);
    expect(records.every(record => record.assumed && record.reason.includes('review'))).toBe(true);
    expect(run(output).output).toBeNull();
  });

  it('keeps role-based handling for non-root back while mapping all front to tone 1', () => {
    const source = `import { Page, Box } from 'grommet';
const Known = props => <Page><Box background="background-back"><Box background="background-front" {...props} /></Box></Page>;
const Unknown = () => <Box background="background-front"><Box background="background-front" /></Box>;`;
    const { output, records } = run(source);
    expect(output).toContain('<Page><Box background="background-surface-tone-1"><Box background="background-surface-tone-1" {...props} /></Box></Page>');
    expect(output).toContain('<Box background="background-surface-tone-1"><Box background="background-surface-tone-1" /></Box>');
    expect(records.map(record => !!record.assumed)).toEqual([false, true, true, true]);
  });

  it('maps conditional front values and reports unresolved non-root back values', () => {
    const source = `import { Page, Box } from 'grommet';
const value = <T>(x: T) => x;
const App = () => <Page><Box background={active ? 'background-front' : 'background-back'} /></Page>;`;
    const { output, records } = run(source, 'tsx');
    expect(output).toMatch(/active \? ["']background-surface-tone-1["'] : ["']background-back["']/);
    expect(records.map(record => record.action)).toEqual(['mapped-background', 'review']);
  });

  it('maps front for native and custom collection boundaries', () => {
    const source = `import { Page, Box } from 'grommet';
const App = () => <Page>
  <Box background="background-front"><form /></Box>
  <Box background="background-front"><CustomContent /></Box>
</Page>;`;
    const { output, records } = run(source);
    expect(output.match(/background-surface-tone-1/g)).toHaveLength(2);
    expect(records).toHaveLength(2);
    expect(records.every(record => record.assumed)).toBe(true);
  });

  it('reviews computed keys but maps explicit duplicate background props', () => {
    const source = `import { Page, Box } from 'grommet';
const App = () => <Page>
  <Box background={{ [color]: 'background-front' }} />
  <Box background="background-front" background="other" />
</Page>;`;
    const { output, records } = run(source);
    expect(output).toContain('background="background-surface-tone-1" background="other"');
    expect(records).toHaveLength(2);
    expect(records.map(record => record.action)).toEqual(['review', 'mapped-background']);
  });

  it('reviews shadowed root imports and retains background object options', () => {
    const source = `import { Page, Card } from 'grommet';
const Shadowed = ({ Page }) => <Page background="background-back" />;
const App = () => <Page><Card background={{ color: 'background-front', dark: true }} /></Page>;`;
    const { output, records } = run(source);
    expect(output).toContain('<Page background="background-back" />');
    expect(output).toContain('background-surface-tone-1');
    expect(output).toContain('dark: true');
    expect(records).toHaveLength(2);
    expect(records.map(record => record.action)).toEqual(['review', 'mapped-background']);
  });

  it('maps root back in static and conditional values without touching unrelated literals', () => {
    const source = `import { Grommet as App, Main, Page, PageContent, Box } from 'grommet';
const label = 'background-front';
const AppView = () => <App background={enabled ? 'background-back' : undefined}>
  <Box background="background-back"><Main background="background-back">
    <Page background={{ color: 'background-back', dark: true }}>
      <PageContent background="background-back" />
    </Page>
  </Main></Box>
</App>;
const CustomView = () => <Custom background={active ? 'background-front' : other} label="background-front" />;`;
    const { output, records } = run(source);
    expect(output.match(/background-surface-base/g)).toHaveLength(5);
    expect(output).toMatch(/enabled \? ["']background-surface-base["'] : undefined/);
    expect(output).toMatch(/active \? ["']background-surface-tone-1["'] : other/);
    expect(output).toContain("const label = 'background-front'");
    expect(output).toContain('label="background-front"');
    expect(records.filter(record => record.action === 'mapped-background')).toHaveLength(6);
    expect(records.filter(record => record.action === 'review')).toHaveLength(3);
    expect(run(output).output).toBeNull();
  });

  it('does not rewrite a legacy token passed to an opaque background function', () => {
    const source = 'const View = () => <Custom background={resolve(\'background-front\')} />;';
    const { output, records } = run(source);
    expect(output).toBeNull();
    expect(records).toHaveLength(1);
    expect(records[0].action).toBe('review');
  });

  it('maps static template strings and light/dark color values without changing other options', () => {
    const source = "const View = () => <Custom background={{ color: { light: `background-front`, dark: 'background-front' }, image: 'background-front' }} />;";
    const { output, records } = run(source);
    expect(output).toContain('`background-surface-tone-1`');
    expect(output).toMatch(/dark: ["']background-surface-tone-1["']/);
    expect(output).toContain("image: 'background-front'");
    expect(records.filter(record => record.action === 'mapped-background')).toHaveLength(2);
    expect(records.filter(record => record.action === 'review')).toHaveLength(1);
    expect(run(output).output).toBeNull();
  });

  it.each([
    ['string', 'const cardBackground = "background-front";'],
    ['template', 'const cardBackground = `background-front`;'],
  ])('reports a static %s variable once', (_, source) => {
    const { output, records } = run(source);
    expect(output).toBeNull();
    expect(records).toHaveLength(1);
    expect(records[0]).toMatchObject({
      action: 'review', original: 'background-front', line: 1,
    });
  });

  it('reports each unhandled string or template once without duplicating mapped templates', () => {
    const source = `const back = 'background-back';
const floating = 'background-floating';
const front = \`background-front\`;
const View = () => <Box background={\`background-floating\`} />;`;
    const { output, records } = run(source);
    expect(output).toContain('`background-surface-floating`');
    expect(output).toContain('const front = `background-front`');
    expect(records.filter(record => record.action === 'review').map(record => record.original))
      .toEqual(['background-back', 'background-floating', 'background-front']);
    expect(records.filter(record => record.action === 'mapped-background')).toHaveLength(1);
  });

  it('leaves interpolated background templates unchanged and reports their use', () => {
    const identifier = 'variant';
    const source = `const token = \`background-\${${identifier}}\`; const View = () => <Box background={token} />;`;
    const { output, records } = run(source);
    expect(output).toBeNull();
    expect(records).toHaveLength(1);
    expect(records[0]).toMatchObject({ action: 'review', original: '<dynamic>' });
  });

  it('maps floating backgrounds on custom and nested components but leaves other references alone', () => {
    const source = `import { Box } from 'grommet';
const label = 'background-floating';
const View = props => <Box background="background-front">
  <Box background={{ color: 'background-floating', dark: true }} {...props}><Custom /></Box>
  <Custom background={active ? 'background-floating' : \`background-floating\`} />
</Box>;`;
    const { output, records } = run(source);
    expect(output.match(/background-surface-floating/g)).toHaveLength(3);
    expect(output).toContain("const label = 'background-floating'");
    expect(output).toContain('dark: true');
    expect(records.filter(record => record.original === 'background-floating' &&
      record.action === 'mapped-background')).toHaveLength(3);
    expect(records.filter(record => record.original === 'background-floating' &&
      record.action === 'review')).toHaveLength(1);
    expect(run(output).output).toBeNull();
  });

  it('maps every legacy background on a floating root to the floating surface', () => {
    const source = `import { Layer, Drop as Popover, Box } from 'grommet';
const View = props => <>
  <Layer background="background-front"><CustomForm /></Layer>
  <Layer background={{ color: 'background-back', opacity: 'strong' }} {...props} />
  <Popover background={open ? 'background-front' : 'background-floating'} />
  <Layer><Box background="background-front" /></Layer>
</>;`;
    const { output, records } = run(source);
    expect(output.match(/background-surface-floating/g)).toHaveLength(4);
    expect(output).toContain('<Layer><Box background="background-surface-tone-1" /></Layer>');
    expect(records.filter(record => record.replacement === 'background-surface-floating')
      .every(record => record.action === 'mapped-background' && !record.assumed)).toBe(true);
    expect(run(output).output).toBeNull();
  });

  it('counts each ancestor once when alternating tones under a card', () => {
    const source = `import { Page, PageContent, Card, Box } from 'grommet';
const App = () => <Page><PageContent>
  <Card><Box background="background-back" /></Card>
  <Card><Card background="background-back"><Box background="background-back" /></Card></Card>
</PageContent></Page>;`;
    const { output } = run(source);
    expect(output).toContain('<Card><Box background="background-surface-tone-2" /></Card>');
    expect(output).toContain('<Card><Card background="background-surface-tone-2"><Box background="background-surface-tone-1" /></Card></Card>');
  });

  it('names the table, list, or form behind a mapped front surface', () => {
    const source = `import { Page, Box, DataTable, List } from 'grommet';
const App = () => <Page>
  <Box background="background-front" pad="medium"><DataTable /></Box>
  <Box background="background-front"><form /></Box>
  <List background="background-front" />
  <Box background="background-front"><Box /></Box>
</Page>;`;
    const { records } = run(source);
    expect(records.map(record => record.collection)).toEqual(['DataTable', 'form', 'List', undefined]);
    expect(records.every(record => record.action === 'mapped-background' && record.assumed)).toBe(true);
    expect(records[0].reason).toContain('table, list, or form container is needed');
    expect(records[1].reason).toContain('table, list, or form container is needed');
    expect(records[2].reason).toContain('needs its own surface');
    expect(records[3].reason).not.toContain('table, list, or form');
  });

  it('reports the line of the background prop, not of the element', () => {
    const source = `import { Page, Box, Card, DataTable } from 'grommet';
const App = ({ tone = 'background-back' }) => <Page>
  <Box
    pad="medium"
    background="background-back"
  >
    <DataTable />
  </Box>
  <Box
    pad="medium"
    background={tone}
  />
  <Card
    pad="medium"
    background="background-back"
  />
</Page>;`;
    const { records } = run(source);
    expect(records.map(record => [record.action, record.line])).toEqual([
      ['review', 5], ['review', 11], ['removed-background', 15], ['review', 2],
    ]);
  });

  it.each(['babel', 'tsx'])('reports a dynamic background only when a legacy token is involved (%s)', parser => {
    const source = `import { Page, Box } from 'grommet';
const fallback = 'background-back';
const tones = { pane: 'background-front' };
const plain = 'background-contrast';
const View = ({ background, datum, color = 'background-front', other }) => <Page>
  <Box background={background} />
  <Box background={datum.value} />
  <Box background={{ color: datum.color, dark: false }} />
  <Box background={other ? 'background-contrast' : background} />
  <Box background={plain} />
  <Box background={{ ...other }} />
  <Box background={datum.fallback} />
  <Box background={color} />
  <Box background={fallback} />
  <Box background={tones.pane} />
  <Box background={\`background-\${other}\`} />
  <Box background={active ? 'background-front' : other} />
</Page>;`;
    const { output, records } = run(source, parser);
    const dynamic = records.filter(record => record.original === '<dynamic>');
    expect(dynamic.map(record => record.line)).toEqual([13, 14, 15, 16, 17]);
    expect(dynamic.every(record => record.action === 'review')).toBe(true);
    expect(dynamic.slice(0, 3).map(record =>
      record.reason.split(' Resolve this first:')[0])).toEqual(
      ['color', 'fallback', 'tones'].map(name =>
        `A dynamic background reads \`${name}\`, which this file sets to a legacy token.`),
    );
    expect(dynamic[0].resolveFirst).toBeUndefined();
    expect(dynamic[1].resolveFirst).toBe(true);
    expect(dynamic[1].reason).toContain('Resolve this first');
    expect(dynamic[2].resolveFirst).toBeUndefined();
    expect(dynamic[3].reason).toContain(
      'A dynamic or unsupported background requires manual review.',
    );
    expect(dynamic[3].resolveFirst).toBe(true);
    expect(dynamic[3].reason).toContain('Resolve this first');
    // The tokens themselves are still reported where they are written.
    expect(records.filter(record => record.action === 'review' && record.original !== '<dynamic>')
      .map(record => record.line)).toEqual([2, 3, 5]);
    expect(records.filter(record => record.action === 'mapped-background')).toHaveLength(1);
    expect(output).toContain("active ? 'background-surface-tone-1' : other");
  });

  it.each(['babel', 'tsx'])('resolves dynamic background names in their lexical scopes (%s)', parser => {
    const source = `import { Box } from 'grommet';
const color = 'background-front';
const outerTone = 'background-floating';
const colors = ['red'];
const View = () => <>
  <Box background={colors.find(color => color === 'red')} />
  <Box background={colors.find(item => item === outerTone)} />
</>;`;
    const { records } = run(source, parser);
    const dynamic = records.filter(record => record.original === '<dynamic>');
    expect(dynamic).toHaveLength(1);
    expect(dynamic[0].reason).toBe(
      'A dynamic background reads `outerTone`, which this file sets to a legacy token.',
    );
    expect(records.filter(record => record.original === 'background-front'))
      .toHaveLength(1);
  });

  it.each(['babel', 'tsx'])('prioritizes background-back aliases in dynamic props (%s)', parser => {
    const source = `import { Box } from 'grommet';
const tone = 'background-back';
const mixedTone = mode ? 'background-front' : 'background-back';
const frontTone = 'background-front';
const View = () => <>
  <Box background={tone} />
  <Box background={mixedTone} />
  <Box background={frontTone} />
  <Box background={condition ? 'background-front' : tone} />
  <Box background={condition ? frontTone : tone} />
</>;`;
    const { records } = run(source, parser);
    const dynamic = records.filter(record => record.original === '<dynamic>');
    expect(dynamic.map(record => record.resolveFirst || false))
      .toEqual([true, true, false, true, true]);
    expect(dynamic[0].reason).toContain('reads `tone`');
    expect(dynamic[0].reason).toContain('Resolve this first');
    expect(dynamic[1].reason).toContain('reads `mixedTone`');
    expect(dynamic[1].reason).toContain('Resolve this first');
    expect(dynamic[2].reason).not.toContain('Resolve this first');
    expect(dynamic[3].reason).toContain('reads `tone`');
    expect(dynamic[3].reason).toContain('Resolve this first');
    expect(dynamic[4].reason).toContain('Resolve this first');
  });

  it.each(['babel', 'tsx'])('prioritizes inline templates that may resolve to background-back (%s)', parser => {
    const source = `import { Box } from 'grommet';
const View = ({ variant }) => <Box background={\`background-\${variant}\`} />;`;
    const { records } = run(source, parser);
    const dynamic = records.filter(record => record.original === '<dynamic>');
    expect(dynamic).toHaveLength(1);
    expect(dynamic[0].resolveFirst).toBe(true);
    expect(dynamic[0].reason).toContain('Resolve this first');
  });

  it('keeps quotes, indentation, and line endings unless a quote style is requested', () => {
    const source = [
      "import { Page, Card, Box } from 'grommet';",
      'const App = ({ contain }) => (',
      '\t<Page>',
      "\t\t<Box background={contain ? 'background-front' : undefined} />",
      '\t\t<Box background="background-front" />',
      '\t\t<Card',
      '\t\t\tbackground="background-back"',
      '\t\t\tpad="small"',
      '\t\t/>',
      '\t</Page>',
      ');',
      '',
    ].join('\r\n');
    const { output } = run(source);
    expect(output).toBe(source
      .replace("'background-front'", "'background-surface-tone-1'")
      .replace('"background-front"', '"background-surface-tone-1"')
      .replace('\r\n\t\t\tbackground="background-back"', ''));
    expect(run(output).output).toBeNull();
    const reprinted = transform(
      { source, path: 'example.jsx' },
      { jscodeshift: jscodeshift.withParser('babel') },
      { quote: 'single' },
    );
    expect(reprinted).toContain("contain ? 'background-surface-tone-1' : undefined");
    expect(reprinted).toContain("<Box background='background-surface-tone-1' />");
  });

  it('preserves line comments when removing a Card background attribute', () => {
    const source = `import { Page, Card } from 'grommet';
const App = () => <Page>
  <Card // note
    background="background-back" />
</Page>;`;
    const { output, records } = run(source);
    expect(output).toContain('<Card // note\n />');
    expect(run(output).output).toBeNull();
    expect(records).toHaveLength(1);
    expect(records[0].action).toBe('removed-background');
  });

  it('maps PageContent backgrounds as defaults that need review', () => {
    const source = `import { Page, PageContent, Box } from 'grommet';
const App = () => <Page background="background-back">
  <PageContent background={{ fill: 'horizontal', color: 'background-back' }}>
    <Box background="background-back" />
  </PageContent>
  <PageContent background="background-front" />
</Page>;`;
    const { output, records } = run(source);
    expect(output).toContain("<PageContent background={{ fill: 'horizontal', color: 'background-surface-base' }}>");
    expect(output).toContain('<PageContent background="background-surface-tone-1" />');
    const [page, band, box, pane] = records;
    expect(page).toMatchObject({ component: 'Page', replacement: 'background-surface-base', reason: 'The page root uses the base surface.' });
    expect(page.assumed).toBeUndefined();
    expect(band).toMatchObject({ component: 'PageContent', action: 'mapped-background', replacement: 'background-surface-base', assumed: true });
    expect(band.reason).toContain('review whether this background is needed');
    expect(band.reason).toContain('such as a full-width band');
    expect(box).toMatchObject({ component: 'Box', replacement: 'background-surface-tone-1', assumed: true });
    expect(box.reason).toContain('Review the assumed ancestor surface role.');
    expect(pane).toMatchObject({ component: 'PageContent', replacement: 'background-surface-tone-1', assumed: true });
    expect(pane.reason).toContain('such as a full-width band');
    expect(run(output).output).toBeNull();
  });

  it('marks a background-back left in place to be resolved first', () => {
    const source = `import { Page, Box, Header } from 'grommet';
const App = () => <Page>
  <Box background="background-back"><Routes /></Box>
  <Header background="background-back" />
  <Box background={active ? 'background-front' : 'background-back'} />
  <Box background={resolve('background-front')} />
  <Box background="background-front" />
</Page>;`;
    const { records } = run(source);
    expect(records.map(record => [record.line, record.action, !!record.resolveFirst])).toEqual([
      [3, 'review', true], [4, 'review', true], [5, 'mapped-background', false],
      [5, 'review', true], [6, 'review', false], [7, 'mapped-background', false],
    ]);
    expect(records.map(record => record.reason.includes('Resolve this first')))
      .toEqual(records.map(record => !!record.resolveFirst));
  });

  it('lists background-back left in place at the top of the report', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'surface-first-test-'));
    try {
      const cli = fileURLToPath(new URL('../bin/cli.js', import.meta.url));
      const shell = path.join(dir, 'Shell.jsx');
      const page = path.join(dir, 'View.jsx');
      fs.writeFileSync(shell, 'import { Box } from \'grommet\';\nexport const Shell = () => (\n  <Box background="background-back"><Routes /></Box>\n);\n');
      fs.writeFileSync(page, 'import { Page } from \'grommet\';\nexport const View = () => <Page background="background-back" />;\n');
      const invoke = (target, name) => {
        const report = path.join(dir, 'reports', `${name}.md`);
        const result = spawnSync(process.execPath, [cli, 'migrate-theme-v8-to-v9-surfaces', target, '--scan', '--report', report], { encoding: 'utf8' });
        return { result, markdown: fs.readFileSync(report, 'utf8') };
      };
      const both = invoke(dir, 'both');
      expect(both.result.status, both.result.stderr).toBe(0);
      expect(both.result.stderr).toContain('Resolve first: 1 background-back value is left in place.');
      expect(both.markdown).toContain(`## Resolve first\n\nThese rows leave \`background-back\` in place.`);
      expect(both.markdown).toContain(`\n- \`${shell}\` line 3\n\n## All findings\n\n| File |`);
      expect(both.markdown).not.toContain(`- \`${page}\``);
      const none = invoke(page, 'none');
      expect(none.result.stderr).not.toContain('Resolve first');
      expect(none.markdown).not.toContain('## Resolve first');
      expect(none.markdown).not.toContain('## All findings');
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it('generates a portable prompt from an applied report without modifying sources', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'surface-prompt-test-'));
    try {
      const source = 'import { Page } from \'grommet\'; export const App = () => <Page background="background-back" />;';
      const file = path.join(dir, 'input.jsx');
      const report = path.join(dir, 'applied.md');
      const output = path.join(dir, 'prompt.md');
      const cli = fileURLToPath(new URL('../bin/cli.js', import.meta.url));
      fs.writeFileSync(file, source);
      const invoke = (...args) => spawnSync(process.execPath, [cli, 'migrate-theme-v8-to-v9-surfaces', file, ...args], { encoding: 'utf8' });
      expect(invoke('--report', report).status).toBe(0);
      const appliedSource = fs.readFileSync(file, 'utf8');
      const generated = invoke('--report', report, '--generate-prompt', output);
      expect(generated.status, generated.stderr).toBe(0);
      const prompt = fs.readFileSync(output, 'utf8');
      expect(prompt).toContain(JSON.stringify(file));
      expect(prompt).toContain(JSON.stringify(report));
      expect(prompt).toContain(JSON.stringify(path.join(dir, 'prompt-audit.md')));
      expect(prompt).toContain(JSON.stringify(path.join(dir, 'prompt-audit.json')));
      expect(prompt).toContain('start uncontained');
      expect(prompt).toContain('The JSON audit must use this structure');
      expect(prompt).toContain('color-use-surface-tokens-by-role');
      expect(prompt).toContain('layout-contain-only-when-needed');
      expect(prompt).toContain('Review mapped and removed backgrounds');
      expect(prompt).not.toContain('knowledge/core');
      [
        ['../../../knowledge/core/data/foundations/color.yaml', 'color-use-surface-tokens-by-role'],
        ['../../../knowledge/core/data/foundations/layout.yaml', 'layout-contain-only-when-needed'],
      ].forEach(([fixtureFile, ruleId]) => {
        const foundation = parse(fs.readFileSync(
          fileURLToPath(new URL(fixtureFile, import.meta.url)),
          'utf8',
        ));
        const rule = foundation.rules.find(item => item.id === ruleId);
        expect(prompt).toContain(rule.statement.trim());
        expect(prompt).toContain(rule.rationale.trim());
      });
      expect(fs.readFileSync(file, 'utf8')).toBe(appliedSource);
      expect(invoke('--report', report, '--generate-prompt', output).status).not.toBe(0);
      expect(fs.readFileSync(output, 'utf8')).toBe(prompt);
      expect(invoke('--report', report, '--generate-prompt', path.join(dir, 'extra.md'), '--dry').status).not.toBe(0);
      expect(invoke('--report', report, '--generate-prompt', report).status).not.toBe(0);
      expect(invoke('--generate-prompt', path.join(dir, 'missing-report.md')).status).not.toBe(0);
      const missingReport = invoke('--report', path.join(dir, 'missing.md'), '--generate-prompt', path.join(dir, 'missing-prompt.md'));
      expect(missingReport.status).not.toBe(0);
      expect(missingReport.stderr).toContain('Applied report not found');
      expect(missingReport.stderr).toContain('Apply the migration with --report');
      expect(fs.existsSync(path.join(dir, 'missing-prompt.md'))).toBe(false);
      const wrongTransform = spawnSync(process.execPath, [
        cli, 'migrate-theme-v6-to-v7', file, '--report', report,
        '--generate-prompt', path.join(dir, 'wrong-transform.md'),
      ], { encoding: 'utf8' });
      expect(wrongTransform.status).not.toBe(0);
      expect(fs.readFileSync(file, 'utf8')).toBe(appliedSource);
      fs.writeFileSync(report.replace(/\.md$/, '.json'), JSON.stringify({ mode: 'dry', records: [] }));
      const dry = invoke('--report', report, '--generate-prompt', path.join(dir, 'dry.md'));
      expect(dry.status).not.toBe(0);
      expect(dry.stderr).toContain('applied surface migration report');
      expect(fs.existsSync(path.join(dir, 'dry.md'))).toBe(false);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it('extracts fresh rules into the package and fails packing when a rule is missing', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'surface-package-test-'));
    try {
      const sourcePackage = fileURLToPath(new URL('..', import.meta.url));
      const packageDir = path.join(dir, 'packages', 'codemods');
      const knowledgeDir = path.join(dir, 'knowledge', 'core', 'data', 'foundations');
      fs.mkdirSync(packageDir, { recursive: true });
      fs.mkdirSync(knowledgeDir, { recursive: true });
      fs.mkdirSync(path.join(dir, 'node_modules'));
      const require = createRequire(import.meta.url);
      fs.cpSync(
        path.dirname(require.resolve('yaml/package.json')),
        path.join(dir, 'node_modules', 'yaml'),
        { recursive: true },
      );
      fs.copyFileSync(path.join(sourcePackage, 'package.json'), path.join(packageDir, 'package.json'));
      ['bin', 'migration_guides', 'transforms'].forEach(entry => {
        fs.cpSync(path.join(sourcePackage, entry), path.join(packageDir, entry), { recursive: true });
      });
      ['color.yaml', 'layout.yaml'].forEach(foundationFile => {
        fs.copyFileSync(
          fileURLToPath(new URL(
            `../../../knowledge/core/data/foundations/${foundationFile}`,
            import.meta.url,
          )),
          path.join(knowledgeDir, foundationFile),
        );
      });
      const colorFile = path.join(knowledgeDir, 'color.yaml');
      const color = fs.readFileSync(colorFile, 'utf8');
      fs.writeFileSync(colorFile, color.replace('Use the four surface tokens', 'Use the four fixture surface tokens'));
      const pack = () => spawnSync('npm', ['pack', '--json', '--pack-destination', dir], {
        cwd: packageDir, encoding: 'utf8',
      });
      const packed = pack();
      expect(packed.status, packed.stderr).toBe(0);
      expect(fs.existsSync(path.join(packageDir, 'migration_guides', 'surface-migration-rules.json'))).toBe(false);
      const tarball = path.join(dir, JSON.parse(packed.stdout)[0].filename);
      const installDir = path.join(dir, 'installed');
      fs.mkdirSync(installDir);
     const unpacked = spawnSync(
        'tar',
        ['-xzf', path.basename(tarball), '-C', path.basename(installDir)],
        { cwd: dir, encoding: 'utf8' },
      );
      expect(unpacked.status, unpacked.stderr).toBe(0);

      const layoutFile = path.join(knowledgeDir, 'layout.yaml');
      fs.writeFileSync(layoutFile, fs.readFileSync(layoutFile, 'utf8')
        .replace('layout-contain-only-when-needed', 'layout-removed'));
      const missing = pack();
      expect(missing.status).not.toBe(0);
      expect(missing.stderr).toContain('layout-contain-only-when-needed');
      expect(fs.existsSync(path.join(packageDir, 'migration_guides', 'surface-migration-rules.json'))).toBe(false);
      fs.renameSync(path.join(dir, 'knowledge'), path.join(dir, 'offline-knowledge'));

      const target = path.join(dir, 'input.jsx');
      const report = path.join(dir, 'applied.md');
      const prompt = path.join(dir, 'prompt.md');
      fs.writeFileSync(target, 'export const value = 1;');
      fs.writeFileSync(report, '# Applied report');
      fs.writeFileSync(path.join(dir, 'applied.json'), JSON.stringify({ mode: 'apply', records: [] }));
      const cli = path.join(installDir, 'package', 'bin', 'cli.js');
      const generated = spawnSync(process.execPath, [
        cli, 'migrate-theme-v8-to-v9-surfaces', target, '--report', report,
        '--generate-prompt', prompt,
      ], { encoding: 'utf8' });
      expect(generated.status, generated.stderr).toBe(0);
      expect(fs.readFileSync(prompt, 'utf8')).toContain('Use the four fixture surface tokens');
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }, 30000);

  it('creates both reports, preserves sources in dry mode, and protects existing reports', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'surface-codemod-test-'));
    try {
      const source = 'import { Page } from \'grommet\';\nexport const App = () => <Page background="background-back" />;\n';
      const file = path.join(dir, 'input.tsx');
      const report = path.join(dir, 'reports', 'migration.md');
      const cli = fileURLToPath(new URL('../bin/cli.js', import.meta.url));
      fs.writeFileSync(file, source);
      const invoke = (...args) => spawnSync(process.execPath, [cli, 'migrate-theme-v8-to-v9-surfaces', file, ...args], { encoding: 'utf8' });
      const dry = invoke('--dry', '--report', report);
      expect(dry.status, dry.stderr).toBe(0);
      expect(fs.readFileSync(file, 'utf8')).toBe(source);
      expect(JSON.parse(fs.readFileSync(report.replace(/\.md$/, '.json'), 'utf8')).records[0].action).toBe('mapped-background');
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

  it('reports the theme the target resolves and stops apply when it lacks surface tokens', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'surface-theme-test-'));
    try {
      const source = 'import { Page } from \'grommet\';\nexport const App = () => <Page background="background-back" />;\n';
      const file = path.join(dir, 'src', 'input.jsx');
      const manifest = path.join(dir, 'node_modules', 'grommet-theme-hpe', 'package.json');
      const cli = fileURLToPath(new URL('../bin/cli.js', import.meta.url));
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.mkdirSync(path.dirname(manifest), { recursive: true });
      fs.writeFileSync(file, source);
      const invoke = (target, name) => {
        const report = path.join(dir, 'reports', `${name}.md`);
        const result = spawnSync(process.execPath, [cli, 'migrate-theme-v8-to-v9-surfaces', target, '--scan', '--report', report], { encoding: 'utf8' });
        return {
          result,
          markdown: fs.readFileSync(report, 'utf8'),
          json: JSON.parse(fs.readFileSync(report.replace(/\.md$/, '.json'), 'utf8')),
        };
      };
      const none = invoke(path.join(dir, 'src'), 'none');
      expect(none.result.status, none.result.stderr).toBe(0);
      expect(none.result.stderr).not.toContain('Warning');
      expect(none.json.theme).toEqual({ name: 'grommet-theme-hpe', version: null, surfaces: null });
      expect(none.markdown).toContain('Theme: grommet-theme-hpe was not found');

      fs.writeFileSync(manifest, JSON.stringify({ name: 'grommet-theme-hpe', version: '8.3.0' }));
      const earlier = invoke(file, 'earlier');
      expect(earlier.result.status, earlier.result.stderr).toBe(0);
      expect(earlier.result.stderr).toContain('grommet-theme-hpe 8.3.0');
      expect(earlier.result.stderr).toContain('does not supply the surface tokens');
      expect(earlier.json.theme).toEqual({ name: 'grommet-theme-hpe', version: '8.3.0', surfaces: false });
      expect(earlier.markdown).toContain('Theme: grommet-theme-hpe 8.3.0 does not supply the surface tokens');
      expect(earlier.json.records).toHaveLength(1);

      fs.writeFileSync(manifest, JSON.stringify({ name: 'grommet-theme-hpe', version: '9.0.0-alpha.4' }));
      const current = invoke(path.join(dir, 'src'), 'current');
      expect(current.result.stderr).not.toContain('Warning');
      expect(current.json.theme).toEqual({ name: 'grommet-theme-hpe', version: '9.0.0-alpha.4', surfaces: true });
      expect(current.markdown).toContain('Theme: grommet-theme-hpe 9.0.0-alpha.4\n');
      expect(fs.readFileSync(file, 'utf8')).toBe(source);

      fs.writeFileSync(manifest, JSON.stringify({ name: 'grommet-theme-hpe', version: '8.3.0' }));
      const appliedReport = path.join(dir, 'reports', 'applied.md');
      const apply = (...args) => spawnSync(process.execPath, [cli, 'migrate-theme-v8-to-v9-surfaces', file, '--report', appliedReport, ...args], { encoding: 'utf8' });
      const refused = apply();
      expect(refused.status).not.toBe(0);
      expect(refused.stderr).toContain('Surface migration failed: the target resolves grommet-theme-hpe 8.3.0');
      expect(refused.stderr).toContain('No files were changed');
      expect(refused.stderr).toContain('--skip-theme-check');
      expect(refused.stderr).not.toContain('    at ');
      expect(fs.readFileSync(file, 'utf8')).toBe(source);
      expect(fs.existsSync(appliedReport)).toBe(false);
      expect(fs.existsSync(appliedReport.replace(/\.md$/, '.json'))).toBe(false);
      const skipped = apply('--skip-theme-check');
      expect(skipped.status, skipped.stderr).toBe(0);
      expect(skipped.stderr).toContain('The theme check was skipped');
      expect(fs.readFileSync(file, 'utf8')).toContain('background-surface-base');
      expect(JSON.parse(fs.readFileSync(appliedReport.replace(/\.md$/, '.json'), 'utf8')).theme.surfaces).toBe(false);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it('skips generated directories and symlinks, and fails safely on invalid syntax', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'surface-codemod-test-'));
    try {
      const source = 'import { Page } from \'grommet\'; export const App = () => <Page background="background-back" />;';
      const file = path.join(dir, 'input.jsx');
      const generated = path.join(dir, 'node_modules');
      const report = path.join(dir, 'report.md');
      const cli = fileURLToPath(new URL('../bin/cli.js', import.meta.url));
      fs.writeFileSync(file, source);
      fs.mkdirSync(generated);
      fs.writeFileSync(path.join(generated, 'broken.js'), 'this is not valid javascript !!');
      createDirectoryLink(generated, path.join(dir, 'linked'));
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
