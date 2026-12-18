// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import type { StoryObj } from '@storybook/react-webpack5';
import { Header, Button, Avatar, Box, Text, HeaderExtendedProps } from 'grommet';
import { Element } from '@hpe-design/icons-grommet';
import {
  backgroundArg,
  borderArg,
  padArg,
  directionArg,
  heightArg,
  skeletonArg,
} from '../utils/commonArgs';

const meta = {
  title: 'Components/Header',
  component: Header,
  argTypes: {
    background: backgroundArg,
    pad: padArg,
    border: borderArg,
    direction: directionArg,
    height: heightArg,
    skeleton: skeletonArg,
  },
  globals: {
    background: { value: 'background-surface-base' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const NavigationHeader: Story = {
  render: (args: HeaderExtendedProps) => (
    <Header {...args}>
      <Box direction="row" align="center" gap="medium">
        <Element color="decorative-brand" />
        <Box direction="row" gap="xsmall">
          <Button label="Dashboard" />
          <Button label="Analytics" />
          <Button label="Settings" />
        </Box>
      </Box>
      <Avatar background="decorative-green">
        <Text color="text-strong">AJ</Text>
      </Avatar>
    </Header>
  ),
  args: {
    background: 'background-surface-tone-1',
    border: false,
    direction: undefined,
    height: undefined,
    pad: 'medium',
    skeleton: false,
  },
  name: 'Header',
};
