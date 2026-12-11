// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Grid, Box } from 'grommet';

export const GridPreview = () => (
  <Grid
    aria-hidden="true"
    fill
    columns={{ count: 4, size: 'flex' }}
    rows={['flex', 'flex']}
    gap="small"
    pad="small"
  >
    {[1, 2, 3, 4, 5, 6, 7, 8].map((cell) => (
      <Box key={cell} background="background-surface-tone-1" />
    ))}
  </Grid>
);
