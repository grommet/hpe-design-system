// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { Fragment, useContext } from 'react';
import PropTypes from 'prop-types';
import { ThemeContext } from 'styled-components';
import {
  Anchor,
  Box,
  Button,
  DataChart,
  Grid,
  Heading,
  Image,
  List,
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
  AIGenFill,
  Apps,
  Catalog,
  ChapterAdd,
  Cloud,
  Configure,
  Edit,
  Grid as GridIcon,
  Help,
  LinkNext,
  Map as MapIcon,
  Menu as MenuIcon,
  NewWindow,
  Notification as NotificationIcon,
  Search,
  StatusCritical,
  StatusGood,
  StatusInfo,
  StatusWarning,
  User,
  UserAdd,
} from '@hpe-design/icons-grommet';
import { DashboardCard, Legend, Metric } from '../components';
import ContentPane from '../components/ContentPane';
import { BackgroundContext } from '../contexts';
import sustainability from '../mockData/sustainability.json';

const backgroundContextValue = { backgroundBack: true };

const currencyOptions = {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
};

const statusIcons = {
  critical: <StatusCritical color="icon-critical" />,
  warning: <StatusWarning color="icon-warning" />,
  ok: <StatusGood color="icon-ok" />,
  info: <StatusInfo color="icon-info" />,
};

const tileBackgrounds = {
  critical: 'background-critical',
  warning: 'background-warning',
  ok: 'background-ok',
  info: 'background-info',
};

const quickActions = [
  { label: 'Add devices', icon: <ChapterAdd /> },
  { label: 'Add service subscription', icon: <Cloud /> },
  { label: 'Add users', icon: <UserAdd /> },
  { label: 'Assign roles', icon: <UserAdd /> },
  { label: 'Create location', icon: <MapIcon /> },
];

const recommended = [
  {
    title: 'Machine Learning',
    description: 'Bring DevOps features to the machine learning lifecycle.',
  },
  {
    title: 'Backup & Recovery',
    description: 'Data protection as a service that’s secure & reliable',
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
    description: 'Learn more about what the GreenLake platform has to offer.',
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
    description: 'Experience the edge-to-cloud. Try before you buy.',
    external: true,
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

const deviceSummary = {
  total: 347,
  totalLabel: 'Total devices',
  values: [
    { value: 10, color: 'graph-0' },
    { value: 20, color: 'graph-1' },
    { value: 40, color: 'graph-2' },
  ],
  legend: [
    { label: 'Require assignments', color: 'graph-0', value: '10% (20 TiB)' },
    { label: 'Require subscriptions', color: 'graph-1', value: '30% (20 TiB)' },
    {
      label: 'Assigned and subscribed',
      color: 'graph-2',
      value: '60% (20 TiB)',
    },
  ],
};

const userSummary = {
  total: 1345,
  totalLabel: 'Total users',
  values: [
    { value: 60, color: 'graph-0' },
    { value: 30, color: 'graph-1' },
    { value: 10, color: 'graph-2' },
  ],
  legend: [
    {
      label: 'Assigned and subscribed',
      color: 'graph-0',
      value: '60% (20 TiB)',
    },
    { label: 'Inactive', color: 'graph-1', value: '30% (20 TiB)' },
    { label: 'Unverified', color: 'graph-2', value: '10% (20 TiB)' },
  ],
};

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

const statusTiles = [
  { status: 'critical', value: 3, label: 'Critical' },
  { status: 'warning', value: 2, label: 'Warning' },
  { status: 'ok', value: 86, label: 'Ok' },
  { status: 'info', value: 17, label: 'Information' },
];

const recentNotifications = [
  {
    status: 'warning',
    service: 'Block storage',
    message: 'We are experiencing an issue with HPE Data Services engine',
    time: 'now; a min ago',
  },
  {
    status: 'critical',
    service: 'Networking',
    message: 'Critical fan faults and system shutdown on CX 6100 Switch',
    time: '7 minutes ago',
  },
  {
    status: 'critical',
    service: 'Networking',
    message: 'Critical fan faults and system shutdown on CX 6100 Switch',
    time: 'yesterday',
  },
  {
    status: 'warning',
    service: 'Compute',
    message: 'HPE Apollo 2000 Gen 10 Plus - defect',
    time: 'Wed, 3 May 2023',
  },
  {
    status: 'critical',
    service: 'Networking',
    message: 'Critical fan faults and system shutdown on CX 6100 Switch',
    time: 'Mon, 1 May 2023',
  },
];

const monthlyCharges = [
  { date: '2023-01', storage: 30000, compute: 30000, networking: 19000 },
  { date: '2023-02', storage: 95000, compute: 30000, networking: 19000 },
  { date: '2023-03', storage: 30000, compute: 30000, networking: 48000 },
  { date: '2023-04', storage: 30000, compute: 86000, networking: 19000 },
  { date: '2023-05', storage: 52000, compute: 30000, networking: 31000 },
  { date: '2023-06', storage: 30000, compute: 30000, networking: 70000 },
  { date: '2023-07', storage: 30000, compute: 15000, networking: 19000 },
  { date: '2023-08', storage: 83000, compute: 30000, networking: 19000 },
  { date: '2023-09', storage: 30000, compute: 77000, networking: 19000 },
];

const monthLabels = { '2023-01': 'Jan', '2023-09': 'Sept' };

const expiringSubscriptions = [
  {
    name: 'Aruba NetInsight 90 Day Eval Subscription',
    expiration: 'Expired Mar 24th, 2026',
  },
  {
    name: 'Backup and Recovery 90 Day Eval Subscription',
    expiration: 'Expired Mar 30th, 2026',
  },
  {
    name: 'Block Storage 90 Day Eval Subscription',
    expiration: 'Expired Apr 15th, 2026',
  },
];

const GlobalHeader = () => {
  const { dark } = useContext(ThemeContext);
  return (
    <Box
      as="header"
      direction="row"
      align="center"
      justify="between"
      gap="xsmall"
      background="background-front"
      border={{ side: 'bottom', color: 'border-weak' }}
      pad={{ horizontal: 'medium', vertical: 'small' }}
    >
      <Box direction="row" align="center" gap="medium" wrap flex>
        <Button icon={<MenuIcon />} a11yTitle="Menu" size="small" />
        <Box height="24px" width="93px" flex={false}>
          <Image
            src={`/hpe-grnlk-${dark ? 'rev' : 'pos'}-rgb.svg`}
            fit="contain"
            alt="HPE GreenLake"
          />
        </Box>
        <Menu label="Workspace name" items={[{ label: 'Workspace name' }]} />
        <Box flex width={{ min: 'xsmall', max: 'medium' }}>
          <TextInput
            icon={<Search />}
            placeholder="Search"
            a11yTitle="Search"
          />
        </Box>
      </Box>
      <Box direction="row" align="center" gap="xxsmall" flex={false}>
        <Button
          icon={<AIGenFill color="icon-primary" />}
          a11yTitle="AI assistant"
          size="small"
        />
        <Button
          icon={<NotificationIcon />}
          a11yTitle="Notifications"
          size="small"
        />
        <Button icon={<Help />} a11yTitle="Help & Support" size="small" />
        <Button
          icon={<Catalog />}
          a11yTitle="Help for this page"
          size="small"
        />
        <Button icon={<User />} a11yTitle="User" size="small" />
      </Box>
    </Box>
  );
};

const DonutSummary = ({ total, totalLabel, values, legend }) => (
  <Box gap="medium">
    <Stack anchor="center" alignSelf="center">
      <Meter type="circle" values={values} size="small" thickness="medium" />
      <Box align="center" pad={{ bottom: 'xsmall' }}>
        <Text size="xxlarge" weight={500} color="text-strong">
          {total}
        </Text>
        <Text>{totalLabel}</Text>
      </Box>
    </Stack>
    <Box gap="xxsmall">
      {legend.map(item => (
        <Box
          key={item.label}
          direction="row"
          align="start"
          justify="between"
          gap="small"
        >
          <Legend label={item.label} color={item.color} />
          <Text size="small" weight={500} flex={false}>
            {item.value}
          </Text>
        </Box>
      ))}
    </Box>
  </Box>
);

DonutSummary.propTypes = {
  total: PropTypes.number.isRequired,
  totalLabel: PropTypes.string.isRequired,
  values: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  legend: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
};

const StatusTile = ({ status, value, label }) => (
  <Box
    background={tileBackgrounds[status]}
    pad="xsmall"
    gap="xsmall"
    round="small"
    align="start"
  >
    {statusIcons[status]}
    <Text size="small">
      <Text size="small" weight={500}>
        {value}
      </Text>{' '}
      {label}
    </Text>
  </Box>
);

StatusTile.propTypes = {
  status: PropTypes.string.isRequired,
  value: PropTypes.number.isRequired,
  label: PropTypes.string.isRequired,
};

const LinkItem = ({ title, description, external }) => (
  <Button plain href="#">
    <Box direction="row" align="start" gap="xsmall" pad="xsmall">
      <Box flex>
        <Heading level={3} margin="none">
          {title}
        </Heading>
        <Text>{description}</Text>
      </Box>
      <Box flex={false} pad={{ top: 'xxsmall' }}>
        {external ? <NewWindow /> : <LinkNext />}
      </Box>
    </Box>
  </Button>
);

LinkItem.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  external: PropTypes.bool,
};

const Divider = () => <Box border={{ side: 'bottom', color: 'border-weak' }} />;

const Example = () => {
  const size = useContext(ResponsiveContext);
  const sidePanel = ['xlarge', 'large', 'medium'].includes(size);
  const compact = ['xsmall', 'small'].includes(size);

  return (
    <BackgroundContext.Provider value={backgroundContextValue}>
      <Box background="background-back" fill="horizontal">
        <GlobalHeader />
        <Page pad={{ top: 'large', bottom: 'xlarge' }}>
          <PageContent gap="medium" responsive="container">
            <Grid
              columns={sidePanel ? ['flex', 'medium'] : ['auto']}
              gap="large"
            >
              <Box gap="large">
                <PageHeader
                  title="Home"
                  actions={
                    <Button
                      label="Customize"
                      icon={<Configure />}
                      reverse
                      secondary
                    />
                  }
                  pad="none"
                />
                <Grid
                  columns={compact ? ['auto'] : ['flex', 'flex']}
                  gap="small"
                >
                  <DashboardCard
                    title="Find services"
                    subtitle="Discover and launch services."
                    icon={<Apps />}
                    level={2}
                  />
                  <DashboardCard
                    title="Manage workspace"
                    subtitle="Configure users, access, and more."
                    icon={<UserAdd />}
                    level={2}
                  />
                </Grid>
                <Grid
                  columns={
                    size === 'xlarge' ? ['flex', 'flex', 'flex'] : ['auto']
                  }
                  gap="small"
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
                      <Metric
                        label="Month-to-date"
                        value={618.18}
                        options={currencyOptions}
                      />
                      <Metric
                        label="End-of-month (forecasted)"
                        value={780.56}
                        options={currencyOptions}
                      />
                    </Box>
                  </DashboardCard>
                  <DashboardCard title="Device" level={2}>
                    <DonutSummary {...deviceSummary} />
                  </DashboardCard>
                  <DashboardCard title="Sustainability overview" level={2}>
                    <Grid
                      columns={[['min-content', 'auto'], 'flex']}
                      gap="medium"
                    >
                      {sustainabilityMetrics.map(metric => (
                        <Fragment key={metric.property}>
                          <Metric
                            label={metric.label}
                            unit={metric.unit}
                            value={metric.value}
                            size="small"
                          />
                          <DataChart
                            data={sustainability.sustainability.slice(0, 10)}
                            series={['date', metric.property]}
                            chart={[
                              {
                                property: metric.property,
                                type: 'area',
                                thickness: 'xsmall',
                                color: {
                                  color: metric.color,
                                  opacity: 'strong',
                                },
                              },
                              {
                                property: metric.property,
                                type: 'line',
                                thickness: 'xxsmall',
                                color: metric.color,
                                round: true,
                              },
                            ]}
                            axis={{ x: false, y: false }}
                            size={{ height: 'xxsmall' }}
                          />
                        </Fragment>
                      ))}
                    </Grid>
                  </DashboardCard>
                </Grid>
                <ContentPane
                  heading="Recent services"
                  level={2}
                  actions={
                    <Box direction="row" gap="small" align="center">
                      <Button icon={<GridIcon />} a11yTitle="Services view" />
                      <Anchor href="#" label="My services" />
                    </Box>
                  }
                >
                  <List
                    data={recentServices}
                    primaryKey="name"
                    defaultItemProps={{
                      border: { color: 'border-weak', side: 'bottom' },
                      pad: { vertical: 'xsmall', horizontal: 'xsmall' },
                    }}
                    itemProps={{
                      [recentServices.length - 1]: { border: false },
                    }}
                  >
                    {datum =>
                      compact ? (
                        <Box direction="row" align="center" justify="between">
                          <Box>
                            <Text weight={500} color="text-strong">
                              {datum.name}
                            </Text>
                            <Text>{datum.category}</Text>
                            <Text>{datum.date}</Text>
                          </Box>
                          <Button
                            label="Launch"
                            a11yTitle={`Launch ${datum.name}`}
                            secondary
                          />
                        </Box>
                      ) : (
                        <Grid
                          columns={['flex', 'flex', 'flex', 'auto']}
                          align="center"
                          gap="small"
                        >
                          <Text weight={500} color="text-strong">
                            {datum.name}
                          </Text>
                          <Text>{datum.category}</Text>
                          <Text>{datum.date}</Text>
                          <Button
                            label="Launch"
                            a11yTitle={`Launch ${datum.name}`}
                            secondary
                          />
                        </Grid>
                      )
                    }
                  </List>
                </ContentPane>
                <Grid
                  columns={size === 'xlarge' ? ['medium', 'flex'] : ['auto']}
                  gap="small"
                >
                  <DashboardCard
                    title="Users"
                    level={2}
                    footer={
                      <Notification
                        message="19 unverified users to be removed."
                        status="warning"
                        fill="horizontal"
                        margin={{ top: 'medium' }}
                      />
                    }
                  >
                    <DonutSummary {...userSummary} />
                  </DashboardCard>
                  <DashboardCard title="Notifications" level={2}>
                    <Box gap="medium">
                      <Grid
                        columns={
                          compact ? ['flex', 'flex'] : Array(4).fill('flex')
                        }
                        gap="xxsmall"
                      >
                        {statusTiles.map(tile => (
                          <StatusTile key={tile.status} {...tile} />
                        ))}
                      </Grid>
                      <Box>
                        <Heading level={3} margin="none">
                          Recents
                        </Heading>
                        <List
                          data={recentNotifications}
                          defaultItemProps={{
                            border: { side: 'bottom', color: 'border-weak' },
                            pad: 'xsmall',
                          }}
                          itemProps={{
                            [recentNotifications.length - 1]: {
                              border: false,
                            },
                          }}
                        >
                          {datum => (
                            <Box
                              direction="row"
                              align="center"
                              justify="between"
                              gap="xsmall"
                            >
                              <Box
                                direction="row"
                                align="center"
                                gap="xsmall"
                                flex={false}
                              >
                                {statusIcons[datum.status]}
                                <Text weight={500} color="text-strong">
                                  {datum.service}
                                </Text>
                              </Box>
                              <Box flex overflow="hidden">
                                <Text truncate>{datum.message}</Text>
                              </Box>
                              <Text>{datum.time}</Text>
                            </Box>
                          )}
                        </List>
                      </Box>
                    </Box>
                  </DashboardCard>
                </Grid>
                <Grid
                  columns={size === 'xlarge' ? ['flex', 'flex'] : ['auto']}
                  gap="small"
                >
                  <DashboardCard title="Monthly charges" level={2}>
                    <Box gap="small">
                      <DataChart
                        data={monthlyCharges}
                        pad={{ horizontal: 'large' }}
                        size={{ width: 'fill', height: 'small' }}
                        series={[
                          {
                            property: 'date',
                            render: date => <Text>{monthLabels[date]}</Text>,
                          },
                          {
                            property: 'storage',
                            render: value => `$${value / 1000}K`,
                          },
                          'compute',
                          'networking',
                        ]}
                        chart={[
                          {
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
                            type: 'bars',
                          },
                        ]}
                        axis={{
                          x: { property: 'date', granularity: 'coarse' },
                          y: { property: 'storage', granularity: 'coarse' },
                        }}
                        guide={{ y: { granularity: 'fine' } }}
                      />
                      <Box direction="row" alignSelf="center" gap="medium">
                        <Legend label="Storage" color="graph-0" />
                        <Legend label="Compute" color="graph-1" />
                        <Legend label="Networking" color="graph-2" />
                      </Box>
                    </Box>
                  </DashboardCard>
                  <DashboardCard title="Expiring subscriptions" level={2}>
                    <List
                      data={expiringSubscriptions}
                      primaryKey="name"
                      defaultItemProps={{
                        border: { side: 'bottom', color: 'border-weak' },
                        pad: 'xsmall',
                      }}
                      itemProps={{
                        [expiringSubscriptions.length - 1]: { border: false },
                      }}
                    >
                      {datum => (
                        <Box direction="row" align="start" gap="xxsmall">
                          <StatusCritical color="icon-critical" />
                          <Box flex>
                            <Text weight={500} color="text-strong">
                              {datum.name}
                            </Text>
                            <Text>{datum.expiration}</Text>
                          </Box>
                        </Box>
                      )}
                    </List>
                  </DashboardCard>
                </Grid>
              </Box>
              <ContentPane alignSelf="start" pad="large">
                <Box gap="xlarge">
                  <Box gap="xsmall">
                    <Box direction="row" align="center" justify="between">
                      <Heading level={2} margin="none">
                        Quick actions
                      </Heading>
                      <Button label="Edit" icon={<Edit />} reverse />
                    </Box>
                    <Box gap="xsmall" pad={{ horizontal: 'xsmall' }}>
                      {quickActions.map(action => (
                        <Anchor
                          key={action.label}
                          icon={action.icon}
                          label={action.label}
                          href="#"
                        />
                      ))}
                    </Box>
                  </Box>
                  <Divider />
                  <Box gap="xsmall">
                    <Heading level={3} margin="none">
                      Recommended for you
                    </Heading>
                    <Box>
                      {recommended.map(item => (
                        <LinkItem key={item.title} {...item} />
                      ))}
                    </Box>
                  </Box>
                  <Divider />
                  <Box gap="xsmall">
                    <Heading level={3} margin="none">
                      Learn
                    </Heading>
                    <Box>
                      {learn.map(item => (
                        <LinkItem key={item.title} {...item} />
                      ))}
                    </Box>
                  </Box>
                </Box>
              </ContentPane>
            </Grid>
          </PageContent>
        </Page>
      </Box>
    </BackgroundContext.Provider>
  );
};

export default Example;
