// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
const fs = require('fs');
const path = require('path');

const bundledPath = path.join(
  __dirname, '../migration_guides/surface-migration-rules.json',
);
const sourcePath = path.resolve(
  __dirname, '../../../knowledge/core/data/foundations',
);
const requiredRules = [
  ['color.yaml', 'color-use-surface-tokens-by-role'],
  ['layout.yaml', 'layout-contain-only-when-needed'],
];

const validate = rules => {
  if (!Array.isArray(rules) || rules.length !== requiredRules.length) {
    throw new Error('Invalid surface migration rules');
  }
  requiredRules.forEach(([, id], index) => {
    const rule = rules[index];
    if (rule?.id !== id || typeof rule.statement !== 'string' ||
      !rule.statement.trim() || typeof rule.rationale !== 'string' ||
      !rule.rationale.trim()) {
      throw new Error(`Missing or invalid surface migration rule: ${id}`);
    }
  });
  return rules;
};

const extract = () => {
  const { parse } = require('yaml');
  return validate(requiredRules.map(([file, id]) => {
    const foundation = parse(
      fs.readFileSync(path.join(sourcePath, file), 'utf8'),
    );
    const matches = foundation.rules?.filter(rule => rule.id === id);
    if (matches?.length !== 1) {
      throw new Error(`Expected exactly one knowledge base rule: ${id}`);
    }
    const { statement, rationale } = matches[0];
    return { id, statement, rationale };
  }));
};

const serialize = () => `${JSON.stringify(extract(), null, 2)}\n`;

const load = () => {
  if (fs.existsSync(bundledPath)) {
    return validate(JSON.parse(fs.readFileSync(bundledPath, 'utf8')));
  }
  if (!fs.existsSync(sourcePath)) {
    throw new Error('Bundled surface migration rules are missing');
  }
  return extract();
};

if (require.main === module) {
  if (process.argv[2] === 'prepare') {
    fs.writeFileSync(bundledPath, serialize(), { flag: 'wx' });
  } else if (process.argv[2] === 'clean') {
    if (fs.readFileSync(bundledPath, 'utf8') !== serialize()) {
      throw new Error(
        `Generated rules changed during packaging: ${bundledPath}`,
      );
    }
    fs.unlinkSync(bundledPath);
  } else {
    throw new Error('Expected prepare or clean');
  }
}

module.exports = { extract, load };
