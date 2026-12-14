// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Grid, Notification } from 'grommet';
import { useInert } from '@shared/hooks';
import { PreviewAppHeader } from './GlobalHeaderPreview';

// The thumbnail keeps its height at every breakpoint, so spacing inside the
// drawing is not responsive, and its width is capped so that it does not
// stretch across a wide thumbnail.
export const GlobalNotificationsPreview = () => {
  const ref = useInert();

  return (
    <Box ref={ref} fill align="center" pad={{ horizontal: 'small' }}>
      <Box
        fill="horizontal"
        width={{ max: 'medium' }}
        pad={{ top: 'small' }}
        gap="xsmall"
        responsive={false}
      >
        <PreviewAppHeader />
        <Notification
          global
          status="critical"
          message="Service outage"
          onClose={() => {}}
        />
        <Grid
          columns={['flex', 'flex', 'flex']}
          gap="xsmall"
          responsive={false}
        >
          {[1, 2, 3].map(item => (
            <Box
              key={item}
              background="background-surface-tone-1"
              round="xsmall"
              pad="small"
              responsive={false}
            />
          ))}
        </Grid>
      </Box>
    </Box>
  );
};
