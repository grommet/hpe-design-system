// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, List } from 'grommet';
import { useInert } from '@shared/hooks';

export const ListsPreview = () => {
  const ref = useInert();

  return (
    <Box ref={ref} width="small">
      <List
        data={['1 Dozen eggs', '2 Gallons of milk', '4 Sticks of butter']}
      />
    </Box>
  );
};
