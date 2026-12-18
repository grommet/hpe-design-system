// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { useContext } from 'react';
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
  Catalog,
  ChapterAdd,
  Cloud,
  Configure,
  Down,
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
import {
  DashboardCard,
  Legend,
  Metric,
  NotificationMetric,
} from '../components';
import expenses from '../mockData/expenses.json';
import sustainability from '../mockData/sustainability.json';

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
    subtitle: 'Accelerate configuring, monitoring, and managing storage fabrics.',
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

const statusIcons = {
  critical: <StatusCritical color="icon-critical" aria-hidden="true" />,
  warning: <StatusWarning color="icon-warning" aria-hidden="true" />,
};

const formatMonth = value => {
  const month = new Date(value).toLocaleString('en-US', {
    month: 'short',
    timeZone: 'UTC',
  });
  return month === 'Sep' ? 'Sept' : month;
};

const formatCurrency = value => `$${value / 1000}K`;

const Divider = () => <Box border={{ side: 'bottom', color: 'border-weak' }} />;

const AppHeader = () => {
  const size = useContext(ResponsiveContext);
  const compact = ['xsmall', 'small'].includes(size);
  return (
    <Header
      background="background-front"
      border={{ side: 'bottom', color: 'border-weak' }}
      pad={{ horizontal: 'xsmall', vertical: 'small' }}
      gap="medium"
    >
      <Box direction="row" align="center" gap="medium" flex>
        <Button
          icon={<Menu aria-hidden="true" />}
          a11yTitle="Open navigation menu"
        />
        <Box height="32px" width="125px" flex={false}>
          <Image src="/hpe-grnlk-pos-rgb.svg" fit="contain" alt="HPE GreenLake" />
        </Box>
        {!compact && (
          <Button
            label="Workspace name"
            icon={<Down aria-hidden="true" />}
            reverse
            a11yTitle="Change workspace"
          />
        )}
        {!compact ? (
          <Box width="medium">
            <TextInput
              icon={<Search id="eval-global-search" />}
              placeholder="Search"
              aria-labelledby="eval-global-search"
            />
          </Box>
        ) : undefined}
      </Box>
      <Box direction="row" gap="xsmall">
        {compact && (
          <Button
            icon={<Search aria-hidden="true" />}
            a11yTitle="Search"
          />
        )}
        <Button icon={<AIGen aria-hidden="true" />} a11yTitle="AI assistant" />
        <Button
          icon={<NotificationIcon aria-hidden="true" />}
          a11yTitle="Notifications"
        />
        <Button icon={<Help aria-hidden="true" />} a11yTitle="Help" />
        <Button icon={<Catalog aria-hidden="true" />} a11yTitle="Catalog" />
        <Button icon={<User aria-hidden="true" />} a11yTitle="Account" />
      </Box>
    </Header>
  );
};

const DonutSummary = ({ values, total, label, a11yTitle }) => (
  <Stack anchor="center" alignSelf="center">
    <Meter
      type="circle"
      values={values}
      size="small"
      thickness="medium"
      a11yTitle={a11yTitle}
    />
    <Box align="center" pad={{ bottom: 'xsmall' }}>
      <Text size="xxlarge" weight={500} color="text-strong">
        {total}
      </Text>
      <Text size="small">{label}</Text>
    </Box>
  </Stack>
);

DonutSummary.propTypes = {
  values: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  total: PropTypes.number.isRequired,
  label: PropTypes.string.isRequired,
  a11yTitle: PropTypes.string,
};

const LegendRow = ({ color, label, value }) => (
  <Box direction="row" align="center" justify="between" gap="small">
    <Legend color={color} label={label} />
    <Text size="small" weight={500} color="text-strong" textAlign="end">
      {value}
    </Text>
  </Box>
);

LegendRow.propTypes = {
  color: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
};

const SustainabilityRow = ({ label, unit, value, property, color }) => (
  <>
    <Metric label={label} unit={unit} value={value} size="small" />
    <DataChart
      data={sustainability.sustainability.slice(0, 10)}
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
  </>
);

SustainabilityRow.propTypes = {
  label: PropTypes.string.isRequired,
  unit: PropTypes.string.isRequired,
  value: PropTypes.number.isRequired,
  property: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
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
        fill="horizontal"
      />
    }
  >
    <Box gap="medium">
      <Metric label="Month-to-date" value="$618.18" />
      <Metric label="End-of-month (forecasted)" value="$780.56" />
    </Box>
  </DashboardCard>
);

const DeviceCard = () => (
  <DashboardCard title="Device" level={2}>
    <Box gap="medium">
      <DonutSummary
        a11yTitle="Device assignment and subscription status"
        total={347}
        label="Total devices"
        values={[
          { value: 10, color: 'graph-0' },
          { value: 30, color: 'graph-1' },
          { value: 60, color: 'graph-2' },
        ]}
      />
      <Box gap="small">
        <LegendRow
          color="graph-0"
          label="Require assignments"
          value="10% (20 TiB)"
        />
        <LegendRow
          color="graph-1"
          label="Require subscriptions"
          value="30% (20 TiB)"
        />
        <LegendRow
          color="graph-2"
          label="Assigned and subscribed"
          value="60% (20 TiB)"
        />
      </Box>
    </Box>
  </DashboardCard>
);

const SustainabilityCard = () => (
  <DashboardCard title="Sustainability overview" level={2}>
    <Grid columns={[['min-content', 'auto'], 'flex']} gap="medium">
      <SustainabilityRow
        label="Carbon emissions"
        unit="MTCO2e"
        value={132000}
        property="emissions"
        color="graph-0"
      />
      <SustainabilityRow
        label="Energy consumption"
        unit="kWh"
        value={325000}
        property="energy"
        color="graph-1"
      />
      <SustainabilityRow
        label="Energy cost"
        unit="USD"
        value={48750}
        property="cost"
        color="graph-2"
      />
    </Grid>
  </DashboardCard>
);

const RecentServicesCard = ({ compact }) => (
  <Card>
    <CardHeader>
      <Heading level={2} margin="none">
        Recent services
      </Heading>
      <Box direction="row" gap="medium" align="center">
        <Button
          icon={<Table aria-hidden="true" />}
          a11yTitle="Switch to card view"
        />
        <Anchor label="My services" href="#" />
      </Box>
    </CardHeader>
    <CardBody pad={{ horizontal: 'medium', bottom: 'medium' }}>
      <List
        data={recentServices}
        defaultItemProps={{
          border: { color: 'border-weak', side: 'bottom' },
          pad: { vertical: 'small', horizontal: 'none' },
        }}
      >
        {datum => (
          <Grid
            columns={compact ? ['flex', 'auto'] : ['flex', 'flex', 'flex', 'auto']}
            gap={compact ? 'xsmall' : 'medium'}
            align="center"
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
              alignSelf="end"
            />
          </Grid>
        )}
      </List>
    </CardBody>
  </Card>
);

RecentServicesCard.propTypes = {
  compact: PropTypes.bool,
};

const UsersCard = () => (
  <DashboardCard
    title="Users"
    level={2}
    footer={
      <Notification
        status="warning"
        message="19 unverified users to be removed."
        fill="horizontal"
      />
    }
  >
    <Box gap="medium">
      <DonutSummary
        a11yTitle="User verification status"
        total={1345}
        label="Total users"
        values={[
          { value: 60, color: 'graph-0' },
          { value: 30, color: 'graph-1' },
          { value: 10, color: 'graph-2' },
        ]}
      />
      <Box gap="small">
        <LegendRow
          color="graph-0"
          label="Assigned and subscribed"
          value="60% (20 TiB)"
        />
        <LegendRow color="graph-1" label="Inactive" value="30% (20 TiB)" />
        <LegendRow color="graph-2" label="Unverified" value="10% (20 TiB)" />
      </Box>
    </Box>
  </DashboardCard>
);

const NotificationsCard = ({ compact }) => (
  <DashboardCard title="Notifications" level={2}>
    <Box gap="medium">
      <Grid
        columns={compact ? ['flex', 'flex'] : ['flex', 'flex', 'flex', 'flex']}
        gap="xsmall"
      >
        <NotificationMetric status="critical" value={3} />
        <NotificationMetric status="warning" value={2} />
        <NotificationMetric status="ok" value={86} />
        <NotificationMetric status="info" value={17} />
      </Grid>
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
            <Box direction="row" justify="between" align="center" gap="medium">
              <Box direction="row" align="center" gap="small" flex>
                <Box flex={false}>{statusIcons[datum.status]}</Box>
                <Text truncate>
                  <Text weight={500} color="text-strong">
                    {datum.source}
                  </Text>{' '}
                  {datum.message}
                </Text>
              </Box>
              <Text size="small" truncate={false}>
                {datum.time}
              </Text>
            </Box>
          )}
        </List>
      </Box>
    </Box>
  </DashboardCard>
);

NotificationsCard.propTypes = {
  compact: PropTypes.bool,
};

const MonthlyChargesCard = () => (
  <DashboardCard title="Monthly charges" level={2}>
    <Box gap="small">
      <DataChart
        data={expenses.expenses}
        series={[
          { property: 'date', render: formatMonth },
          { property: 'storage', render: formatCurrency },
          'compute',
          'networking',
        ]}
        chart={[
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
          y: { property: 'storage', granularity: 'coarse' },
        }}
        size={{ width: 'fill' }}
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
        border: { color: 'border-weak', side: 'bottom' },
        pad: { vertical: 'small', horizontal: 'none' },
      }}
    >
      {datum => (
        <Box direction="row" align="start" gap="small">
          <Box flex={false}>{statusIcons.critical}</Box>
          <Box>
            <Text weight={500} color="text-strong">
              {datum.name}
            </Text>
            <Text size="small">{datum.expired}</Text>
          </Box>
        </Box>
      )}
    </List>
  </DashboardCard>
);

const SidePanel = () => (
  <Box
    background="background-front"
    round="medium"
    pad="large"
    gap="large"
    alignSelf="start"
  >
    <Box gap="medium">
      <Box direction="row" align="center" justify="between">
        <Heading level={2} margin="none">
          Quick actions
        </Heading>
        <Button
          label="Edit"
          icon={<Edit aria-hidden="true" />}
          reverse
          a11yTitle="Edit quick actions"
        />
      </Box>
      <Box gap="small" align="start">
        {quickActions.map(({ label, icon }) => (
          <Anchor key={label} icon={icon} label={label} href="#" size="small" />
        ))}
      </Box>
    </Box>
    <Divider />
    <Box gap="medium">
      <Heading level={2} margin="none">
        Recommended for you
      </Heading>
      <Box gap="medium">
        {recommended.map(item => (
          <DashboardCard key={item.title} level={3} inline {...item} />
        ))}
      </Box>
    </Box>
    <Divider />
    <Box gap="medium">
      <Heading level={2} margin="none">
        Learn
      </Heading>
      <Box gap="medium">
        {learn.map(item => (
          <DashboardCard key={item.title} level={3} inline {...item} />
        ))}
      </Box>
    </Box>
  </Box>
);

const HomeContent = () => {
  const size = useContext(ResponsiveContext);
  const compact = ['xsmall', 'small'].includes(size);
  const wide = ['large', 'xlarge'].includes(size);

  const areas = wide
    ? [
        { name: 'header', start: [0, 0], end: [0, 0] },
        { name: 'main', start: [0, 1], end: [0, 1] },
        { name: 'side', start: [1, 1], end: [1, 1] },
      ]
    : [
        { name: 'header', start: [0, 0], end: [0, 0] },
        { name: 'main', start: [0, 1], end: [0, 1] },
        { name: 'side', start: [0, 2], end: [0, 2] },
      ];

  return (
    <Grid
      columns={wide ? ['flex', 'medium'] : ['flex']}
      rows={wide ? ['auto', 'auto'] : ['auto', 'auto', 'auto']}
      areas={areas}
      gap={{ column: 'xxlarge', row: 'medium' }}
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
      <Box gridArea="main" gap="small">
        <Grid columns={compact ? ['flex'] : ['flex', 'flex']} gap="small">
          <DashboardCard
            title="Find services"
            subtitle="Discover and launch services."
            icon={<Apps aria-hidden="true" />}
            level={2}
          />
          <DashboardCard
            title="Manage workspace"
            subtitle="Configure users, access, and more."
            icon={<User aria-hidden="true" />}
            level={2}
          />
        </Grid>
        <Grid
          columns={wide ? ['flex', 'flex', 'flex'] : ['flex']}
          gap="small"
        >
          <BillingCard />
          <DeviceCard />
          <SustainabilityCard />
        </Grid>
        <RecentServicesCard compact={compact} />
        <Grid columns={compact ? ['flex'] : ['2fr', '3fr']} gap="small">
          <UsersCard />
          <NotificationsCard compact={compact} />
        </Grid>
        <Grid columns={compact ? ['flex'] : ['flex', 'flex']} gap="small">
          <MonthlyChargesCard />
          <ExpiringSubscriptionsCard />
        </Grid>
      </Box>
      <Box gridArea="side">
        <SidePanel />
      </Box>
    </Grid>
  );
};

const Example = () => (
  <Box background="background-back" height={{ min: '100vh' }}>
    <AppHeader />
    <Main>
      <Page background="background-back" pad={{ top: 'large', bottom: 'xlarge' }}>
        <PageContent responsive="container">
          <HomeContent />
        </PageContent>
      </Page>
    </Main>
  </Box>
);

export default Example;
