// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { hpe as hpeStable } from 'grommet-theme-hpe';
import { hpe as hpeV5 } from 'grommet-theme-hpe-v5';
import { hpe as hpeV6 } from 'grommet-theme-hpe-v6';
import { hpe as hpeV8 } from 'grommet-theme-hpe-v8';
import { hpe as hpeV9 } from 'grommet-theme-hpe-v9';

const legacySurfaceColors = {
  'background-surface-base': 'background-back',
  'background-surface-tone-1': 'background-front',
  'background-surface-tone-2': 'background-back',
  'background-surface-floating': 'background-floating',
};

export const withSurfaceFallbacks = theme => ({
  ...theme,
  global: {
    ...theme.global,
    colors: { ...legacySurfaceColors, ...theme.global.colors },
  },
});

export const themes = {
  v5: withSurfaceFallbacks(hpeV5),
  v6: withSurfaceFallbacks(hpeV6),
  v8: withSurfaceFallbacks(hpeV8),
  v9: hpeV9,
  stable: withSurfaceFallbacks(hpeStable),
};
