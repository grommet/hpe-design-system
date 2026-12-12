// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Grid, Notification } from 'grommet';
import { useInert } from '@shared/hooks';
import { PreviewAppHeader } from './GlobalHeaderPreview';

export const GlobalNotificationsPreview = () => {
  const ref = useInert();

  return (
    <Box
      ref={ref}
      fill
      pad={{ horizontal: 'medium', top: 'small' }}
      gap="xsmall"
    >
      <PreviewAppHeader />
      <Notification
        global
        status="critical"
        message="Service outage"
        onClose={() => {}}
      />
      <Grid columns={['flex', 'flex', 'flex']} gap="xsmall">
        {[1, 2, 3].map(item => (
          <Box
            key={item}
            background="background-surface-tone-1"
            round="xsmall"
            pad="small"
          />
        ))}
      </Grid>
    </Box>
  );
};
