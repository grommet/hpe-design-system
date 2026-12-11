// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Skeleton } from 'grommet';

export const SkeletonPreview = () => (
  <Box fill="horizontal" gap="xsmall">
    {['full', '75%', '50%'].map((width) => (
      <Skeleton
        key={width}
        width={width}
        round="xsmall"
        background="background-surface-tone-1"
      />
    ))}
  </Box>
);
