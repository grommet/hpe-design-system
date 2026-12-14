// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { describe, expect, it } from 'vitest';
// eslint-disable-next-line import/no-unresolved
import * as tokens from 'hpe-design-tokens/docs';
import {
  getCurrentTokens,
  getTokens,
  structuredTokens,
} from './designTokenUtils';

describe('semantic surface colors', () => {
  it.each([
    ['HPE Design Tokens', structuredTokens, 'hpe.color.background.surface.'],
    ['CSS', structuredTokens.css, '--hpe-color-background-surface-'],
    ['Figma', structuredTokens.figma, 'hpe/color/background/surface/'],
  ])(
    'includes surface colors in %s without a separate directory',
    (_, source, prefix) => {
      expect(source.surface).toBeUndefined();
      expect(
        Object.keys(source.semantic.color).filter(name =>
          name.startsWith(prefix),
        ),
      ).toHaveLength(Object.keys(tokens.surface).length);
    },
  );

  it.each(['light', 'dark'])(
    'resolves surface colors in %s mode alongside other semantic colors',
    mode => {
      const rows = getTokens(structuredTokens.semantic.color, mode);
      Object.entries(tokens.surface).forEach(([name, token]) => {
        const referencedToken = Object.values(tokens[mode]).find(
          candidate => candidate.key === token.original.$value,
        );
        expect(rows.find(row => row.token === name)).toMatchObject({
          type: 'color',
          description: token.$description,
          value: referencedToken.$value,
        });
        [
          [structuredTokens.css, `--${name.replaceAll('.', '-')}`],
          [structuredTokens.figma, name.replaceAll('.', '/')],
        ].forEach(([source, sourceName]) => {
          expect(
            getTokens(source.semantic.color, mode).find(
              row => row.token === sourceName,
            ).value,
          ).toBe(referencedToken.$value);
        });
      });
      expect(
        rows.find(row => row.token === 'hpe.color.text.default').value,
      ).toBe(tokens[mode]['hpe.color.text.default'].$value);
    },
  );

  it.each(['semantic.color', 'css.semantic.color', 'figma.semantic.color'])(
    'retains the color mode selector for %s',
    path => {
      const [, modes, selectedMode] = getCurrentTokens(path);
      expect(modes).toEqual(expect.arrayContaining(['light', 'dark']));
      expect(selectedMode).toBe('light');
    },
  );
});
