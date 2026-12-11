// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Pagination } from 'grommet';
import { useInert } from '@shared/hooks';

export const ScrollingPaginationPreview = () => {
  const ref = useInert();

  return (
    <Box
      ref={ref}
      fill
      direction="row"
      justify="between"
      pad={{ horizontal: 'large', vertical: 'small' }}
    >
      <Box justify="end">
        <Pagination numberItems={40} step={10} page={2} size="small" />
      </Box>
      <Box pad="5xsmall" border={{ side: 'vertical', color: 'border-weak' }}>
        <Box
          background="decorative-neutral"
          round="small"
          pad={{ horizontal: '3xsmall', vertical: 'medium' }}
        />
      </Box>
    </Box>
  );
};
