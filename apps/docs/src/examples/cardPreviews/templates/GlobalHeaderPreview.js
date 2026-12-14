// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Grid } from 'grommet';
import { useInert } from '@shared/hooks';
import { HpeLogo } from '../../../components/content/AppIdentity';

export const PreviewAppHeader = () => (
  <Box
    pad={{ horizontal: 'small', vertical: 'xsmall' }}
    flex={false}
    responsive={false}
  >
    <HpeLogo />
  </Box>
);

export const GlobalHeaderPreview = () => {
  const ref = useInert();

  return (
    <Box
      ref={ref}
      fill
      background="background-surface-tone-1"
      pad={{ horizontal: 'large', vertical: 'medium' }}
    >
      <Box
        flex
        background="background-surface-tone-2"
        round="xsmall"
        overflow="hidden"
      >
        <PreviewAppHeader />
        <Grid columns={['flex', 'flex', 'flex']} gap="xsmall" pad="small">
          {[1, 2, 3, 4, 5, 6].map(item => (
            <Box
              key={item}
              background="background-surface-tone-1"
              round="xsmall"
              pad="medium"
            />
          ))}
        </Grid>
      </Box>
    </Box>
  );
};
