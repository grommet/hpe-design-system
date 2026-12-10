// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { join, dirname, resolve } from 'path';
import { readdirSync } from 'node:fs';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const require = createRequire(import.meta.url);

/**
 * Resolve absolute path (needed for Yarn PnP or monorepo packages)
 */
function getAbsolutePath(value) {
  return dirname(require.resolve(join(value, 'package.json')));
}

/** @type { import('@storybook/react-webpack5').StorybookConfig } */
const config = {
  stories: ['../src/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  // The docs site's Netlify headers are not suitable for Storybook.
  staticDirs: readdirSync(resolve(__dirname, '../../../apps/docs/public'))
    .filter(name => name !== '_headers')
    .map(name => ({
      from: `../../../apps/docs/public/${name}`,
      to: `/${name}`,
    })),
  addons: [
    getAbsolutePath('@storybook/addon-webpack5-compiler-swc'),
    getAbsolutePath('@storybook/addon-links'),
    getAbsolutePath('@storybook/addon-a11y'),
    getAbsolutePath('@storybook/addon-docs'),
    getAbsolutePath('@vueless/storybook-dark-mode'),
  ],
  features: {
    interactions: false,
    backgrounds: false,
  },
  framework: {
    name: getAbsolutePath('@storybook/react-webpack5'),
    options: {
      builder: {
        useSWC: true,
      },
    },
  },
  swc: () => ({
    jsc: {
      parser: {
        syntax: 'typescript',
        tsx: true,
      },
      transform: {
        react: {
          runtime: 'automatic',
        },
      },
    },
  }),
  webpackFinal: async config => {
    config.resolve = {
      ...config.resolve,
      alias: {
        ...config.resolve.alias,
        'apps/docs': resolve(__dirname, '../../../apps/docs'),
        // Docs examples use a different Grommet dependency. Share the host's
        // instance so its theme and responsive contexts reach every example.
        grommet: getAbsolutePath('grommet'),
      },
      fallback: {
        fs: false,
        assert: false,
        stream: false,
        buffer: false,
        zlib: false,
      },
    };
    config.module.rules.unshift({
      test: /\.(js|tsx?)$/,
      resourceQuery: /raw/, // Matches files imported with ?raw
      type: 'asset/source', // Loads as a raw string
    });
    // NOTE: This guard is effective for current Storybook/webpack configs where all JS
    // loaders use RegExp for `test`. If a future Storybook upgrade adds rules that use
    // a function or array for `test`, those rules won't be patched here and may conflict
    // with the ?raw rule above. Revisit if ?raw imports break after a Storybook upgrade.
    config.module.rules.forEach(rule => {
      if (
        rule.test instanceof RegExp &&
        rule.test.test('.js') &&
        rule !== config.module.rules[0] // skip the ?raw rule we just added
      ) {
        rule.resourceQuery = rule.resourceQuery || { not: [/raw/] };
      }
    });
    return config;
  },
};
export default config;
