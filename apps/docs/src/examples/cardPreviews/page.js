// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box } from 'grommet';

export const PagePreview = () => (
  <Box
    aria-hidden="true"
    background="background-surface-base"
    fill
    gap="small"
    pad="small"
    responsive={false}
  >
    <Box
      background="background-contrast"
      width="3xsmall"
      pad={{ vertical: '3xsmall' }}
      round="xsmall"
      responsive={false}
    />
    <Box flex background="background-surface-tone-1" round="xsmall" />
  </Box>
);
