// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box } from 'grommet';

// A line of mock text. The heading and the text are the same height.
const Bar = props => (
  <Box
    background="decorative-neutral"
    pad={{ vertical: '4xsmall' }}
    responsive={false}
    round="xsmall"
    {...props}
  />
);

// The tutorial builds a hero section: a heading and text at the top left
// and an image on the right.
export const BoxModelPreview = () => (
  <Box aria-hidden="true" fill pad="small">
    <Box
      flex
      background="background-surface-tone-1"
      direction="row"
      gap="medium"
      pad="medium"
      round="small"
    >
      <Box flex gap="xsmall" responsive={false}>
        <Bar width="50%" />
        <Bar />
        <Bar width="75%" />
      </Box>
      <Box
        basis="1/3"
        background="background-accent-purple-weak"
        round="xsmall"
      />
    </Box>
  </Box>
);
