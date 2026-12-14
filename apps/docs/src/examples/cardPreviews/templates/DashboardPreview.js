// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Grid } from 'grommet';
import { useInert } from '@shared/hooks';

const chartColors = [
  'decorative-brand',
  'decorative-green',
  'decorative-purple',
  'decorative-blue',
  'decorative-neutral',
  'decorative-cyan',
];

export const DashboardPreview = () => {
  const ref = useInert();

  return (
    <Box ref={ref} fill align="center" pad="small" responsive={false}>
      <Grid
        fill
        width={{ max: 'medium' }}
        columns={{ count: 3, size: 'auto' }}
        rows={['flex', 'flex']}
        gap="xsmall"
        responsive={false}
      >
        {chartColors.map(color => (
          <Box
            key={color}
            background="background-surface-tone-1"
            round="xsmall"
            pad="xsmall"
            gap="xxsmall"
            responsive={false}
          >
            <Box
              background="decorative-neutral"
              round="xsmall"
              pad={{ vertical: '4xsmall' }}
              width="50%"
              responsive={false}
            />
            <Box flex background={color} round="xxsmall" responsive={false} />
          </Box>
        ))}
      </Grid>
    </Box>
  );
};
