// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Text } from 'grommet';
import { DashboardCard, Metric, metricSizes } from '../../../../components';
import { StatusGood } from '@hpe-design/icons-grommet';

export const SystemSummary = ({ size, ...rest }) => {
  return (
    <DashboardCard
      title="System"
      subtitle={null}
      level={3}
      hideCta
      icon={null}
      external={null}
      footer={null}
      inline={null}
      onClick={null}
      {...rest}
    >
      <Box direction="row" gap={{ column: 'medium', row: 'xsmall' }} wrap>
        <Metric
          label="Call home"
          value={
            <Box direction="row" align="center" gap="3xsmall">
              <StatusGood color="status-ok" />
              <Text
                size={metricSizes[size].value}
                color="text-strong"
                weight={500}
              >
                On
              </Text>
            </Box>
          }
          reverse
          options={null}
          unit={null}
          size={size}
        />
        <Metric
          label="Source"
          value="System name"
          reverse
          options={null}
          unit={null}
          size={size}
        />
      </Box>
    </DashboardCard>
  );
};
