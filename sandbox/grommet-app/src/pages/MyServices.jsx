// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { List, Box, Text } from 'grommet';
import { DashboardCard } from '../components';
import services from '../mockData/services.json';

export const MyServices = () => {
  return (
    <DashboardCard title="My services" level={2}>
      <List
        data={services.services.slice(0, 5)}
        defaultItemProps={{
          pad: { horizontal: 'none', vertical: 'xsmall' },
        }}
      >
        {datum => (
          <Box>
            <Text>{datum.name}</Text>
            <Text size="xsmall">{datum.category}</Text>
          </Box>
        )}
      </List>
    </DashboardCard>
  );
};
