// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { FlowArrow, FlowDiagram, FlowLine, FlowNode } from './FlowDiagram';

export const AscendingNavigationPreview = () => (
  <FlowDiagram
    columns={['node', 'connector', 'node', 'connector', 'node']}
    rows={[
      [
        <FlowNode highlight />,
        null,
        <FlowNode highlight />,
        null,
        <FlowNode highlight />,
      ],
      [
        null,
        null,
        <FlowArrow direction="down" />,
        null,
        <FlowArrow direction="up" />,
      ],
      [null, null, <FlowNode />, <FlowArrow />, <FlowNode />],
    ]}
  />
);

export const DrillDownNavigationPreview = () => (
  <FlowDiagram
    columns={['node', 'connector', 'node']}
    rows={[
      [<FlowNode highlight />, <FlowArrow />, <FlowNode highlight />],
      [null, null, <FlowArrow direction="down" />],
      [null, null, <FlowNode />],
    ]}
  />
);

export const MatrixNavigationPreview = () => (
  <FlowDiagram
    columns={['node', 'connector', 'node', 'connector', 'node']}
    rows={[
      [
        <FlowNode highlight />,
        <FlowArrow />,
        <FlowNode highlight />,
        null,
        <FlowNode highlight />,
      ],
      [
        null,
        null,
        <FlowArrow direction="down" />,
        null,
        <FlowArrow direction="up" />,
      ],
      [null, null, <FlowNode />, <FlowLine />, <FlowLine corner />],
    ]}
  />
);

export const SideToSideNavigationPreview = () => (
  <FlowDiagram
    columns={['node', 'connector', 'node', 'connector', 'node']}
    rows={[
      [
        <FlowNode highlight />,
        <FlowLine />,
        <FlowNode highlight />,
        <FlowLine />,
        <FlowNode highlight />,
      ],
    ]}
  />
);
