// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box } from 'grommet';
import { Globe } from '@hpe-design/icons-grommet';
import { useInert } from '@shared/hooks';
import { PreviewIcon } from './PreviewIcon';

export const InternationalizationPreview = () => {
  const ref = useInert();

  return (
    <Box ref={ref}>
      <PreviewIcon icon={Globe} color="icon-strong" />
    </Box>
  );
};
