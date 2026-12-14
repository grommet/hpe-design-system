// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box } from 'grommet';

export const LayerPreview = () => (
  <Box
    fill
    align="center"
    justify="center"
    background="background-screenOverlay"
  >
    <Box
      background="background-surface-floating"
      elevation="large"
      height="3xsmall"
      round="medium"
      width="xsmall"
    />
  </Box>
);
