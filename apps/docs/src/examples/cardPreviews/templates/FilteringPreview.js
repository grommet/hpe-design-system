// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Button } from 'grommet';
import { Filter } from '@hpe-design/icons-grommet';
import { useInert } from '@shared/hooks';

export const FilteringPreview = () => {
  const ref = useInert();

  return (
    <Box ref={ref}>
      <Button
        a11yTitle="Filter, 2 filters applied"
        icon={<Filter size="xxlarge" />}
        badge={2}
        kind="toolbar"
      />
    </Box>
  );
};
