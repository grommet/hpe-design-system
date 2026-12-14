// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { createRequire } from 'node:module';
import { dirname } from 'node:path';
import createMDX from '@next/mdx';
import remarkGfm from 'remark-gfm';

const require = createRequire(import.meta.url);

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    // necessary for table styling
    remarkPlugins: [remarkGfm],
    // necessary with use of `MDXProvider` in _app.js
    providerImportSource: '@mdx-js/react',
  },
});

const nextConfig = {
  // Configure pageExtensions to include md and mdx
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
  // Any other Next.js config options
  reactStrictMode: true,
  compiler: {
    styledComponents: true,
  },
  eslint: {
    // Next.js built in ESLint conflicts with our custom rules at the monorepo
    // level. "This is not recommended unless you already have ESLint
    // configured to run in a separate part of your workflow (for example, in
    // CI or a pre-commit hook)."
    // https://nextjs.org/docs/15/app/api-reference/config/next-config-js/eslint
    ignoreDuringBuilds: true,
  },
  output: 'export',
  transpilePackages: ['@shared/aries-core', '@shared/hooks', 'grommet-theme-hpe'],
  // Workspace packages such as @shared/aries-core depend on their own copy
  // of grommet. Resolve every import to this app's copy so that examples
  // rendered from those packages share its React contexts, for example the
  // ResponsiveContext that Example sets for its Laptop and Mobile previews.
  webpack: config => ({
    ...config,
    resolve: {
      ...config.resolve,
      alias: {
        ...config.resolve.alias,
        grommet: dirname(require.resolve('grommet/package.json')),
      },
    },
  }),
};

export default withMDX(nextConfig);
