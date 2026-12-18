// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Grommet, Box } from 'grommet';
import { useThemePreview } from '@shared/hooks';
import { useIsDarkMode } from './darkModeHooks';
import { themes, withSurfaceFallbacks } from './themes.mjs';

const isStorybookDev = process.env.NODE_ENV !== 'production';
const themeSourceItems = [
  { value: 'v9', title: 'v3 hpe-design-tokens (v9 grommet-theme-hpe)' },
  { value: 'v8', title: 'v2 hpe-design-tokens (v8 grommet-theme-hpe)' },
  { value: 'v6', title: 'v1 hpe-design-tokens (v6 grommet-theme-hpe)' },
  { value: 'v5', title: 'v0 hpe-design-tokens (v5 grommet-theme-hpe)' },
  { value: 'stable', title: 'Stable' },
  ...(isStorybookDev ? [{ value: 'local', title: 'Local preview' }] : []),
];

export default {
  globalTypes: {
    themeSource: {
      defaultValue: isStorybookDev ? 'local' : 'v8',
      toolbar: {
        items: themeSourceItems,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const isDark = useIsDarkMode();
      const { theme: hpeThemePreview } = useThemePreview();
      const localTheme = React.useMemo(
        () => withSurfaceFallbacks(hpeThemePreview),
        [hpeThemePreview],
      );
      const selectedTheme =
        context.globals.themeSource === 'local' && isStorybookDev
          ? localTheme
          : themes[context.globals.themeSource] || themes.v8;

      const mode = isDark ? 'dark' : 'light';

      return (
        <Grommet
          theme={selectedTheme}
          themeMode={mode}
          background={
            context.parameters.background || context.globals.background?.value
          }
          full={context.parameters.full || 'min'}
        >
          {context.parameters.layout === 'fullscreen' ? (
            <Story />
          ) : (
            <Box pad="large" fill>
              <Story />
            </Box>
          )}
        </Grommet>
      );
    },
  ],
  parameters: {
    layout: 'centered',
    actions: {
      disable: true,
    },
    interactions: {
      disable: true,
    },
    controls: {
      disableSaveFromUI: true,
    },
    docs: {
      // Enables the Code panel tab in Storybook Docs for all stories.
      codePanel: true,
      canvas: {
        // Shows the source code tab by default in the Docs canvas for all stories,
        // including both component and pattern stories. Individual stories can
        // override this by setting parameters.docs.canvas.sourceState in their
        // own story or meta definition.
        sourceState: 'shown',
      },
    },
    options: {
      storySort: {
        method: 'alphabetical',
        order: ['Welcome', 'Components', 'Patterns'],
      },
    },
  },
};
