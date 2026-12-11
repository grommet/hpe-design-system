// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Pagination } from 'grommet';
import { useInert } from '@shared/hooks';

export const PaginationPreview = () => {
  const ref = useInert();

  return (
    <Pagination
      ref={ref}
      numberItems={30}
      step={10}
      page={2}
      border="top"
      pad={{ top: '3xsmall' }}
    />
  );
};
