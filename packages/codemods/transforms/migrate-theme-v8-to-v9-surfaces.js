// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
/* eslint-disable no-param-reassign */
const legacyColors = new Set([
  'background-back',
  'background-front',
  'background-floating',
]);
const pageComponents = new Set(['Grommet', 'Page', 'Main', 'PageContent']);
const floatingComponents = new Set(['Layer', 'Drop']);
const collectionComponents = new Set([
  'DataTable',
  'Table',
  'List',
  'Form',
  'DataForm',
]);
const collectionElements = new Set(['form', 'table', 'ul', 'ol']);
// In grommet-theme-hpe 9 the light value of `background-back` matches tone 1.
const resolveFirst = ' Resolve this first: in light mode `background-back` ' +
  'can match tone 1 and hide the containers on it.';

const literalValue = node => {
  if (node && (node.type === 'Literal' || node.type === 'StringLiteral')) {
    return node.value;
  }
  if (node?.type === 'TemplateLiteral' && node.expressions.length === 0) {
    return node.quasis[0].value.cooked;
  }
  return undefined;
};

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
  const assumedSurfaces = new Set();
  const edits = [];
  let changed = false;

  // Offsets into the original text. The parser reads a copy in which line
  // endings are normalized and leading tabs are expanded, so positions are
  // rebuilt from line and column, and checked again before they are used.
  const lineStarts = [0];
  file.source.replace(/\r\n|[\r\n\u2028\u2029]/g, (match, index) => {
    lineStarts.push(index + match.length);
    return match;
  });
  const offset = ({ line, column }) => {
    const start = lineStarts[line - 1];
    const leading = /^[ \t]*/.exec(file.source.slice(start))[0];
    let width = 0;
    leading.split('').forEach(character => {
      width = character === '\t' ? (Math.floor(width / 4) + 1) * 4 : width + 1;
    });
    return start + (column >= width ? column - width + leading.length : column);
  };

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
    const { name } = element.openingElement;
    if (name.type !== 'JSXIdentifier' || !imports.has(name.name)) {
      return undefined;
    }
    const binding = elementPaths.get(element)?.scope.lookup(name.name);
    return binding?.path.node.type === 'Program'
      ? imports.get(name.name)
      : undefined;
  };
  const attribute = (element, name) =>
    element.openingElement.attributes.find(
      item => item.type === 'JSXAttribute' && item.name.name === name,
    );
  const hasSpread = element =>
    element.openingElement.attributes.some(
      item => item.type === 'JSXSpreadAttribute',
    );
  const hasDuplicateBackground = element =>
    element.openingElement.attributes.filter(item =>
      item.type === 'JSXAttribute' && item.name.name === 'background')
      .length > 1;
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
    const colors = value.properties.filter(
      property => propName(property.key) === 'color',
    );
    return colors.length === 1 ? colors[0].value : undefined;
  };
  // A template that can produce a legacy token name, such as
  // `background-${variant}`.
  const legacyTemplateValues = node => {
    if (node?.type !== 'TemplateLiteral' || !node.expressions.length) {
      return [];
    }
    const parts = node.quasis.map(quasi => quasi.value.cooked || '');
    if (!parts.some(Boolean)) return [];
    const pattern = new RegExp(`^${parts.map(part =>
      part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('.*')}$`);
    return [...legacyColors].filter(color => pattern.test(color));
  };
  const legacyTokenValues = node => {
    const values = new Set();
    const collect = candidate => {
      const value = literalValue(candidate);
      if (legacyColors.has(value)) values.add(value);
      legacyTemplateValues(candidate).forEach(token => values.add(token));
    };
    if (!node) return values;
    collect(node);
    j(node).find(j.Literal).forEach(({ node: literal }) => collect(literal));
    j(node).find(j.TemplateLiteral).forEach(({ node: template }) =>
      collect(template));
    return values;
  };
  const mentionsLegacy = node => legacyTokenValues(node).size > 0;
  // Resolve each identifier in the attribute's original lexical scope.
  const legacyBindings = (elementPath, attr) => {
    const attrIndex = elementPath.node.openingElement.attributes.indexOf(attr);
    const attrPath = elementPath.get(
      'openingElement', 'attributes', attrIndex,
    );
    const legacy = [];
    j(attrPath).find(j.Identifier).forEach(identifier => {
      const parent = identifier.parent.node;
      const key = !parent.computed && !parent.shorthand && (
        (/MemberExpression$/.test(parent.type) &&
          identifier.name === 'property') ||
        (/Property$/.test(parent.type) && identifier.name === 'key'));
      if (key) return;
      const { name } = identifier.node;
      const bindingScope = identifier.scope?.lookup(name);
      const bindings = bindingScope?.getBindings()[name] || [];
      const tokens = new Set();
      bindings.forEach(binding => {
        const { node: declaration } = binding.parent;
        let value;
        if (declaration.type === 'VariableDeclarator' &&
          declaration.id === binding.node) value = declaration.init;
        else if (declaration.type === 'AssignmentPattern' &&
          declaration.left === binding.node) value = declaration.right;
        legacyTokenValues(value).forEach(token => tokens.add(token));
      });
      if (tokens.size) legacy.push({ name, tokens });
    });
    return legacy;
  };
  const collectionName = element =>
    (collectionComponents.has(component(element)) && component(element)) ||
    (collectionElements.has(element.openingElement.name.name) &&
      element.openingElement.name.name) || undefined;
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
      if (parent.value?.type === 'JSXElement') result.push(parent.value);
      if (/Function|Program/.test(parent.node?.type || '')) break;
    }
    return result;
  };
  const role = path => {
    let depth = 0;
    const ancestors = ancestorElements(path);
    for (let index = 0; index < ancestors.length; index += 1) {
      const ancestor = ancestors[index];
      const name = component(ancestor);
      if (!name || hasSpread(ancestor) || hasDuplicateBackground(ancestor)) {
        return null;
      }
      if (floatingComponents.has(name)) return { depth, root: 'floating' };
      const background = attribute(ancestor, 'background');
      if (background) {
        const color = literalValue(backgroundLiteral(background));
        const assumed = assumedSurfaces.has(ancestor);
        if (color === 'background-surface-tone-1') {
          return { depth: depth + 1, assumed };
        }
        if (color === 'background-surface-tone-2') {
          return { depth: depth + 2, assumed };
        }
        if (color === 'background-surface-base' ||
          color === 'background-surface-floating') return { depth, assumed };
        return null;
      }
      if (name === 'Card') {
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
    const name = component(element);
    const parentElement = ancestorElements(path)[0];
    const rootBox = name === 'Box' && (
      literalValue(valueNode(attribute(element, 'as'))) === 'main' ||
      (parentElement && component(parentElement) === 'Grommet')
    );
    const pageRoot = pageComponents.has(name) || rootBox;
    const floatingRoot = floatingComponents.has(name);
    const pageContentReview = name === 'PageContent'
      ? ' PageContent is a layout component: keep a background on it only ' +
        'when the region needs one, such as a full-width band.'
      : '';
    const backgrounds = element.openingElement.attributes.filter(item =>
      item.type === 'JSXAttribute' && item.name.name === 'background');
    const descendants = backgrounds.length
      ? j(element).find(j.JSXElement).nodes().filter(child => child !== element)
      : [];
    const contained = descendants.map(collectionName).find(Boolean);
    const collection = collectionName(element) || contained;
    const common = {
      component: name || 'unknown',
      padding: attribute(element, 'pad') ? 'retained' : 'none specified',
      ...(collection ? { collection } : {}),
    };
    let collectionReview = '';
    if (collectionName(element)) {
      collectionReview =
        ' Review whether this table, list, or form needs its own surface.';
    } else if (contained) {
      collectionReview =
        ' Review whether the table, list, or form container is needed ' +
        'and which padding serves its surface.';
    }
    const setLiteral = (literal, replacement, reason, assumed = false) => {
      const original = literalValue(literal);
      handled.add(literal);
      edits.push(literal.loc ? {
        start: offset(literal.loc.start) + 1,
        end: offset(literal.loc.end) - 1,
        expected: original,
        text: replacement,
      } : null);
      if (literal.type === 'TemplateLiteral') {
        literal.quasis[0].value = { raw: replacement, cooked: replacement };
      } else {
        literal.value = replacement;
        if (literal.extra) delete literal.extra.raw;
        if (literal.raw) delete literal.raw;
      }
      changed = true;
      if (assumed) assumedSurfaces.add(element);
      report(literal, 'mapped-background', reason, {
        ...common, original, replacement, ...(assumed ? { assumed: true } : {}),
      });
    };
    const mapDirect = (node, colorObject = false) => {
      if (!node) return false;
      const value = literalValue(node);
      if (value !== undefined) {
        if (floatingRoot && legacyColors.has(value) &&
          value !== 'background-floating') {
          setLiteral(node, 'background-surface-floating',
            `A ${name.toLowerCase()} is a floating root surface.`);
        } else if (value === 'background-front') {
          setLiteral(node, 'background-surface-tone-1',
            'Default mapping: review nesting, surface role, and any spread ' +
              `overrides.${collectionReview}${pageContentReview}`, true);
        } else if (value === 'background-floating') {
          setLiteral(node, 'background-surface-floating',
            'The legacy floating background maps to the floating surface.');
        } else if (value === 'background-back' && name === 'PageContent') {
          setLiteral(node, 'background-surface-base',
            'Default mapping: review whether this background is ' +
              `needed.${pageContentReview}`, true);
        } else if (value === 'background-back' && pageRoot) {
          setLiteral(node, 'background-surface-base',
            'The page root uses the base surface.');
        }
        return false;
      }
      if (node.type === 'ConditionalExpression') {
        const consequent = mapDirect(node.consequent, colorObject);
        const alternate = mapDirect(node.alternate, colorObject);
        return consequent || alternate;
      }
      if (node.type === 'LogicalExpression') {
        const left = mapDirect(node.left, colorObject);
        const right = mapDirect(node.right, colorObject);
        return left || right;
      }
      if (node.type === 'ObjectExpression') {
        let dynamic = false;
        node.properties.forEach(property => {
          if (property.type === 'SpreadElement' || property.computed) {
            dynamic = true;
          } else if (propName(property.key) === 'color') {
            dynamic = mapDirect(property.value, true) || dynamic;
          } else if (colorObject &&
            ['light', 'dark'].includes(propName(property.key))) {
            dynamic = mapDirect(property.value) || dynamic;
          }
        });
        return dynamic;
      }
      if ([
        'TSAsExpression', 'TSTypeAssertion', 'TSNonNullExpression',
        'TSSatisfiesExpression', 'ParenthesizedExpression',
      ].includes(node.type)) {
        return mapDirect(node.expression, colorObject);
      }
      return !(node.type === 'Identifier' && node.name === 'undefined');
    };

    backgrounds.forEach(attr => {
      const mentioned = mentionsLegacy(attr);
      const dynamic = mapDirect(valueNode(attr));
      const literal = backgroundLiteral(attr);
      const original = literalValue(literal);
      if (legacyColors.has(original)) {
        handled.add(literal);
        const extra = { ...common, original };
        // Only `background-back` reaches here. Left in place, it can hide
        // the containers that were mapped to tone 1 on top of it.
        const review = reason => report(attr, 'review',
          `${reason}${resolveFirst}`, { ...extra, resolveFirst: true });
        if (!name || hasDuplicateBackground(element) ||
          (hasSpread(element) && !['Box', 'Card'].includes(name))) {
          review('Component identity or spread props make the background ' +
            'uncertain.');
          return;
        }
        if (contained) {
          review('Review whether the table, list, or form container is ' +
            'needed and which padding serves its surface.');
          return;
        }
        if (descendants.some(child => {
          const childName = child.openingElement.name;
          return childName.type !== 'JSXIdentifier' ||
            (/^[A-Z]/.test(childName.name) && !component(child));
        })) {
          review('A custom descendant may hide a collection or affect the ' +
            'surface role.');
          return;
        }

        if (name === 'Box' || name === 'Card') {
          const parent = role(path);
          if (parent === null) {
            setLiteral(literal, 'background-surface-base',
              'Fallback mapping: review the surface role, nesting, ' +
                'and any spread props.', true);
          } else if (name === 'Card' && parent.depth === 0 &&
            parent.root === 'page') {
            if (valueNode(attr)?.type === 'ObjectExpression' &&
              valueNode(attr).properties.length !== 1) {
              review('Removing this background would also remove ' +
                'additional background options.');
            } else {
              element.openingElement.attributes =
                element.openingElement.attributes.filter(item => item !== attr);
              if (attr.loc) {
                const attrStart = offset(attr.loc.start);
                const lineComment = attr.leadingComments?.some(comment =>
                  comment.type === 'CommentLine' &&
                  comment.loc && offset(comment.loc.end) <= attrStart);
                const lineStart = Math.max(
                  file.source.lastIndexOf('\n', attrStart - 1),
                  file.source.lastIndexOf('\r', attrStart - 1),
                ) + 1;
                const start = lineComment
                  ? lineStart
                  : file.source.slice(0, attrStart)
                    .replace(/\s+$/, '').length;
                const end = offset(attr.loc.end);
                edits.push({
                  start,
                  end,
                  expected: file.source.slice(start, end),
                  text: '',
                  attribute: true,
                });
              } else {
                edits.push(null);
              }
              changed = true;
              report(attr, 'removed-background',
                'The theme supplies the background for a card on a root ' +
                  'surface.', {
                  ...extra, replacement: null,
                });
            }
          } else {
            const replacement = parent.depth % 2 === 0
              ? 'background-surface-tone-1'
              : 'background-surface-tone-2';
            const reason =
              'The container surface alternates by its known parent surface.';
            const ancestorReview = parent.assumed
              ? ' Review the assumed ancestor surface role.' : '';
            const spreadReview = hasSpread(element)
              ? ' Review any spread props.' : '';
            setLiteral(
              literal, replacement, `${reason}${ancestorReview}${spreadReview}`,
              parent.assumed,
            );
          }
        } else {
          review('This component requires a manual surface-role decision.');
        }
      } else if (original === undefined) {
        let remaining = false;
        let remainingBack = false;
        const keep = node => {
          const tokens = legacyTokenValues(node);
          if (!tokens.size) return;
          handled.add(node);
          remaining = true;
          if (tokens.has('background-back')) remainingBack = true;
        };
        j(attr).find(j.Literal).forEach(({ node }) => keep(node));
        j(attr).find(j.TemplateLiteral).forEach(({ node }) => keep(node));
        // Resolve every referenced binding so a legacy `background-back`
        // alias isn't missed after an earlier front token or literal.
        const bindings = legacyBindings(path, attr);
        const binding = bindings[0];
        if (bindings.some(({ tokens }) => tokens.has('background-back'))) {
          remainingBack = true;
        }
        if (remaining || (dynamic && (mentioned || bindings.length))) {
          const reason = binding
            ? `A dynamic background reads \`${binding.name}\`, which this ` +
              'file sets to a legacy token.'
            : 'A dynamic or unsupported background requires manual review.';
          report(attr, 'review',
            `${reason}${remainingBack ? resolveFirst : ''}`, {
              ...common,
              original: '<dynamic>',
              ...(remainingBack ? { resolveFirst: true } : {}),
            });
        }
      }
    });
  });

  root.find(j.Literal).forEach(({ node }) => {
    if (!handled.has(node) && legacyColors.has(literalValue(node))) {
      report(node, 'review',
        'A legacy token outside a supported static background needs ' +
          'manual review.', {
          original: node.value,
        });
    }
  });
  root.find(j.TemplateLiteral).forEach(({ node }) => {
    if (!handled.has(node) && legacyColors.has(literalValue(node))) {
      report(node, 'review',
        'A legacy token outside a supported static background needs ' +
          'manual review.', {
          original: literalValue(node),
        });
    }
  });
  if (!changed) return null;
  // Without a requested quote style, write each change into the original
  // text, so that quotes, indentation, and line endings are kept. Reprint
  // when a quote style is requested, or when an offset does not point at
  // the text it should.
  const spliceable = !options.quote && edits.every(edit => edit &&
    file.source.slice(edit.start, edit.end) === edit.expected &&
    (!edit.attribute || /^\s*background\s*=/.test(edit.expected)));
  if (!spliceable) return root.toSource({ quote: options.quote || 'double' });
  return edits.sort((a, b) => b.start - a.start).reduce(
    (source, edit) =>
      source.slice(0, edit.start) + edit.text + source.slice(edit.end),
    file.source,
  );
};
