// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box } from 'grommet';
import { Directions } from '@hpe-design/icons-grommet';
import { useInert } from '@shared/hooks';

export const NavigationPreview = () => {
  const ref = useInert();

  return (
    <Box ref={ref}>
      <Directions color="icon-strong" size="xxlarge" />
    </Box>
  );
};
