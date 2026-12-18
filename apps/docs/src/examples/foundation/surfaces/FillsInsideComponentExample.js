// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import PropTypes from 'prop-types';
import { Box, Text } from 'grommet';
import { BACKDROP, Bar, Lines } from './utils';

const Label = ({ children }) => <Text size="small">{children}</Text>;

Label.propTypes = {
  children: PropTypes.node.isRequired,
};

// A small tile such as a KPI: a label and one figure, shown as a bar.
const Tile = () => (
  <Box
    background="background-contrast"
    round="small"
    pad="small"
    gap="small"
    basis="1/2"
  >
    <Label>contrast</Label>
    <Bar width="60%" height="20px" round="xsmall" />
  </Box>
);

// A card on the page. Its tiles are small fills that are local to the card.
// The panel within it reads as a container in its own right, so it takes
// the tone the card is not.
export const FillsInsideComponentExample = () => (
  <Box
    background={{ color: BACKDROP }}
    round="medium"
    pad="large"
    align="center"
  >
    <Box
      background="background-surface-base"
      round="large"
      pad="medium"
      gap="medium"
      width={{ width: '100%', max: 'medium' }}
    >
      <Label>base</Label>
      <Box
        background="background-surface-tone-1"
        round="medium"
        pad="medium"
        gap="small"
      >
        <Label>tone 1</Label>
        <Lines widths={['70%', '45%']} />
        <Box
          background="background-surface-tone-2"
          round="small"
          pad="small"
          gap="small"
        >
          <Label>tone 2</Label>
          <Lines widths={['85%', '60%']} />
        </Box>
        <Box direction="row" gap="small">
          <Tile />
          <Tile />
        </Box>
      </Box>
    </Box>
  </Box>
);
