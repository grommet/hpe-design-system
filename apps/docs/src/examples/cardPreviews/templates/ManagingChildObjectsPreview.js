// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Text } from 'grommet';
import { Down } from '@hpe-design/icons-grommet';
import { useInert } from '@shared/hooks';

export const ManagingChildObjectsPreview = () => {
  const ref = useInert();

  return (
    <Box ref={ref} width="small">
      <Box
        pad={{ bottom: 'xsmall' }}
        border={{ side: 'bottom', color: 'border-weak' }}
      >
        <Text color="text-strong" weight={500} size="large">
          Permissions
        </Text>
      </Box>
      <Box
        direction="row"
        align="center"
        justify="between"
        pad={{ vertical: 'xsmall' }}
        border={{ side: 'bottom', color: 'border-weak' }}
      >
        <Box>
          <Text color="text-strong" weight={500}>
            Clusters
          </Text>
          <Text>Admin</Text>
        </Box>
        <Down />
      </Box>
    </Box>
  );
};
