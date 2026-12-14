// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Grid, Box } from 'grommet';

export const GridPreview = () => (
  <Grid
    aria-hidden="true"
    fill
    columns={{ count: 3, size: 'flex' }}
    rows={['flex', 'flex']}
    gap="small"
    pad="small"
  >
    {[1, 2, 3, 4, 5, 6].map(cell => (
      <Box
        key={cell}
        background="background-accent-blue-weak"
        border={{ color: 'border-strong', style: 'dashed' }}
        round="xsmall"
      />
    ))}
  </Grid>
);
