// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
const fs = require('fs');
const path = require('path');
const jscodeshift = require('jscodeshift');
const transform = require('../transforms/migrate-theme-v8-to-v9-surfaces');

// The version of the nearest installed grommet-theme-hpe, looking up from
// the target.
const themeVersion = target => {
  const start = path.resolve(target);
  const isFile = fs.existsSync(start) && !fs.statSync(start).isDirectory();
  const find = dir => {
    const manifest = path.join(
      dir, 'node_modules', 'grommet-theme-hpe', 'package.json',
    );
    if (fs.existsSync(manifest)) {
      return JSON.parse(fs.readFileSync(manifest, 'utf8')).version;
    }
    const parent = path.dirname(dir);
    return parent === dir ? undefined : find(parent);
  };
  return find(isFile ? path.dirname(start) : start);
};

module.exports = (files, args) => {
  const reportIndex = args.indexOf('--report');
  if (reportIndex !== -1 && (!args[reportIndex + 1] || args[reportIndex + 1].startsWith('--'))) {
    throw new Error('--report requires a Markdown file path');
  }
  const markdownPath = path.resolve(
    reportIndex === -1 ? '.tmp/surface-migration-report.md' : args[reportIndex + 1],
  );
  if (!markdownPath.endsWith('.md')) throw new Error('--report must end in .md');
  const jsonPath = `${markdownPath.slice(0, -3)}.json`;
  const overwrite = args.includes('--overwrite-report');
  const mode = args.includes('--scan') ? 'scan' : args.includes('--dry') ? 'dry' : 'apply';
  const quoteIndex = args.indexOf('--quote');
  const quote = quoteIndex === -1 ? undefined : args[quoteIndex + 1];
  if (quoteIndex !== -1 && !['single', 'double'].includes(quote)) {
    throw new Error('--quote must be single or double');
  }
  const destinations = [markdownPath, jsonPath];
  if (!files.length) throw new Error('No supported source files found');
  for (const destination of destinations) {
    if (files.some(file => path.resolve(file) === destination)) {
      throw new Error(`Report destination is a source file: ${destination}`);
    }
    if (!overwrite && fs.existsSync(destination)) {
      throw new Error(`Report already exists: ${destination}. Use --overwrite-report to replace it.`);
    }
  }
  const version = themeVersion(args[1]);
  const surfaces = version ? parseInt(version, 10) >= 9 : null;
  if (mode === 'apply' && surfaces === false &&
    !args.includes('--skip-theme-check')) {
    throw new Error(
      `the target resolves grommet-theme-hpe ${version}, which does not ` +
      'supply the surface tokens, so migrated backgrounds would not ' +
      'render. No files were changed. Move the application to ' +
      'grommet-theme-hpe 9.0.0 or later and run the migration again. ' +
      '--scan and --dry still preview the changes. If the application ' +
      'gets the theme another way, such as a package alias, add ' +
      '--skip-theme-check.',
    );
  }

  const records = [];
  const changes = files.sort().map(file => {
    const source = fs.readFileSync(file, 'utf8');
    const ext = path.extname(file).toLowerCase();
    const parser = ext === '.ts' ? 'ts' : ext === '.tsx' ? 'tsx' : 'babel';
    const result = transform(
      { path: file, source },
      {
        jscodeshift: jscodeshift.withParser(parser),
        report: message => records.push(JSON.parse(message)),
      },
      { quote },
    );
    return { file, source, result };
  });
  records.sort((a, b) => a.file.localeCompare(b.file) || (a.line || 0) - (b.line || 0));
  let themeLine = 'grommet-theme-hpe was not found from the target; ' +
    'confirm that it is 9.0.0 or later';
  if (version) {
    themeLine = `grommet-theme-hpe ${version}${surfaces ? '' :
      ' does not supply the surface tokens; 9.0.0 or later is needed'}`;
  }
  const report = {
    mode,
    theme: { name: 'grommet-theme-hpe', version: version || null, surfaces },
    records,
  };
  const first = records.filter(record => record.resolveFirst);
  const lines = [
    '# Surface migration report',
    '',
    `Mode: ${mode}`,
    '',
    `Theme: ${themeLine}`,
    '',
    ...(first.length ? [
      '## Resolve first',
      '',
      'These rows leave `background-back` in place. In grommet-theme-hpe 9 ' +
        'its light value can match `background-surface-tone-1`, so a ' +
        'container mapped to tone 1 on top of one of them does not show in ' +
        'light mode until the row is resolved.',
      '',
      ...first.map(record => `- \`${record.file}\` line ${record.line ?? '?'}`),
      '',
      '## All findings',
      '',
    ] : []),
    '| File | Line | Action | Original | Replacement | Padding | Reason |',
    '| --- | ---: | --- | --- | --- | --- | --- |',
    ...records.map(record => [
      record.file, record.line ?? '?', record.action, record.original ?? '',
      record.replacement ?? '', record.padding ?? '', record.reason,
    ].map(value => String(value).replace(/\|/g, '\\|').replace(/\n/g, ' ')).join(' | '))
      .map(row => `| ${row} |`),
    '',
  ];
  for (const destination of destinations) fs.mkdirSync(path.dirname(destination), { recursive: true });
  const flag = overwrite ? 'w' : 'wx';
  fs.writeFileSync(markdownPath, lines.join('\n'), { flag });
  fs.writeFileSync(jsonPath, `${JSON.stringify(report, null, 2)}\n`, { flag });
  if (mode === 'apply') {
    for (const change of changes) {
      if (fs.readFileSync(change.file, 'utf8') !== change.source) {
        throw new Error(`Source changed during migration: ${change.file}`);
      }
    }
    for (const change of changes) {
      if (change.result !== null && change.result !== change.source) {
        fs.writeFileSync(change.file, change.result);
      }
    }
  }
  for (const record of records) {
    console.log(`${record.file}:${record.line ?? '?'} ${record.action}: ${record.reason}`);
  }
  if (surfaces === false) {
    console.warn(
      `Warning: the target resolves grommet-theme-hpe ${version}, which ` +
      `does not supply the surface tokens. ${mode === 'apply'
        ? 'The theme check was skipped, and migrated backgrounds do not ' +
          'render with this theme.'
        : 'Apply stops until the theme is 9.0.0 or later.'}`,
    );
  }
  if (first.length) {
    console.warn(
      `Resolve first: ${first.length} background-back ` +
      `${first.length === 1 ? 'value is' : 'values are'} left in place. In ` +
      'light mode it can match tone 1 and hide the containers on it. See ' +
      '"Resolve first" in the report.',
    );
  }
  console.log(`${mode}: ${records.length} findings. Reports: ${markdownPath}, ${jsonPath}`);
};
