// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
const fs = require('fs');
const path = require('path');
const { load } = require('./surface-rules');

module.exports = (target, args) => {
  if (args.length !== 4 ||
    args.filter(arg => arg === '--report').length !== 1 ||
    args.filter(arg => arg === '--generate-prompt').length !== 1) {
    throw new Error(
      'Use --report <applied-report.md> --generate-prompt <output.md> ' +
      'without other options',
    );
  }
  const reportArgument = args[args.indexOf('--report') + 1];
  const outputArgument = args[args.indexOf('--generate-prompt') + 1];
  if (!reportArgument || reportArgument.startsWith('--') ||
    !outputArgument || outputArgument.startsWith('--')) {
    throw new Error(
      '--report and --generate-prompt each require a Markdown file path',
    );
  }
  const targetPath = path.resolve(target);
  const reportPath = path.resolve(reportArgument);
  const outputPath = path.resolve(outputArgument);
  const auditMarkdownPath = outputPath.replace(/\.md$/, '-audit.md');
  const auditJsonPath = outputPath.replace(/\.md$/, '-audit.json');
  if (!fs.existsSync(targetPath)) {
    throw new Error(`Target does not exist: ${targetPath}`);
  }
  if (!reportPath.endsWith('.md') || !outputPath.endsWith('.md')) {
    throw new Error('Report and prompt paths must end in .md');
  }
  const jsonPath = `${reportPath.slice(0, -3)}.json`;
  const missing = [reportPath, jsonPath].find(file => !fs.existsSync(file));
  if (missing) {
    throw new Error(
      `Applied report not found: ${missing}. Apply the migration with ` +
      `--report ${reportArgument} first, then generate the prompt.`,
    );
  }
  fs.accessSync(reportPath, fs.constants.R_OK);
  const report = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  if (report.mode !== 'apply' || !Array.isArray(report.records)) {
    throw new Error('The report must be an applied surface migration report');
  }
  const templatePath = path.join(
    __dirname,
    '../migration_guides/SURFACE_MIGRATION_AGENT_PROMPT.md',
  );
  const template = fs.readFileSync(templatePath, 'utf8');
  const rules = load().map(rule =>
    `### ${rule.id}\n\n**Statement:** ${rule.statement.trim()}\n\n` +
    `**Rationale:** ${rule.rationale.trim()}`).join('\n\n');
  const prompt = template
    .replace('{{TARGET}}', () => JSON.stringify(targetPath))
    .replace('{{REPORT}}', () => JSON.stringify(reportPath))
    .replace('{{AUDIT_MD}}', () => JSON.stringify(auditMarkdownPath))
    .replace('{{AUDIT_JSON}}', () => JSON.stringify(auditJsonPath))
    .replace('{{RULES}}', () => rules);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, prompt, { flag: 'wx' });
  console.log(`Prompt generated: ${outputPath}`);
};
