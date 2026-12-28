// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { Fragment, useContext } from 'react';
import PropTypes from 'prop-types';
import {
  Anchor,
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  DataChart,
  Grid,
  Heading,
  Image,
  Menu,
  Meter,
  Notification,
  Page,
  PageContent,
  PageHeader,
  ResponsiveContext,
  Stack,
  Text,
  TextInput,
} from 'grommet';
import {
  AIGen,
  Catalog,
  Cloud,
  Configure,
  Device,
  Down,
  Edit,
  Group,
  Help,
  LinkNext,
  Location,
  Menu as MenuIcon,
  Notification as NotificationIcon,
  Search,
  Services,
  Share,
  StatusCritical,
  StatusWarning,
  Table,
  User,
  UserAdd,
  UserAdmin,
} from '@hpe-design/icons-grommet';
import {
  DashboardCard,
  Legend,
  Metric,
  NotificationMetric,
} from '../components';

const noop = () => {};

const deviceLegend = [
  { color: 'graph-0', label: 'Require assignments', value: 10 },
  { color: 'graph-1', label: 'Require subscriptions', value: 30 },
  { color: 'graph-2', label: 'Assigned and subscribed', value: 60 },
];

const userLegend = [
  { color: 'graph-0', label: 'Assigned and subscribed', value: 60 },
  { color: 'graph-1', label: 'Inactive', value: 30 },
  { color: 'graph-2', label: 'Unverified', value: 10 },
];

const sustainability = [
  { date: '2023-01-01', emissions: 30, energy: 20, cost: 20 },
  { date: '2023-02-01', emissions: 32, energy: 28, cost: 24 },
  { date: '2023-03-01', emissions: 28, energy: 24, cost: 22 },
  { date: '2023-04-01', emissions: 34, energy: 34, cost: 30 },
  { date: '2023-05-01', emissions: 33, energy: 30, cost: 28 },
  { date: '2023-06-01', emissions: 38, energy: 42, cost: 40 },
  { date: '2023-07-01', emissions: 36, energy: 38, cost: 38 },
  { date: '2023-08-01', emissions: 46, energy: 52, cost: 52 },
  { date: '2023-09-01', emissions: 52, energy: 60, cost: 60 },
  { date: '2023-10-01', emissions: 70, energy: 78, cost: 74 },
];

const sustainabilityMetrics = [
  {
    label: 'Carbon emissions',
    unit: 'MTCO2e',
    value: 132000,
    property: 'emissions',
    color: 'graph-0',
  },
  {
    label: 'Energy consumption',
    unit: 'kWh',
    value: 325000,
    property: 'energy',
    color: 'graph-1',
  },
  {
    label: 'Energy cost',
    unit: 'USD',
    value: 48750,
    property: 'cost',
    color: 'graph-2',
  },
];

const recentServices = [
  {
    name: 'HPE GreenLake Flex Solutions',
    category: 'Compute',
    date: 'Mar 2nd, 2025',
  },
  {
    name: 'Aruba Central cordelia',
    category: 'Management & Governance',
    date: 'Mar 30th, 2025',
  },
  {
    name: 'HCIPOC',
    category: 'Management & Governance',
    date: 'Feb 16th, 2025',
  },
  { name: 'Data Services', category: 'Storage', date: 'Jan 12th, 2025' },
  {
    name: 'Wellness Dashboard',
    category: 'Management & Governance',
    date: 'Jan 2nd, 2025',
  },
];

const recentNotifications = [
  {
    status: 'warning',
    source: 'Block storage',
    message: 'We are experiencing an issu...',
    time: 'now: a min ago',
  },
  {
    status: 'critical',
    source: 'Networking',
    message: 'Critical fan faults and system s...',
    time: '7 minutes ago',
  },
  {
    status: 'critical',
    source: 'Networking',
    message: 'Critical fan faults and system shutd...',
    time: 'yesterday',
  },
  {
    status: 'warning',
    source: 'Compute',
    message: 'HPE Apollo 2000 Gen 10 Plus -...',
    time: 'Wed, 3 May 2023',
  },
  {
    status: 'critical',
    source: 'Networking',
    message: 'Critical fan faults and syste...',
    time: 'Mon, 1 May 2023',
  },
];

const monthlyCharges = [
  { month: 'Jan', storage: 30, compute: 20, networking: 20 },
  { month: 'Feb', storage: 65, compute: 30, networking: 45 },
  { month: 'Mar', storage: 40, compute: 30, networking: 40 },
  { month: 'Apr', storage: 35, compute: 25, networking: 25 },
  { month: 'May', storage: 45, compute: 25, networking: 35 },
  { month: 'Jun', storage: 40, compute: 30, networking: 75 },
  { month: 'Jul', storage: 20, compute: 15, networking: 15 },
  { month: 'Aug', storage: 55, compute: 30, networking: 45 },
  { month: 'Sept', storage: 40, compute: 35, networking: 45 },
];

const expiringSubscriptions = [
  {
    name: 'Aruba NetInsight 90 Day Eval Subscription',
    expired: 'Expired Mar 24th, 2026',
  },
  {
    name: 'Backup and Recovery 90 Day Eval Subscription',
    expired: 'Expired Mar 30th, 2026',
  },
  {
    name: 'Block Storage 90 Day Eval Subscription',
    expired: 'Expired Apr 15th, 2026',
  },
];

const quickActions = [
  { label: 'Add devices', icon: <Device aria-hidden="true" /> },
  { label: 'Add service subscription', icon: <Cloud aria-hidden="true" /> },
  { label: 'Add users', icon: <UserAdd aria-hidden="true" /> },
  { label: 'Assign roles', icon: <UserAdmin aria-hidden="true" /> },
  { label: 'Create location', icon: <Location aria-hidden="true" /> },
];

const recommended = [
  {
    title: 'Machine Learning',
    description: 'Bring DevOps features to the machine learning lifecycle.',
  },
  {
    title: 'Backup & Recovery',
    description: "Data protection as a service that's secure & reliable",
    external: true,
  },
  {
    title: 'Data Fabric',
    description:
      'Accelerate configuring, monitoring, and managing storage fabrics.',
  },
];

const learn = [
  {
    title: 'Explore GreenLake',
    description:
      'Learn more about what the GreenLake platform has to offer.',
  },
  {
    title: 'HPE GreenLake Developer Portal',
    description: 'Integrate apps and services.',
    external: true,
  },
  {
    title: "What's New on HPE GreenLake",
    description: 'See the latest release information and announcements.',
  },
  {
    title: 'Test Drive HPE GreenLake',
    description:
      'Experience the edge-to-cloud. Try before you buy.',
    external: true,
  },
];

const statusIcons = {
  critical: <StatusCritical color="icon-critical" />,
  warning: <StatusWarning color="icon-warning" />,
};

const Divider = () => <Box border={{ side: 'bottom', color: 'border-weak' }} />;

const AppHeader = () => {
  const size = useContext(ResponsiveContext);
  const narrow = ['xsmall', 'small'].includes(size);
  return (
    <Box
      as="header"
      direction="row"
      align="center"
      justify="between"
      gap="small"
      background="background-front"
      elevation="small"
      pad={{ horizontal: 'xsmall', vertical: 'small' }}
      wrap
    >
      <Box direction="row" align="center" gap="small" flex>
        <Button
          icon={<MenuIcon aria-hidden="true" />}
          a11yTitle="Open navigation"
        />
        <Box height="32px" width="125px" align="start" flex={false}>
          <Image
            src="/hpe-grnlk-pos-rgb.svg"
            fit="contain"
            alt="HPE GreenLake"
          />
        </Box>
        <Menu
          label="Workspace name"
          icon={<Down aria-hidden="true" />}
          reverse
          items={[{ label: 'Workspace name', onClick: noop }]}
        />
        <Box width={narrow ? undefined : 'medium'} flex={narrow}>
          <TextInput
            icon={<Search aria-hidden="true" />}
            placeholder="Search"
            a11yTitle="Search"
          />
        </Box>
      </Box>
      <Box direction="row" gap="xsmall">
        <Button
          icon={<AIGen aria-hidden="true" />}
          a11yTitle="AI assistant"
        />
        <Button
          icon={<NotificationIcon aria-hidden="true" />}
          a11yTitle="Notifications"
        />
        <Button icon={<Help aria-hidden="true" />} a11yTitle="Help" />
        <Button icon={<Catalog aria-hidden="true" />} a11yTitle="Catalog" />
        <Button icon={<User aria-hidden="true" />} a11yTitle="Account" />
      </Box>
    </Box>
  );
};

const LinkItem = ({ title, description, external }) => (
  <Button plain onClick={noop}>
    <Box direction="row" justify="between" align="start" gap="small">
      <Box gap="xxsmall">
        <Text weight={500} color="text-strong">
          {title}
        </Text>
        <Text size="small">{description}</Text>
      </Box>
      {external ? (
        <Share color="icon-primary" aria-hidden="true" />
      ) : (
        <LinkNext color="icon-primary" aria-hidden="true" />
      )}
    </Box>
  </Button>
);

LinkItem.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  external: PropTypes.bool,
};

const DonutSummary = ({ a11yTitle, caption, total, values }) => (
  <Stack anchor="center" alignSelf="center">
    <Meter
      a11yTitle={a11yTitle}
      type="circle"
      values={values}
      size="small"
      thickness="medium"
    />
    <Box align="center" pad={{ bottom: 'xsmall' }}>
      <Text size="xxlarge" weight={500} color="text-strong">
        {total}
      </Text>
      <Text size="small">{caption}</Text>
    </Box>
  </Stack>
);

DonutSummary.propTypes = {
  a11yTitle: PropTypes.string,
  caption: PropTypes.string,
  total: PropTypes.number,
  values: PropTypes.arrayOf(PropTypes.shape({})),
};

const LegendList = ({ items }) => (
  <Box gap="small">
    {items.map(({ color, label, value }) => (
      <Box key={label} direction="row" align="start" justify="between" gap="small">
        <Legend color={color} label={label} />
        <Text size="small" color="text-strong" wordBreak="keep-all">
          {`${value}% (20 TiB)`}
        </Text>
      </Box>
    ))}
  </Box>
);

LegendList.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({})),
};

const SustainabilityTrend = ({ property, color }) => (
  <DataChart
    data={sustainability}
    series={['date', property]}
    chart={[
      {
        property,
        type: 'area',
        thickness: 'xsmall',
        color: { color, opacity: 'strong' },
      },
      {
        property,
        type: 'line',
        thickness: 'xxsmall',
        color,
        round: true,
      },
    ]}
    axis={false}
    size={{ height: 'xxsmall' }}
  />
);

SustainabilityTrend.propTypes = {
  property: PropTypes.string,
  color: PropTypes.string,
};

const RecentServiceRow = ({ service, narrow }) => (
  <Box
    border={{ side: 'top', color: 'border-weak' }}
    pad={{ vertical: 'small' }}
  >
    <Grid
      columns={narrow ? ['flex', 'auto'] : ['flex', 'flex', 'flex', 'auto']}
      gap="medium"
      align="center"
    >
      {narrow ? (
        <Box>
          <Text weight={500} color="text-strong">
            {service.name}
          </Text>
          <Text>{service.category}</Text>
          <Text>{service.date}</Text>
        </Box>
      ) : (
        <>
          <Text weight={500} color="text-strong">
            {service.name}
          </Text>
          <Text>{service.category}</Text>
          <Text>{service.date}</Text>
        </>
      )}
      <Button label="Launch" a11yTitle={`Launch ${service.name}`} />
    </Grid>
  </Box>
);

RecentServiceRow.propTypes = {
  service: PropTypes.shape({
    name: PropTypes.string,
    category: PropTypes.string,
    date: PropTypes.string,
  }),
  narrow: PropTypes.bool,
};

const RecentNotification = ({ item }) => (
  <Box
    direction="row"
    align="center"
    gap="small"
    border={{ side: 'bottom', color: 'border-weak' }}
    pad={{ vertical: 'xsmall' }}
  >
    {statusIcons[item.status]}
    <Box flex>
      <Text truncate>
        <Text weight={500} color="text-strong">
          {item.source}
        </Text>{' '}
        {item.message}
      </Text>
    </Box>
    <Text size="small" wordBreak="keep-all">
      {item.time}
    </Text>
  </Box>
);

RecentNotification.propTypes = {
  item: PropTypes.shape({
    status: PropTypes.string,
    source: PropTypes.string,
    message: PropTypes.string,
    time: PropTypes.string,
  }),
};

const Example = () => {
  const size = useContext(ResponsiveContext);
  const narrow = ['xsmall', 'small'].includes(size);
  const showRail = !narrow;
  const multiColumn = !['xsmall', 'small', 'medium'].includes(size);

  const pageAreas = showRail
    ? [
        { name: 'header', start: [0, 0], end: [0, 0] },
        { name: 'main', start: [0, 1], end: [0, 1] },
        { name: 'rail', start: [1, 1], end: [1, 1] },
      ]
    : [
        { name: 'header', start: [0, 0], end: [0, 0] },
        { name: 'main', start: [0, 1], end: [0, 1] },
        { name: 'rail', start: [0, 2], end: [0, 2] },
      ];

  return (
    <Box background="background-back" fill="horizontal">
      <AppHeader />
      <Page pad={{ top: 'large', bottom: 'xlarge' }}>
        <PageContent responsive="container">
          <Grid
            columns={showRail ? ['flex', 'medium'] : ['auto']}
            rows={showRail ? ['auto', 'auto'] : ['auto', 'auto', 'auto']}
            areas={pageAreas}
            gap={{ column: 'large', row: 'medium' }}
          >
            <Box gridArea="header">
              <PageHeader
                title="Home"
                actions={
                  <Button
                    label="Customize"
                    icon={<Configure aria-hidden="true" />}
                    reverse
                  />
                }
                pad="none"
              />
            </Box>

            <Box gridArea="main" gap="medium">
              <Grid columns={narrow ? ['auto'] : ['flex', 'flex']} gap="medium">
                <DashboardCard
                  icon={<Services aria-hidden="true" />}
                  title="Find services"
                  subtitle="Discover and launch services."
                  level={2}
                />
                <DashboardCard
                  icon={<Group aria-hidden="true" />}
                  title="Manage workspace"
                  subtitle="Configure users, access, and more."
                  level={2}
                />
              </Grid>

              <Grid
                columns={multiColumn ? ['flex', 'flex', 'flex'] : ['auto']}
                gap="medium"
              >
                <DashboardCard
                  title="Billing"
                  subtitle="August 1-10, 2023"
                  level={2}
                  footer={
                    <Notification
                      status="warning"
                      message="Your costs have increased by 14% this month. Avoid surprises with a"
                      actions={[{ label: 'budget alert.' }]}
                    />
                  }
                >
                  <Box gap="medium">
                    <Metric label="Month-to-date" value="$618.18" size="large" />
                    <Metric
                      label="End-of-month (forecasted)"
                      value="$780.56"
                      size="large"
                    />
                  </Box>
                </DashboardCard>

                <DashboardCard title="Device" level={2}>
                  <Box gap="medium">
                    <DonutSummary
                      a11yTitle="Device status distribution"
                      caption="Total devices"
                      total={347}
                      values={deviceLegend.map(({ color, value }) => ({
                        color,
                        value,
                      }))}
                    />
                    <LegendList items={deviceLegend} />
                  </Box>
                </DashboardCard>

                <DashboardCard title="Sustainability overview" level={2}>
                  <Grid columns={[['min-content', 'auto'], 'flex']} gap="medium">
                    {sustainabilityMetrics.map(
                      ({ label, unit, value, property, color }) => (
                        <Fragment key={label}>
                          <Metric
                            label={label}
                            unit={unit}
                            value={value}
                            size="small"
                          />
                          <SustainabilityTrend
                            property={property}
                            color={color}
                          />
                        </Fragment>
                      ),
                    )}
                  </Grid>
                </DashboardCard>
              </Grid>

              <Card>
                <CardHeader
                  align="center"
                  pad={{ horizontal: 'medium', top: 'medium', bottom: 'xsmall' }}
                >
                  <Heading level={2} margin="none">
                    Recent services
                  </Heading>
                  <Box direction="row" align="center" gap="small">
                    <Button
                      icon={<Table aria-hidden="true" />}
                      a11yTitle="Table view"
                    />
                    <Anchor label="My services" onClick={noop} />
                  </Box>
                </CardHeader>
                <CardBody pad={{ horizontal: 'medium', bottom: 'medium' }}>
                  {recentServices.map(service => (
                    <RecentServiceRow
                      key={service.name}
                      service={service}
                      narrow={narrow}
                    />
                  ))}
                </CardBody>
              </Card>

              <Grid
                columns={multiColumn ? ['medium', 'flex'] : ['auto']}
                gap="medium"
              >
                <DashboardCard
                  title="Users"
                  level={2}
                  footer={
                    <Notification
                      status="warning"
                      message="19 unverified users to be removed."
                    />
                  }
                >
                  <Box gap="medium">
                    <DonutSummary
                      a11yTitle="User status distribution"
                      caption="Total users"
                      total={1345}
                      values={userLegend.map(({ color, value }) => ({
                        color,
                        value,
                      }))}
                    />
                    <LegendList items={userLegend} />
                  </Box>
                </DashboardCard>

                <DashboardCard title="Notifications" level={2}>
                  <Box gap="medium">
                    <Grid
                      columns={narrow ? ['flex', 'flex'] : ['flex', 'flex', 'flex', 'flex']}
                      gap="xsmall"
                    >
                      <NotificationMetric status="critical" value={3} />
                      <NotificationMetric status="warning" value={2} />
                      <NotificationMetric status="ok" value={86} />
                      <NotificationMetric status="info" value={17} />
                    </Grid>
                    <Box gap="xsmall">
                      <Heading level={3} margin="none">
                        Recents
                      </Heading>
                      <Box>
                        {recentNotifications.map(item => (
                          <RecentNotification
                            key={`${item.source}-${item.time}`}
                            item={item}
                          />
                        ))}
                      </Box>
                    </Box>
                  </Box>
                </DashboardCard>
              </Grid>

              <Grid columns={multiColumn ? ['flex', 'flex'] : ['auto']} gap="medium">
                <DashboardCard title="Monthly charges" level={2}>
                  <Box gap="small">
                    <Box direction="row" gap="small">
                      <Box justify="between" align="end" aria-hidden="true">
                        <Text size="small">$150K</Text>
                        <Text size="small">$0K</Text>
                      </Box>
                      <Box flex>
                        <Stack guidingChild="last" fill="horizontal">
                          <Box direction="row" fill>
                            {monthlyCharges.map(({ month }) => (
                              <Box
                                key={month}
                                flex
                                pad={{ horizontal: 'small' }}
                              >
                                <Box fill background="background-contrast" />
                              </Box>
                            ))}
                          </Box>
                          <DataChart
                            a11yTitle="Monthly charges by service, January to September"
                            data={monthlyCharges}
                            series={['month', 'storage', 'compute', 'networking']}
                            chart={[
                              {
                                type: 'bars',
                                property: [
                                  {
                                    property: 'storage',
                                    thickness: 'small',
                                    color: 'graph-0',
                                  },
                                  {
                                    property: 'compute',
                                    thickness: 'small',
                                    color: 'graph-1',
                                  },
                                  {
                                    property: 'networking',
                                    thickness: 'small',
                                    color: 'graph-2',
                                  },
                                ],
                              },
                            ]}
                            axis={false}
                            bounds={{
                              x: [-0.5, monthlyCharges.length - 0.5],
                              y: [0, 150],
                            }}
                            size={{ width: 'fill', height: 'small' }}
                          />
                        </Stack>
                        <Box direction="row" justify="between">
                          <Text size="small">Jan</Text>
                          <Text size="small">Sept</Text>
                        </Box>
                      </Box>
                    </Box>
                    <Box direction="row" alignSelf="center" gap="medium" wrap>
                      <Legend label="Storage" color="graph-0" />
                      <Legend label="Compute" color="graph-1" />
                      <Legend label="Networking" color="graph-2" />
                    </Box>
                  </Box>
                </DashboardCard>

                <DashboardCard title="Expiring subscriptions" level={2}>
                  <Box>
                    {expiringSubscriptions.map(({ name, expired }) => (
                      <Box
                        key={name}
                        direction="row"
                        align="start"
                        gap="small"
                        border={{ side: 'bottom', color: 'border-weak' }}
                        pad={{ vertical: 'small' }}
                      >
                        <StatusCritical color="icon-critical" />
                        <Box>
                          <Text weight={500} color="text-strong">
                            {name}
                          </Text>
                          <Text size="small">{expired}</Text>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </DashboardCard>
              </Grid>
            </Box>

            <Box
              gridArea="rail"
              alignSelf="start"
              background="background-front"
              round="medium"
              pad="large"
              gap="large"
            >
              <Box gap="small">
                <Box direction="row" justify="between" align="center">
                  <Heading level={2} margin="none">
                    Quick actions
                  </Heading>
                  <Button
                    label="Edit"
                    icon={<Edit aria-hidden="true" />}
                    reverse
                    size="small"
                    onClick={noop}
                  />
                </Box>
                <Box align="start" gap="small">
                  {quickActions.map(({ label, icon }) => (
                    <Anchor key={label} label={label} icon={icon} onClick={noop} />
                  ))}
                </Box>
              </Box>
              <Divider />
              <Box gap="medium">
                <Heading level={2} margin="none">
                  Recommended for you
                </Heading>
                {recommended.map(item => (
                  <LinkItem key={item.title} {...item} />
                ))}
              </Box>
              <Divider />
              <Box gap="medium">
                <Heading level={2} margin="none">
                  Learn
                </Heading>
                {learn.map(item => (
                  <LinkItem key={item.title} {...item} />
                ))}
              </Box>
            </Box>
          </Grid>
        </PageContent>
      </Page>
    </Box>
  );
};

export default Example;
