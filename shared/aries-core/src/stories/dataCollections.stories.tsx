// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { DevicesCollection } from '../js/examples/data-collections/devices/DevicesCollection';
// @ts-expect-error TypeScript can't resolve webpack's ?raw query syntax
import DevicesCollectionSource from '../js/examples/data-collections/devices/DevicesCollection.tsx?raw';

const meta = {
  title: 'Examples/Data collections',
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
  },
} satisfies Meta<typeof DevicesCollection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Devices = {
  render: () => <DevicesCollection />,
  // The surface tokens this example uses exist only in the v9 alpha theme,
  // which the workspace catalog pins and the "stable" theme source loads.
  globals: { themeSource: 'stable' },
  parameters: {
    docs: {
      source: {
        code: DevicesCollectionSource,
        language: 'tsx',
        type: 'code',
      },
      canvas: {
        sourceState: 'shown',
      },
    },
  },
} satisfies Story;
