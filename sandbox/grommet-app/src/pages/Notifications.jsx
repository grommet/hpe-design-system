// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { Box, Heading, List, Text } from 'grommet';
import {
  StatusCritical,
  StatusWarning,
  StatusGood,
  Info,
} from '@hpe-design/icons-grommet';
import { DashboardCard, NotificationMetric } from '../components';
import notifications from '../mockData/notifications.json';
import { useContext } from 'react';
import { SkeletonContext } from '../components';

const statuses = {
  critical: {
    background: 'background-critical',
    icon: <StatusCritical color="icon-critical" height="medium" />,
    iconCompact: <StatusCritical color="icon-critical" height="medium" />,
    label: 'Critical',
  },
  warning: {
    background: 'background-warning',
    icon: <StatusWarning color="icon-warning" height="medium" />,
    iconCompact: <StatusWarning color="icon-warning" height="medium" />,
    label: 'Warning',
  },
  ok: {
    background: 'background-ok',
    icon: <StatusGood color="icon-ok" height="medium" />,
    iconCompact: <StatusGood color="icon-ok" height="medium" />,
    label: 'Ok',
  },
  info: {
    background: 'background-info',
    icon: <Info color="icon-info" height="medium" />,
    iconCompact: <StatusGood color="icon-info" height="medium" />,
    label: 'Information',
  },
};

export const Notifications = () => {
  const skeleton = useContext(SkeletonContext);
  return (
    <DashboardCard title="Notifications" level={2} skeleton={false}>
      <Box gap="medium">
        <Box direction="row" gap="3xsmall">
          <NotificationMetric status="critical" value={1} />
          <NotificationMetric status="warning" value={6} />
          <NotificationMetric status="ok" value={86} />
          <NotificationMetric status="info" value={17} />
        </Box>
        <Box gap="xsmall">
          <Heading level={3} margin="none">
            Recents
          </Heading>
          <List
            data={notifications.notifications}
            defaultItemProps={{
              border: { side: 'top', color: 'border-weak' },
              pad: 'xsmall',
            }}
          >
            {datum => (
              <Box
                direction="row"
                justify="between"
                gap="medium"
                skeleton={skeleton}
              >
                <Box direction="row" gap="xsmall">
                  {!skeleton ? statuses[datum.status].iconCompact : undefined}
                  <Box flex={false}>
                    <Text weight={500} color="text-strong">
                      {datum.service}
                    </Text>
                  </Box>
                  <Text truncate>{datum.message}</Text>
                </Box>
                <Box flex={false}>
                  <Text>
                    {Intl.DateTimeFormat(undefined, {
                      timeStyle: 'short',
                    }).format(new Date(datum.createdAt))}
                  </Text>
                </Box>
              </Box>
            )}
          </List>
        </Box>
      </Box>
    </DashboardCard>
  );
};
