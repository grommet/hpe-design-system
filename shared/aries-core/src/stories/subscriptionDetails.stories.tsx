// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { SubscriptionDetails } from '../js/examples/data-collections/subscription-details/SubscriptionDetails';
// @ts-expect-error TypeScript can't resolve webpack's ?raw query syntax
import SubscriptionDetailsSource from '../js/examples/data-collections/subscription-details/SubscriptionDetails.tsx?raw';

const meta = {
  title: 'Examples/Data collections',
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
  },
} satisfies Meta<typeof SubscriptionDetails>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SubscriptionDetailsWithAssistant = {
  name: 'Subscription details with assistant',
  render: () => <SubscriptionDetails />,
  globals: { themeSource: 'stable' },
  parameters: {
    docs: {
      source: {
        code: SubscriptionDetailsSource,
        language: 'tsx',
        type: 'code',
      },
      canvas: {
        sourceState: 'shown',
      },
    },
  },
} satisfies Story;
