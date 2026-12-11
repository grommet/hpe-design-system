// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, PageHeader } from 'grommet';
import { useInert } from '@shared/hooks';

export const PageHeaderPreview = () => {
  const ref = useInert();

  return (
    <Box ref={ref} fill="horizontal" pad={{ horizontal: 'medium' }}>
      <PageHeader
        title="Page title"
        subtitle="Page subtitle"
        level={2}
        size="small"
        pad="none"
      />
    </Box>
  );
};
