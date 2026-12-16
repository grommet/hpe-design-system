// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
const fs = require('fs');
const path = require('path');
const jscodeshift = require('jscodeshift');
const transform = require('../transforms/migrate-theme-v8-to-v9-surfaces');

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
  const report = { mode, records };
  const lines = [
    '# Surface migration report',
    '',
    `Mode: ${mode}`,
    '',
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
  console.log(`${mode}: ${records.length} findings. Reports: ${markdownPath}, ${jsonPath}`);
};
