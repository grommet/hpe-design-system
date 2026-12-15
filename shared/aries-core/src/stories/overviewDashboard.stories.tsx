// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { OverviewDashboard } from '../js/examples/dashboards/overview/OverviewDashboard';
// @ts-expect-error TypeScript can't resolve webpack's ?raw query syntax
import OverviewDashboardSource from '../js/examples/dashboards/overview/OverviewDashboard.tsx?raw';

const meta = {
  title: 'Patterns/Dashboards/Overview',
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
  },
} satisfies Meta<typeof OverviewDashboard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview = {
  render: () => <OverviewDashboard />,
  // The surface tokens this example uses exist only in the v9 alpha theme,
  // which the workspace catalog pins and the "stable" theme source loads.
  globals: { themeSource: 'stable' },
  parameters: {
    docs: {
      source: {
        code: OverviewDashboardSource,
        language: 'tsx',
        type: 'code',
      },
      canvas: {
        sourceState: 'shown',
      },
    },
  },
} satisfies Story;
