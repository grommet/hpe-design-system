// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box } from 'grommet';

export const LayerPreview = () => (
  <Box fill direction="row" justify="end" background="background-screenOverlay">
    <Box
      basis="1/4"
      background="background-surface-floating"
      elevation="large"
    />
  </Box>
);
