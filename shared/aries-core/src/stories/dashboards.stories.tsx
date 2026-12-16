// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { DashboardExample } from 'apps/docs/src/examples/templates/dashboards/DashboardExample';
import { ThreeColumnDashboard } from 'apps/docs/src/examples/templates/dashboards';
import { TwoColumnDashboard } from 'apps/docs/src/examples/templates/dashboards/TwoColumnDashboard';
// @ts-expect-error TypeScript can't resolve webpack's ?raw query syntax
import DashboardExampleSource from 'apps/docs/src/examples/templates/dashboards/DashboardExample.js?raw';
// @ts-expect-error TypeScript can't resolve webpack's ?raw query syntax
import ThreeColumnDashboardSource from 'apps/docs/src/examples/templates/dashboards/ThreeColumnDashboard.js?raw';
// @ts-expect-error TypeScript can't resolve webpack's ?raw query syntax
import TwoColumnDashboardSource from 'apps/docs/src/examples/templates/dashboards/TwoColumnDashboard.js?raw';

const meta = {
  title: 'Patterns/Dashboards',
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Dashboard = {
  render: () => <DashboardExample />,
  parameters: {
    docs: {
      source: {
        code: DashboardExampleSource,
        language: 'jsx',
        type: 'code',
      },
      canvas: {
        sourceState: 'shown',
      },
    },
  },
} satisfies Story;

export const ThreeColumn = {
  render: () => <ThreeColumnDashboard />,
  parameters: {
    docs: {
      source: {
        code: ThreeColumnDashboardSource,
        language: 'jsx',
        type: 'code',
      },
      canvas: {
        sourceState: 'shown',
      },
    },
  },
} satisfies Story;

export const TwoColumn = {
  render: () => <TwoColumnDashboard />,
  // Use the catalog's v9 alpha card defaults instead of production's v8 theme.
  globals: { themeSource: 'stable' },
  parameters: {
    docs: {
      source: {
        code: TwoColumnDashboardSource,
        language: 'jsx',
        type: 'code',
      },
      canvas: {
        sourceState: 'shown',
      },
    },
  },
} satisfies Story;
