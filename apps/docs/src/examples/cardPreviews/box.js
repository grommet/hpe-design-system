// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box } from 'grommet';

// One Box with a background, a border, rounded corners and padding. The
// block inside it makes the padding visible.
export const BoxPreview = () => (
  <Box aria-hidden="true" fill align="center" pad="small">
    <Box
      background="background-accent-purple-weak"
      border={{ color: 'border-accent-purple-strong' }}
      flex
      pad="medium"
      round="medium"
      width="small"
    >
      <Box flex background="background-surface-tone-2" round="small" />
    </Box>
  </Box>
);
