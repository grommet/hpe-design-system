// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { expect, it } from 'vitest';
import {
  getCurrentTokens,
  getTokens,
  structuredTokens,
} from '../designTokenUtils';

it.each([
  ['docs', 'hpe', '.'],
  ['css', '--hpe', '-'],
  ['figma', 'hpe', '/'],
])(
  'groups surface roles by color mode for %s tokens',
  (source, prefix, separator) => {
    const collections =
      source === 'docs' ? structuredTokens : structuredTokens[source];
    expect(collections).not.toHaveProperty('surface');
    const active =
      source === 'docs' ? 'semantic.color' : `${source}.semantic.color`;
    const [light, modes, selected] = getCurrentTokens(active);
    expect(selected).toBe('light');
    expect(modes.sort()).toEqual(['dark', 'light']);

    const name = path => [prefix, 'color', ...path.split('.')].join(separator);
    const roles = { base: 10, 'tone.1': 30, 'tone.2': 20, floating: 20 };
    const dark = getTokens(collections.semantic.color, 'dark');
    [light, dark].forEach(rows => {
      const values = new Map(rows.map(row => [row.token, row.value]));
      Object.entries(roles).forEach(([role, step]) => {
        const reference = values.get(name(`surface.${step}`));
        expect(reference).toBeDefined();
        expect(values.get(name(`background.surface.${role}`))).toBe(reference);
      });
    });
  },
);
