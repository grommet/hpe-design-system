// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, DataTable, Text } from 'grommet';
import { useInert } from '@shared/hooks';
import { StatusIcon } from '../components/datatable/StatusIcon';

const data = [
  { name: 'Server 1', status: 'critical', label: 'Critical' },
  { name: 'Server 2', status: 'warning', label: 'Warning' },
  { name: 'Server 3', status: 'ok', label: 'OK' },
];

const columns = [
  {
    property: 'status',
    header: 'Status',
    render: ({ status, label }) => (
      <Box direction="row" align="center" gap="xsmall">
        <StatusIcon status={status} />
        <Text>{label}</Text>
      </Box>
    ),
  },
  { property: 'name', header: 'Name' },
];

export const DataTablePreview = () => {
  const ref = useInert();

  return (
    <Box ref={ref}>
      {/* eslint-disable-next-line grommet/datatable-aria-describedby */}
      <DataTable
        primaryKey="name"
        columns={columns}
        data={data}
        pad={{ horizontal: 'small', vertical: 'xxsmall' }}
      />
    </Box>
  );
};
