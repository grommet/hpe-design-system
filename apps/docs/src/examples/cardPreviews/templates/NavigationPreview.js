// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box } from 'grommet';
import { Directions } from '@hpe-design/icons-grommet';
import { useInert } from '@shared/hooks';
import { PreviewIcon } from './PreviewIcon';

export const NavigationPreview = () => {
  const ref = useInert();

  return (
    <Box ref={ref}>
      <PreviewIcon icon={Directions} color="icon-strong" />
    </Box>
  );
};
