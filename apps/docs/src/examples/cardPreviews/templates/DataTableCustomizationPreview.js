// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Grid } from 'grommet';
import {
  StatusCritical,
  StatusGood,
  StatusWarning,
} from '@hpe-design/icons-grommet';
import { useInert } from '@shared/hooks';

const statuses = [
  <StatusCritical color="status-critical" size="medium" />,
  <StatusWarning color="status-warning" size="medium" />,
  <StatusGood color="status-ok" size="medium" />,
  <StatusGood color="status-ok" size="medium" />,
];

const Cell = props => (
  <Box
    background="background-surface-tone-1"
    round="xxsmall"
    pad={{ vertical: '3xsmall' }}
    {...props}
  />
);

const HeaderCell = props => <Cell pad={{ vertical: 'xxsmall' }} {...props} />;

export const DataTableCustomizationPreview = () => {
  const ref = useInert();

  return (
    <Box ref={ref} fill="horizontal" width={{ max: 'medium' }} pad="medium">
      <Grid
        columns={['auto', '1/4', 'flex', 'flex', 'flex']}
        gap={{ row: 'xsmall', column: 'small' }}
        align="center"
      >
        <HeaderCell gridArea="1 / 1 / 2 / 3" />
        <HeaderCell />
        <HeaderCell />
        <HeaderCell />
        {statuses.map((icon, index) => (
          <React.Fragment key={index}>
            {icon}
            <Cell />
            <Cell />
            <Cell />
            <Cell />
          </React.Fragment>
        ))}
      </Grid>
    </Box>
  );
};
