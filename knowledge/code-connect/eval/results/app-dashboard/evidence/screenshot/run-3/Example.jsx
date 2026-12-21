// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { Fragment, useContext } from 'react';
import PropTypes from 'prop-types';
import { ThemeContext } from 'styled-components';
import {
  Anchor,
  Box,
  Button,
  Card,
  DataChart,
  Grid,
  Header,
  Heading,
  Image,
  List,
  Main,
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
  Apps,
  Book,
  CaretDown,
  ChapterAdd,
  Cloud,
  Configure,
  Edit,
  Help,
  Map,
  Menu,
  Notification as NotificationIcon,
  Search,
  Stakeholder,
  StatusCritical,
  StatusWarning,
  Table,
  User,
  UserAdd,
} from '@hpe-design/icons-grommet';
import { DashboardCard } from '../components/DashboardCard';
import { Legend } from '../components/Legend';
import { Metric } from '../components/Metric';
import { NotificationMetric } from '../components/NotificationMetric';

const currencyOptions = {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
};

const deviceLegend = [
  { label: 'Require assignments', color: 'graph-0', value: '10% (20 TiB)' },
  { label: 'Require subscriptions', color: 'graph-1', value: '30% (20 TiB)' },
  { label: 'Assigned and subscribed', color: 'graph-2', value: '60% (20 TiB)' },
];

const userLegend = [
  { label: 'Assigned and subscribed', color: 'graph-0', value: '60% (20 TiB)' },
  { label: 'Inactive', color: 'graph-1', value: '30% (20 TiB)' },
  { label: 'Unverified', color: 'graph-2', value: '10% (20 TiB)' },
];

const sustainabilityTrend = [
  { date: '2024-01', emissions: 40, energy: 30, cost: 20 },
  { date: '2024-02', emissions: 42, energy: 35, cost: 22 },
  { date: '2024-03', emissions: 38, energy: 33, cost: 25 },
  { date: '2024-04', emissions: 45, energy: 38, cost: 24 },
  { date: '2024-05', emissions: 50, energy: 40, cost: 28 },
  { date: '2024-06', emissions: 48, energy: 45, cost: 30 },
  { date: '2024-07', emissions: 55, energy: 50, cost: 35 },
  { date: '2024-08', emissions: 60, energy: 55, cost: 33 },
  { date: '2024-09', emissions: 72, energy: 60, cost: 45 },
  { date: '2024-10', emissions: 90, energy: 80, cost: 60 },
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
    service: 'Block storage',
    message: 'We are experiencing an issu...',
    time: 'now: a min ago',
  },
  {
    status: 'critical',
    service: 'Networking',
    message: 'Critical fan faults and system s...',
    time: '7 minutes ago',
  },
  {
    status: 'critical',
    service: 'Networking',
    message: 'Critical fan faults and system shutd...',
    time: 'yesterday',
  },
  {
    status: 'warning',
    service: 'Compute',
    message: 'HPE Apollo 2000 Gen 10 Plus -...',
    time: 'Wed, 3 May 2023',
  },
  {
    status: 'critical',
    service: 'Networking',
    message: 'Critical fan faults and syste...',
    time: 'Mon, 1 May 2023',
  },
];

const statusIcons = {
  critical: (
    <StatusCritical size="small" color="icon-critical" a11yTitle="Critical" />
  ),
  warning: (
    <StatusWarning size="small" color="icon-warning" a11yTitle="Warning" />
  ),
};

const notificationCounts = [
  { status: 'critical', value: 3 },
  { status: 'warning', value: 2 },
  { status: 'ok', value: 86 },
  { status: 'info', value: 17 },
];

const monthlyCharges = [
  { date: 'Jan', storage: 25, compute: 15, networking: 20, limit: 150 },
  { date: 'Feb', storage: 60, compute: 30, networking: 60, limit: 150 },
  { date: 'Mar', storage: 35, compute: 25, networking: 40, limit: 150 },
  { date: 'Apr', storage: 55, compute: 20, networking: 55, limit: 150 },
  { date: 'May', storage: 40, compute: 30, networking: 35, limit: 150 },
  { date: 'Jun', storage: 50, compute: 20, networking: 70, limit: 150 },
  { date: 'Jul', storage: 15, compute: 10, networking: 15, limit: 150 },
  { date: 'Aug', storage: 55, compute: 35, networking: 45, limit: 150 },
  { date: 'Sept', storage: 30, compute: 35, networking: 60, limit: 150 },
];

const expiringSubscriptions = [
  {
    name: 'Aruba NetInsight 90 Day Eval Subscription',
    expired: 'Mar 24th, 2026',
  },
  {
    name: 'Backup and Recovery 90 Day Eval Subscription',
    expired: 'Mar 30th, 2026',
  },
  {
    name: 'Block Storage 90 Day Eval Subscription',
    expired: 'Apr 15th, 2026',
  },
];

const quickActions = [
  { label: 'Add devices', icon: <ChapterAdd aria-hidden="true" /> },
  { label: 'Add service subscription', icon: <Cloud aria-hidden="true" /> },
  { label: 'Add users', icon: <UserAdd aria-hidden="true" /> },
  { label: 'Assign roles', icon: <Stakeholder aria-hidden="true" /> },
  { label: 'Create location', icon: <Map aria-hidden="true" /> },
];

const recommended = [
  {
    title: 'Machine Learning',
    subtitle: 'Bring DevOps features to the machine learning lifecycle.',
  },
  {
    title: 'Backup & Recovery',
    subtitle: 'Data protection as a service that’s secure & reliable',
    external: true,
  },
  {
    title: 'Data Fabric',
    subtitle:
      'Accelerate configuring, monitoring, and managing storage fabrics.',
  },
];

const learn = [
  {
    title: 'Explore GreenLake',
    subtitle: 'Learn more about what the GreenLake platform has to offer.',
  },
  {
    title: 'HPE GreenLake Developer Portal',
    subtitle: 'Integrate apps and services.',
    external: true,
  },
  {
    title: 'What’s New on HPE GreenLake',
    subtitle: 'See the latest release information and announcements.',
  },
  {
    title: 'Test Drive HPE GreenLake',
    subtitle: 'Experience the edge-to-cloud. Try before you buy.',
    external: true,
  },
];

const isWide = size => ['medium', 'large', 'xlarge'].includes(size);

const AppHeader = () => {
  const { dark } = useContext(ThemeContext);
  const size = useContext(ResponsiveContext);
  const compact = ['xsmall', 'small'].includes(size);

  return (
    <Header
      as="header"
      background="background-front"
      border={{ side: 'bottom', color: 'border-weak' }}
      pad={{ horizontal: 'xsmall', vertical: 'small' }}
      gap="medium"
    >
      <Box direction="row" align="center" gap="medium" flex>
        <Button icon={<Menu aria-hidden="true" />} a11yTitle="Open menu" />
        <Box height="32px" width="125px" flex={false} align="start">
          <Image
            src={`/hpe-grnlk-${dark ? 'rev' : 'pos'}-rgb.svg`}
            fit="contain"
            alt="HPE GreenLake"
          />
        </Box>
        {!compact && (
          <>
            <Button
              label="Workspace name"
              icon={<CaretDown aria-hidden="true" />}
              reverse
            />
            <Box width="medium">
              <TextInput
                icon={<Search aria-hidden="true" />}
                placeholder="Search"
                a11yTitle="Search"
              />
            </Box>
          </>
        )}
      </Box>
      <Box direction="row" gap="xsmall" flex={false}>
        {compact && (
          <Button icon={<Search aria-hidden="true" />} a11yTitle="Search" />
        )}
        <Button
          icon={<AIGen color="icon-primary" aria-hidden="true" />}
          a11yTitle="Assistant"
        />
        <Button
          icon={<NotificationIcon aria-hidden="true" />}
          a11yTitle="Notifications"
        />
        <Button icon={<Help aria-hidden="true" />} a11yTitle="Help" />
        <Button icon={<Book aria-hidden="true" />} a11yTitle="Documentation" />
        <Button icon={<User aria-hidden="true" />} a11yTitle="Account" />
      </Box>
    </Header>
  );
};

const DonutSummary = ({ a11yTitle, legend, total, totalLabel, values }) => (
  <Box gap="medium">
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
        <Text size="small">{totalLabel}</Text>
      </Box>
    </Stack>
    <Box gap="small">
      {legend.map(({ label, color, value }) => (
        <Box
          key={label}
          direction="row"
          align="start"
          justify="between"
          gap="small"
        >
          <Legend label={label} color={color} />
          <Text size="small" textAlign="end">
            {value}
          </Text>
        </Box>
      ))}
    </Box>
  </Box>
);

DonutSummary.propTypes = {
  a11yTitle: PropTypes.string,
  legend: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string,
      color: PropTypes.string,
      value: PropTypes.string,
    }),
  ).isRequired,
  total: PropTypes.number.isRequired,
  totalLabel: PropTypes.string.isRequired,
  values: PropTypes.arrayOf(
    PropTypes.shape({ value: PropTypes.number, color: PropTypes.string }),
  ).isRequired,
};

const GetStarted = () => {
  const size = useContext(ResponsiveContext);
  return (
    <Grid columns={isWide(size) ? ['flex', 'flex'] : ['auto']} gap="small">
      <DashboardCard
        title="Find services"
        subtitle="Discover and launch services."
        icon={<Apps color="icon-primary" aria-hidden="true" />}
        level={2}
      />
      <DashboardCard
        title="Manage workspace"
        subtitle="Configure users, access, and more."
        icon={<User color="icon-primary" aria-hidden="true" />}
        level={2}
      />
    </Grid>
  );
};

const BillingCard = () => (
  <DashboardCard
    title="Billing"
    subtitle="August 1-10, 2023"
    level={2}
    footer={
      <Notification
        status="warning"
        message="Your costs have increased by 14% this month. Avoid surprises with a"
        actions={[{ label: 'budget alert.', href: '#' }]}
      />
    }
  >
    <Box gap="medium">
      <Metric label="Month-to-date" value={618.18} options={currencyOptions} />
      <Metric
        label="End-of-month (forecasted)"
        value={780.56}
        options={currencyOptions}
      />
    </Box>
  </DashboardCard>
);

const DeviceCard = () => (
  <DashboardCard title="Device" level={2}>
    <DonutSummary
      a11yTitle="Device status breakdown"
      total={347}
      totalLabel="Total devices"
      legend={deviceLegend}
      values={[
        { value: 10, color: 'graph-0' },
        { value: 30, color: 'graph-1' },
        { value: 60, color: 'graph-2' },
      ]}
    />
  </DashboardCard>
);

const SustainabilityCard = () => (
  <DashboardCard title="Sustainability overview" level={2}>
    <Grid columns={[['min-content', 'auto'], 'flex']} gap="medium">
      {sustainabilityMetrics.map(({ label, unit, value, property, color }) => (
        <Fragment key={label}>
          <Metric label={label} unit={unit} value={value} size="small" />
          <DataChart
            data={sustainabilityTrend}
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
            axis={{ x: false, y: false }}
            size={{ height: 'xxsmall' }}
          />
        </Fragment>
      ))}
    </Grid>
  </DashboardCard>
);

const Insights = () => {
  const size = useContext(ResponsiveContext);
  return (
    <Grid
      columns={isWide(size) ? ['flex', 'flex', 'flex'] : ['auto']}
      gap="small"
    >
      <BillingCard />
      <DeviceCard />
      <SustainabilityCard />
    </Grid>
  );
};

const RecentServices = () => {
  const size = useContext(ResponsiveContext);
  const narrow = ['xsmall', 'small'].includes(size);

  return (
    <Card as="section" pad="medium" gap="medium" align="stretch">
      <Header>
        <Heading level={2} margin="none">
          Recent services
        </Heading>
        <Box direction="row" gap="small" align="center">
          <Button
            icon={<Table aria-hidden="true" />}
            a11yTitle="Switch to table view"
          />
          <Anchor href="#" label="My services" />
        </Box>
      </Header>
      <List
        data={recentServices}
        defaultItemProps={{
          border: { side: 'top', color: 'border-weak' },
          pad: { vertical: 'small', horizontal: 'none' },
        }}
      >
        {datum => (
          <Grid
            columns={
              narrow ? ['flex', 'auto'] : ['flex', 'flex', 'flex', 'auto']
            }
            align="center"
            gap="small"
          >
            {narrow ? (
              <Box gap="xsmall">
                <Text weight={500} color="text-strong">
                  {datum.name}
                </Text>
                <Text size="small">{datum.category}</Text>
                <Text size="small">{datum.date}</Text>
              </Box>
            ) : (
              <>
                <Text weight={500} color="text-strong">
                  {datum.name}
                </Text>
                <Text>{datum.category}</Text>
                <Text>{datum.date}</Text>
              </>
            )}
            <Button
              label="Launch"
              a11yTitle={`Launch ${datum.name}`}
              secondary
            />
          </Grid>
        )}
      </List>
    </Card>
  );
};

const UsersCard = () => (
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
    <DonutSummary
      a11yTitle="User status breakdown"
      total={1345}
      totalLabel="Total users"
      legend={userLegend}
      values={[
        { value: 60, color: 'graph-0' },
        { value: 30, color: 'graph-1' },
        { value: 10, color: 'graph-2' },
      ]}
    />
  </DashboardCard>
);

const NotificationsCard = () => (
  <DashboardCard title="Notifications" level={2}>
    <Box gap="medium">
      <Box direction="row" gap="xsmall" wrap>
        {notificationCounts.map(({ status, value }) => (
          <Box key={status} flex basis="xsmall">
            <NotificationMetric status={status} value={value} />
          </Box>
        ))}
      </Box>
      <Box gap="small">
        <Heading level={3} margin="none">
          Recents
        </Heading>
        <List
          data={recentNotifications}
          defaultItemProps={{
            border: { side: 'top', color: 'border-weak' },
            pad: 'small',
          }}
        >
          {datum => (
            <Box direction="row" justify="between" gap="medium">
              <Box direction="row" gap="small" flex>
                {statusIcons[datum.status]}
                <Box flex={false}>
                  <Text weight={500} color="text-strong">
                    {datum.service}
                  </Text>
                </Box>
                <Text truncate>{datum.message}</Text>
              </Box>
              <Box flex={false}>
                <Text>{datum.time}</Text>
              </Box>
            </Box>
          )}
        </List>
      </Box>
    </Box>
  </DashboardCard>
);

const AccountRow = () => {
  const size = useContext(ResponsiveContext);
  return (
    <Grid columns={isWide(size) ? ['medium', 'flex'] : ['auto']} gap="small">
      <UsersCard />
      <NotificationsCard />
    </Grid>
  );
};

const MonthlyChargesCard = () => (
  <DashboardCard title="Monthly charges" level={2}>
    <Box gap="small">
      <DataChart
        data={monthlyCharges}
        series={[
          'date',
          'storage',
          'compute',
          'networking',
          { property: 'limit', render: value => `$${value}K` },
        ]}
        chart={[
          {
            property: 'limit',
            type: 'bar',
            thickness: 'small',
            color: 'background-contrast',
          },
          {
            property: [
              { property: 'storage', thickness: 'small', color: 'graph-0' },
              { property: 'compute', thickness: 'small', color: 'graph-1' },
              { property: 'networking', thickness: 'small', color: 'graph-2' },
            ],
            type: 'bars',
          },
        ]}
        axis={{
          x: { property: 'date', granularity: 'coarse' },
          y: { property: 'limit', granularity: 'coarse' },
        }}
        pad={{ horizontal: 'large' }}
      />
      <Box direction="row" alignSelf="center" gap="medium" wrap>
        <Legend label="Storage" color="graph-0" />
        <Legend label="Compute" color="graph-1" />
        <Legend label="Networking" color="graph-2" />
      </Box>
    </Box>
  </DashboardCard>
);

const ExpiringSubscriptionsCard = () => (
  <DashboardCard title="Expiring subscriptions" level={2}>
    <List
      data={expiringSubscriptions}
      defaultItemProps={{
        border: { side: 'bottom', color: 'border-weak' },
        pad: { vertical: 'small', horizontal: 'none' },
      }}
    >
      {datum => (
        <Box direction="row" gap="small" align="start">
          <StatusCritical
            size="small"
            color="icon-critical"
            a11yTitle="Critical"
          />
          <Box>
            <Text weight={500} color="text-strong">
              {datum.name}
            </Text>
            <Text size="small">Expired {datum.expired}</Text>
          </Box>
        </Box>
      )}
    </List>
  </DashboardCard>
);

const ChargesRow = () => {
  const size = useContext(ResponsiveContext);
  return (
    <Grid columns={isWide(size) ? ['flex', 'flex'] : ['auto']} gap="small">
      <MonthlyChargesCard />
      <ExpiringSubscriptionsCard />
    </Grid>
  );
};

const Divider = () => <Box border={{ side: 'bottom', color: 'border-weak' }} />;

const LinkList = ({ heading, items }) => (
  <Box gap="medium">
    <Heading level={2} margin="none">
      {heading}
    </Heading>
    <Box gap="medium">
      {items.map(({ title, subtitle, external }) => (
        <DashboardCard
          key={title}
          title={title}
          subtitle={subtitle}
          external={external}
          level={3}
          inline
        />
      ))}
    </Box>
  </Box>
);

LinkList.propTypes = {
  heading: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string,
      subtitle: PropTypes.string,
      external: PropTypes.bool,
    }),
  ).isRequired,
};

const SidePanel = () => (
  <Card as="aside" pad="large" gap="large" align="stretch" alignSelf="start">
    <Box gap="medium">
      <Box direction="row" align="center" justify="between">
        <Heading level={2} margin="none">
          Quick actions
        </Heading>
        <Button label="Edit" icon={<Edit aria-hidden="true" />} reverse />
      </Box>
      <Box gap="small" align="start">
        {quickActions.map(({ label, icon }) => (
          <Anchor key={label} icon={icon} label={label} href="#" />
        ))}
      </Box>
    </Box>
    <Divider />
    <LinkList heading="Recommended for you" items={recommended} />
    <Divider />
    <LinkList heading="Learn" items={learn} />
  </Card>
);

const Home = () => {
  const size = useContext(ResponsiveContext);

  return (
    <Grid
      columns={isWide(size) ? ['flex', 'medium'] : ['auto']}
      gap={isWide(size) ? 'xxlarge' : 'large'}
    >
      <Box gap="medium" responsive="container">
        <PageHeader
          title="Home"
          actions={
            <Button
              label="Customize"
              icon={<Configure aria-hidden="true" />}
              reverse
              secondary
            />
          }
          pad="none"
        />
        <Box gap="large">
          <GetStarted />
          <Insights />
          <RecentServices />
          <AccountRow />
          <ChargesRow />
        </Box>
      </Box>
      <SidePanel />
    </Grid>
  );
};

const Example = () => (
  <Box background="background-back" fill>
    <AppHeader />
    <Main background="background-back">
      <Page pad={{ top: 'large', bottom: 'xlarge' }}>
        <PageContent responsive="container">
          <Home />
        </PageContent>
      </Page>
    </Main>
  </Box>
);

export default Example;
