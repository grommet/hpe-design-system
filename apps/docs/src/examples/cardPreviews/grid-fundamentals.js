// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Grid, Box } from 'grommet';

// The tutorial builds a grid of product cards. Each cell stands for one
// card, with an image and a line of text.
export const GridFundamentalsPreview = () => (
  <Grid
    aria-hidden="true"
    fill
    columns={{ count: 3, size: 'flex' }}
    rows={['flex', 'flex']}
    gap="xsmall"
    pad="small"
  >
    {[1, 2, 3, 4, 5, 6].map(product => (
      <Box
        key={product}
        background="background-surface-tone-1"
        gap="xxsmall"
        pad="xxsmall"
        responsive={false}
        round="xsmall"
      >
        <Box flex background="background-surface-tone-2" round="xxsmall" />
        <Box
          background="background-contrast"
          pad={{ vertical: '4xsmall' }}
          responsive={false}
          round="xsmall"
          width="2/3"
        />
      </Box>
    ))}
  </Grid>
);
