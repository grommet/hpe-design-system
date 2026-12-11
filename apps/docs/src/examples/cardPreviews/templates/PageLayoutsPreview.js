// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Grid } from 'grommet';
import { useInert } from '@shared/hooks';
import { PreviewAppHeader } from './GlobalHeaderPreview';

// Header and navigation sit on the page; the content column is centered
// within the page margins.
export const PageLayoutsPreview = () => {
  const ref = useInert();

  return (
    <Grid
      ref={ref}
      fill
      columns={['auto', 'flex']}
      rows={['auto', 'flex']}
      areas={[
        ['header', 'header'],
        ['nav', 'main'],
      ]}
    >
      <Box gridArea="header">
        <PreviewAppHeader />
      </Box>
      <Box gridArea="nav" pad="large" background="background-surface-tone-1" />
      <Box gridArea="main" pad={{ horizontal: 'large', vertical: 'small' }}>
        <Box gap="xsmall" flex>
          <Box
            background="decorative-brand"
            round="xxsmall"
            pad="xsmall"
            width="50%"
          />
          <Box flex background="background-surface-tone-1" round="xsmall" />
        </Box>
      </Box>
    </Grid>
  );
};
