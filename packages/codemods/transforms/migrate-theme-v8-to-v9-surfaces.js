// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
const legacyColors = new Set([
  'background-back',
  'background-front',
  'background-floating',
]);
const pageComponents = new Set(['Page', 'Main', 'PageContent']);
const collectionComponents = new Set([
  'DataTable',
  'Table',
  'List',
  'Form',
  'DataForm',
]);

const literalValue = node =>
  node && (node.type === 'Literal' || node.type === 'StringLiteral')
    ? node.value
    : undefined;

const propName = node =>
  node && (node.type === 'Identifier' || node.type === 'JSXIdentifier')
    ? node.name
    : literalValue(node);

module.exports = (file, api, options = {}) => {
  const j = api.jscodeshift;
  const root = j(file.source);
  const imports = new Map();
  const elementPaths = new Map();
  const handled = new Set();
  let changed = false;

  root.find(j.ImportDeclaration).forEach(({ node }) => {
    if (node.source.value !== 'grommet') return;
    node.specifiers.forEach(specifier => {
      if (specifier.type === 'ImportSpecifier') {
        imports.set(specifier.local.name, propName(specifier.imported));
      }
    });
  });
  root.find(j.JSXElement).forEach(path => elementPaths.set(path.node, path));

  const component = element => {
    const name = element.openingElement.name;
    if (name.type !== 'JSXIdentifier' || !imports.has(name.name)) return undefined;
    const binding = elementPaths.get(element)?.scope.lookup(name.name);
    return binding?.path.node.type === 'Program' ? imports.get(name.name) : undefined;
  };
  const attribute = (element, name) =>
    element.openingElement.attributes.find(
      item => item.type === 'JSXAttribute' && item.name.name === name,
    );
  const hasSpread = element =>
    element.openingElement.attributes.some(item => item.type === 'JSXSpreadAttribute');
  const hasDuplicateBackground = element =>
    element.openingElement.attributes.filter(item =>
      item.type === 'JSXAttribute' && item.name.name === 'background').length > 1;
  const valueNode = attr => {
    if (!attr || !attr.value) return undefined;
    return attr.value.type === 'JSXExpressionContainer'
      ? attr.value.expression
      : attr.value;
  };
  const backgroundLiteral = attr => {
    const value = valueNode(attr);
    if (value?.type !== 'ObjectExpression') return value;
    if (value.properties.some(property =>
      property.type === 'SpreadElement' || property.computed)) return undefined;
    const colors = value.properties.filter(property => propName(property.key) === 'color');
    return colors.length === 1 ? colors[0].value : undefined;
  };
  const report = (node, action, reason, extra = {}) => {
    const record = {
      file: file.path,
      line: node.loc?.start.line ?? null,
      column: node.loc?.start.column ?? null,
      action,
      reason,
      ...extra,
    };
    if (api.report) api.report(JSON.stringify(record));
  };
  const ancestorElements = path => {
    const result = [];
    for (let parent = path.parentPath; parent; parent = parent.parentPath) {
      if (parent.node?.type === 'JSXElement') result.push(parent.node);
      if (/Function|Program/.test(parent.node?.type || '')) break;
    }
    return result;
  };
  const role = path => {
    let depth = 0;
    for (const ancestor of ancestorElements(path)) {
      const name = component(ancestor);
      if (!name || hasSpread(ancestor) || hasDuplicateBackground(ancestor)) return null;
      if (name === 'Layer') return { depth, root: 'floating' };
      const background = attribute(ancestor, 'background');
      if (background) {
        const color = literalValue(backgroundLiteral(background));
        if (color === 'background-surface-tone-1') return { depth: depth + 1 };
        else if (color === 'background-surface-tone-2') return { depth: depth + 2 };
        else if (color === 'background-surface-base' ||
          color === 'background-surface-floating') return { depth };
        else return null;
      } else if (name === 'Card') {
        depth += 1;
      } else if (!['Box', ...pageComponents].includes(name)) {
        return null;
      }
      if (pageComponents.has(name)) return { depth, root: 'page' };
    }
    return null;
  };

  root.find(j.JSXElement).forEach(path => {
    const element = path.node;
    const attr = attribute(element, 'background');
    if (!attr) return;
    const literal = backgroundLiteral(attr);
    const original = literalValue(literal);
    if (original === undefined) {
      j(attr).find(j.Literal).forEach(({ node }) => {
        if (legacyColors.has(literalValue(node))) handled.add(node);
      });
      report(element, 'review', 'A dynamic background requires manual review.', {
        component: component(element) || 'unknown',
        original: '<dynamic>',
        padding: attribute(element, 'pad') ? 'retained' : 'none specified',
      });
      return;
    }
    if (!legacyColors.has(original)) return;
    handled.add(literal);
    const name = component(element);
    const extra = {
      component: name || 'unknown',
      original,
      padding: attribute(element, 'pad') ? 'retained' : 'none specified',
    };
    if (!name || hasSpread(element) || hasDuplicateBackground(element)) {
      report(element, 'review', 'Component identity or spread props make the background uncertain.', extra);
      return;
    }
    const descendants = j(element).find(j.JSXElement).nodes().filter(child => child !== element);
    if (descendants.some(child => collectionComponents.has(component(child)) ||
      ['form', 'table', 'ul', 'ol'].includes(child.openingElement.name.name))) {
      report(element, 'review', 'Review whether the table, list, or form container is needed and which padding serves its surface.', extra);
      return;
    }
    if (descendants.some(child => {
      const childName = child.openingElement.name;
      return childName.type !== 'JSXIdentifier' ||
        (/^[A-Z]/.test(childName.name) && !component(child));
    })) {
      report(element, 'review', 'A custom descendant may hide a collection or affect the surface role.', extra);
      return;
    }

    let replacement;
    let reason;
    let remove = false;
    if (pageComponents.has(name)) {
      remove = true;
      reason = 'The theme supplies the page background.';
    } else if (name === 'Layer') {
      replacement = 'background-surface-floating';
      reason = 'A layer is a floating root surface.';
    } else if (name === 'Box' || name === 'Card') {
      const parent = role(path);
      if (parent === null) {
        report(element, 'review', 'The surrounding surface role cannot be established locally.', extra);
        return;
      }
      if (name === 'Card' && parent.depth === 0 && parent.root === 'page') {
        remove = true;
        reason = 'The theme supplies the background for a card on a root surface.';
      } else {
        replacement = parent.depth % 2 === 0
          ? 'background-surface-tone-1'
          : 'background-surface-tone-2';
        reason = 'The container surface alternates by its known parent surface.';
      }
    } else {
      report(element, 'review', 'This component requires a manual surface-role decision.', extra);
      return;
    }
    if (remove && valueNode(attr)?.type === 'ObjectExpression' &&
      valueNode(attr).properties.length !== 1) {
      report(element, 'review', 'Removing this background would also remove additional background options.', extra);
      return;
    }
    if (remove) {
      element.openingElement.attributes = element.openingElement.attributes.filter(item => item !== attr);
    } else {
      literal.value = replacement;
      if (literal.extra) delete literal.extra.raw;
      if (literal.raw) delete literal.raw;
    }
    changed = true;
    report(element, remove ? 'removed-background' : 'mapped-background', reason, {
      ...extra,
      replacement: remove ? null : replacement,
    });
  });

  root.find(j.Literal).forEach(({ node }) => {
    if (!handled.has(node) && legacyColors.has(literalValue(node))) {
      report(node, 'review', 'A legacy token outside a supported static background needs manual review.', {
        original: node.value,
      });
    }
  });
  return changed ? root.toSource({ quote: options.quote || 'double' }) : null;
};
