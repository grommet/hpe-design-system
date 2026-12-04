// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { execFileSync } from 'node:child_process';
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { dirname, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkMdx from 'remark-mdx';
import remarkGfm from 'remark-gfm';

type ASTRecord = Record<string, unknown>;
type ASTNode = ASTRecord & { type: string };
type Git = (args: string[]) => string;
type RevisionFingerprint = { fingerprint: string; timestamp: string };

const sourceDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const parser = unified().use(remarkParse).use(remarkMdx).use(remarkGfm);
const contentAttributes: ReadonlySet<string> = new Set([
  'alt',
  'caption',
  'description',
  'heading',
  'href',
  'label',
  'message',
  'placeholder',
  'summary',
  'text',
  'title',
  'value',
  'a11yTitle',
  'aria-label',
]);

const normalizeText = (value: string) => value.replace(/\s+/g, ' ').trim();

const positionKeys: ReadonlySet<string> = new Set([
  'position',
  'start',
  'end',
  'loc',
  'range',
  'raw',
  'comments',
]);

const nodeSkippedKeys: ReadonlySet<string> = new Set([
  'children',
  'data',
  'position',
]);

const isRecord = (value: unknown): value is ASTRecord =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isASTNode = (value: unknown): value is ASTNode =>
  isRecord(value) && typeof value.type === 'string';

const toList = (value: unknown): unknown[] =>
  Array.isArray(value) ? value : [value];

const asArray = (value: unknown): unknown[] =>
  Array.isArray(value) ? value : [];

const estreeOf = (node: unknown): unknown =>
  isASTNode(node) && isRecord(node.data) ? node.data.estree : undefined;

const propertyKey = (key: unknown): string | undefined => {
  if (!isASTNode(key)) return undefined;
  if (typeof key.name === 'string') return key.name;
  return typeof key.value === 'string' ? key.value : undefined;
};

const expressionContent = (node: unknown): unknown[] => {
  if (!isASTNode(node)) return [];
  if (node.type === 'Property') {
    const key = propertyKey(node.key);
    if (key && contentAttributes.has(key)) return [[key, node.value]];
    return expressionContent(node.value);
  }
  return Object.values(node).flatMap(value =>
    toList(value).flatMap(expressionContent),
  );
};

const withoutPositions = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(withoutPositions);
  if (!isRecord(value)) return value;
  return Object.fromEntries(
    Object.entries(value)
      .filter(([key]) => !positionKeys.has(key))
      .map(([key, child]): [string, unknown] => [key, withoutPositions(child)]),
  );
};

const contentNodes = (node: unknown): unknown[] => {
  if (!isASTNode(node)) return [];
  if (node.type === 'mdxjsEsm' || node.type === 'html') return [];
  const children = asArray(node.children).flatMap(contentNodes);
  if (node.type.startsWith('mdxJsx')) {
    const attributes = asArray(node.attributes).flatMap(
      (attributeNode): unknown[] => {
        if (!isASTNode(attributeNode)) return [];
        const name =
          typeof attributeNode.name === 'string'
            ? attributeNode.name
            : undefined;
        const { value } = attributeNode;
        if (name && contentAttributes.has(name)) {
          return [
            [
              name,
              typeof value === 'string'
                ? normalizeText(value)
                : withoutPositions(estreeOf(value)),
            ],
          ];
        }
        return expressionContent(estreeOf(value)).map(withoutPositions);
      },
    );
    // Presentation-only JSX wrappers do not affect the content fingerprint.
    return [...attributes, ...children];
  }
  if (node.type.startsWith('mdx')) {
    const expression = estreeOf(node);
    if (!isASTNode(expression)) return [];
    const body = asArray(expression.body);
    if (!body.length) return [];
    const [statement] = body;
    const value =
      isASTNode(statement) && isASTNode(statement.expression)
        ? statement.expression
        : undefined;
    if (
      value?.type === 'Literal' &&
      typeof value.value === 'string' &&
      !value.value.trim()
    )
      return [];
    return [['expression', withoutPositions(expression)]];
  }
  if (node.type === 'paragraph' && !children.length) return [];
  if (
    node.type === 'text' &&
    typeof node.value === 'string' &&
    !normalizeText(node.value)
  )
    return [];
  const properties = Object.fromEntries(
    Object.entries(node)
      .filter(([key]) => !nodeSkippedKeys.has(key) && !positionKeys.has(key))
      .map(([key, child]): [string, unknown] => [key, withoutPositions(child)]),
  );
  const normalizedProperties =
    node.type === 'text' && typeof node.value === 'string'
      ? { ...properties, value: normalizeText(node.value) }
      : properties;
  return [[normalizedProperties, children]];
};

export const contentFingerprint = (source: string): string => {
  const root: unknown = parser.parse(source);
  if (!isASTNode(root))
    throw new Error('MDX parser returned an invalid syntax tree.');
  return JSON.stringify(contentNodes(root));
};

const REVISION_DELIMITER = '\0';

const getContentDate = (git: Git, file: string): string => {
  const history = git([
    'log',
    '--follow',
    '--format=%x00%H%x09%cI',
    '--name-status',
    '--',
    file,
  ]);
  const revisions = history.split(REVISION_DELIMITER).filter(Boolean);
  let previous: RevisionFingerprint | undefined;
  let contentDate: string | undefined;

  revisions.some(revision => {
    const [header = '', ...changes] = revision.trim().split('\n');
    const [hash, timestamp] = header.split('\t');
    const change = changes.find(line => /^[AMDR]\d*\t/.test(line));
    if (!change) return false;
    const [status = '', oldPath, newPath] = change.split('\t');
    const revisionPath = status.startsWith('R') ? newPath : oldPath;
    if (!hash || !timestamp || !revisionPath) {
      throw new Error(`Invalid Git history entry for ${file}.`);
    }
    const source = git(['show', `${hash}:${revisionPath}`]);
    let fingerprint: string;
    try {
      fingerprint = contentFingerprint(source);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      throw new Error(`Cannot parse ${revisionPath} at ${hash}: ${message}`, {
        cause: error,
      });
    }
    if (previous && fingerprint !== previous.fingerprint) {
      contentDate = previous.timestamp;
      return true;
    }
    previous = { fingerprint, timestamp };
    return false;
  });

  const lastModified = contentDate ?? previous?.timestamp;
  if (!lastModified || Number.isNaN(Date.parse(lastModified))) {
    throw new Error(
      `No valid Git modification date for ${file}. ` +
        'Commit new MDX pages before building the documentation.',
    );
  }
  return lastModified;
};

const getMDXFiles = async (directory: string): Promise<string[]> => {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry): Promise<string[]> => {
      const path = resolve(directory, entry.name);
      if (entry.isDirectory()) return getMDXFiles(path);
      return entry.isFile() && entry.name.endsWith('.mdx') ? [path] : [];
    }),
  );
  return files.flat().sort();
};

export const buildPageMetadata = async (
  pagesDirectory: string,
): Promise<Record<string, string>> => {
  const git: Git = args =>
    execFileSync('git', args, {
      cwd: pagesDirectory,
      encoding: 'utf8',
    }).trim();

  if (git(['rev-parse', '--is-shallow-repository']) === 'true') {
    throw new Error(
      'MDX modification dates require full Git history. ' +
        'Run git fetch --unshallow or configure checkout with fetch-depth: 0.',
    );
  }

  const files = await getMDXFiles(pagesDirectory);
  return Object.fromEntries(
    files.map((file): [string, string] => {
      const timestamp = getContentDate(git, file);

      const path = relative(pagesDirectory, file)
        .split(sep)
        .join('/')
        .replace(/\.mdx$/, '')
        .replace(/(^|\/)index$/, '');
      return [`/${path}`, new Date(timestamp).toISOString()];
    }),
  );
};

export const generatePageMetadata = async (): Promise<void> => {
  const metadata = await buildPageMetadata(resolve(sourceDirectory, 'pages'));
  const outputDirectory = resolve(sourceDirectory, 'data/generated');
  await mkdir(outputDirectory, { recursive: true });
  await writeFile(
    resolve(outputDirectory, 'mdxLastModified.json'),
    `${JSON.stringify(metadata, null, 2)}\n`,
  );
};
