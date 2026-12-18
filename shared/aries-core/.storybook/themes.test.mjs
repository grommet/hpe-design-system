// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { normalizeColor } from 'grommet/utils/index.js';
import { hpe as hpeV9 } from 'grommet-theme-hpe-v9';
import { themes, withSurfaceFallbacks } from './themes.mjs';

const legacySurfaceColors = {
  'background-surface-base': 'background-back',
  'background-surface-tone-1': 'background-front',
  'background-surface-tone-2': 'background-back',
  'background-surface-floating': 'background-floating',
};

test('older themes provide aliases for all surface roles', () => {
  for (const version of ['v5', 'v6', 'v8']) {
    for (const [surface, legacy] of Object.entries(legacySurfaceColors)) {
      assert.equal(themes[version].global.colors[surface], legacy, version);
      for (const dark of [false, true]) {
        const theme = { ...themes[version], dark };
        assert.equal(
          normalizeColor(surface, theme),
          normalizeColor(legacy, theme),
        );
      }
    }
  }
});

test('fallbacks preserve native surface colors without mutating the theme', () => {
  const nativeBase = { light: '#ffffff', dark: '#000000' };
  const theme = {
    global: { colors: { 'background-surface-base': nativeBase } },
  };
  const augmented = withSurfaceFallbacks(theme);

  assert.deepEqual(
    augmented.global.colors['background-surface-base'],
    nativeBase,
  );
  assert.equal(
    augmented.global.colors['background-surface-tone-1'],
    'background-front',
  );
  assert.deepEqual(theme.global.colors, {
    'background-surface-base': nativeBase,
  });
  assert.deepEqual(
    withSurfaceFallbacks(hpeV9).global.colors['background-surface-base'],
    hpeV9.global.colors['background-surface-base'],
  );
});

test('v9 uses the catalog theme without legacy overrides', () => {
  assert.equal(themes.v9, hpeV9);
  for (const surface of Object.keys(legacySurfaceColors)) {
    assert.deepEqual(
      themes.v9.global.colors[surface],
      hpeV9.global.colors[surface],
    );
    assert.notEqual(themes.v9.global.colors[surface], undefined);
  }
});
