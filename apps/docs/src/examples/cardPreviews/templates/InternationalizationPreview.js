// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box } from 'grommet';
import { Globe } from '@hpe-design/icons-grommet';
import { useInert } from '@shared/hooks';

export const InternationalizationPreview = () => {
  const ref = useInert();

  return (
    <Box ref={ref}>
      <Globe color="icon-strong" size="xxlarge" />
    </Box>
  );
};
