// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { useContext } from 'react';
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
  Info,
  LinkNext,
  Map as MapIcon,
  Menu as MenuIcon,
  NewWindow,
  Notification as NotificationIcon,
  Search,
  StatusCritical,
  StatusGood,
  StatusWarning,
  User,
  UserAdd,
} from '@hpe-design/icons-grommet';
import { DashboardCard, Metric } from '../components';
import ContentPane from '../components/ContentPane';
import { BackgroundContext } from '../contexts';
import sustainability from '../mockData/sustainability.json';

const SIDE_PANEL_WIDTH = '420px';
const backgroundContextValue = { backgroundBack: true };

const currencyOptions = {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
};

const workspaceMenuItems = [
  [{ label: 'Action 1' }, { label: 'Action 2' }],
  [{ label: 'Secondary 1' }, { label: 'Secondary 2' }],
];

const quickActions = [
  { label: 'Add devices', icon: <ChapterAdd aria-hidden="true" /> },
  { label: 'Add service subscription', icon: <Cloud aria-hidden="true" /> },
  { label: 'Add users', icon: <UserAdd aria-hidden="true" /> },
  { label: 'Assign roles', icon: <UserAdd aria-hidden="true" /> },
  { label: 'Create location', icon: <MapIcon aria-hidden="true" /> },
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

const statuses = {
  critical: { Icon: StatusCritical, color: 'icon-critical' },
  warning: { Icon: StatusWarning, color: 'icon-warning' },
  ok: { Icon: StatusGood, color: 'icon-ok' },
  info: { Icon: Info, color: 'icon-info' },
};

const notificationTiles = [
  { status: 'critical', value: 3, label: 'Critical' },
  { status: 'warning', value: 2, label: 'Warning' },
  { status: 'ok', value: 86, label: 'Ok' },
  { status: 'info', value: 17, label: 'Information' },
];

const recentNotifications = [
  {
    status: 'warning',
    statusLabel: 'Warning',
    service: 'Block storage',
    message: 'We are experiencing an issue with HPE Data Services engine',
    time: 'now; a min ago',
  },
  {
    status: 'critical',
    statusLabel: 'Critical',
    service: 'Networking',
    message: 'Critical fan faults and system shutdown on CX 6100 Switch',
    time: '7 minutes ago',
  },
  {
    status: 'critical',
    statusLabel: 'Critical',
    service: 'Networking',
    message: 'Critical fan faults and system shutdown on CX 6100 Switch',
    time: 'yesterday',
  },
  {
    status: 'warning',
    statusLabel: 'Warning',
    service: 'Compute',
    message: 'HPE Apollo 2000 Gen 10 Plus - defect',
    time: 'Wed, 3 May 2023',
  },
  {
    status: 'critical',
    statusLabel: 'Critical',
    service: 'Networking',
    message: 'Critical fan faults and system shutdown on CX 6100 Switch',
    time: 'Mon, 1 May 2023',
  },
];

const expiringSubscriptions = [
  { name: 'Aruba NetInsight 90 Day Eval Subscription', date: 'Mar 24th, 2026' },
  {
    name: 'Backup and Recovery 90 Day Eval Subscription',
    date: 'Mar 30th, 2026',
  },
  { name: 'Block Storage 90 Day Eval Subscription', date: 'Apr 15th, 2026' },
];

// Values are in thousands of dollars, stacked from the bottom of each bar.
const monthlyCharges = [
  { id: 1, label: 'Jan', storage: 25, compute: 23, networking: 18 },
  { id: 2, storage: 91, compute: 23, networking: 18 },
  { id: 3, storage: 25, compute: 23, networking: 46 },
  { id: 4, storage: 25, compute: 80, networking: 18 },
  { id: 5, storage: 48, compute: 23, networking: 30 },
  { id: 6, storage: 25, compute: 23, networking: 69 },
  { id: 7, storage: 25, compute: 9, networking: 17 },
  { id: 8, storage: 79, compute: 23, networking: 18 },
  { id: 9, label: 'Sept', storage: 25, compute: 71, networking: 18 },
];
const monthlyChartGridLines = [0, 1, 2, 3, 4];
const monthlyChartColumns = monthlyCharges.map(() => 'flex');
const MONTHLY_CHART_MAX = 150;

const sustainabilityData = sustainability.sustainability.slice(0, 10);

const AppHeader = () => {
  const size = useContext(ResponsiveContext);
  const { dark } = useContext(ThemeContext);
  const compact = ['xsmall', 'small'].includes(size);

  return (
    <Box
      as="header"
      direction="row"
      align="center"
      justify="between"
      gap="xsmall"
      background="background-front"
      border={{ side: 'bottom', color: 'border-weak' }}
      pad={{ horizontal: compact ? 'medium' : 'xlarge', vertical: 'small' }}
    >
      <Box direction="row" align="center" gap="medium" flex>
        <Button
          a11yTitle="Open navigation menu"
          icon={<MenuIcon aria-hidden="true" />}
          size="small"
        />
        <Box height="24px" width="93px" flex={false}>
          <Image
            src={dark ? '/hpe-grnlk-rev-rgb.svg' : '/hpe-grnlk-pos-rgb.svg'}
            alt="HPE GreenLake"
            fit="contain"
          />
        </Box>
        {!compact && (
          <>
            <Menu
              label="Workspace name"
              size="small"
              dropProps={{ align: { top: 'bottom', right: 'right' } }}
              items={workspaceMenuItems}
            />
            <Box width="medium" flex={{ shrink: 1 }}>
              <TextInput
                a11yTitle="Search"
                icon={<Search aria-hidden="true" />}
                placeholder="Search"
              />
            </Box>
          </>
        )}
      </Box>
      <Box direction="row" align="center" gap="3xsmall" flex={false}>
        <Button
          a11yTitle="AI assistant"
          icon={<AIGenFill color="icon-primary" aria-hidden="true" />}
          size="small"
        />
        <Button
          a11yTitle="Notifications"
          icon={<NotificationIcon aria-hidden="true" />}
          size="small"
        />
        <Button
          a11yTitle="Help and support"
          icon={<Help aria-hidden="true" />}
          size="small"
        />
        <Button
          a11yTitle="Help for this page"
          icon={<Catalog aria-hidden="true" />}
          size="small"
        />
        <Button
          a11yTitle="User"
          icon={<User aria-hidden="true" />}
          size="small"
        />
      </Box>
    </Box>
  );
};

const Divider = () => <Box border={{ side: 'bottom', color: 'border-weak' }} />;

const LegendItem = ({ color, label }) => (
  <Box direction="row" align="center" gap="3xsmall">
    <Box flex={false} pad="xxsmall" round="xsmall" background={color} />
    <Text size="small">{label}</Text>
  </Box>
);

LegendItem.propTypes = {
  color: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
};

const LegendRows = ({ items }) => (
  <Box gap="xxsmall">
    {items.map(({ label, color, value }) => (
      <Box key={label} direction="row" justify="between" gap="small">
        <LegendItem label={label} color={color} />
        <Text size="small" weight={500} textAlign="end">
          {value}
        </Text>
      </Box>
    ))}
  </Box>
);

LegendRows.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string,
      color: PropTypes.string,
      value: PropTypes.string,
    }),
  ).isRequired,
};

const DonutSummary = ({ a11yTitle, total, totalLabel, values }) => (
  <Stack anchor="center" alignSelf="center">
    <Meter
      a11yTitle={a11yTitle}
      type="circle"
      values={values}
      size="xsmall"
      thickness="medium"
    />
    <Box align="center" pad={{ bottom: '4xsmall' }}>
      <Text size="xxlarge" weight={500} color="text-strong">
        {total}
      </Text>
      <Text>{totalLabel}</Text>
    </Box>
  </Stack>
);

DonutSummary.propTypes = {
  a11yTitle: PropTypes.string.isRequired,
  total: PropTypes.number.isRequired,
  totalLabel: PropTypes.string.isRequired,
  values: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
};

const SideLink = ({ title, description, external }) => (
  <Button plain href="#">
    <Box direction="row" align="start" gap="3xsmall" pad="xsmall">
      <Box flex>
        <Text size="large" weight={500} color="text-strong">
          {title}
        </Text>
        <Text>{description}</Text>
      </Box>
      <Box flex={false} pad={{ top: '3xsmall' }}>
        {external ? (
          <NewWindow aria-hidden="true" />
        ) : (
          <LinkNext aria-hidden="true" />
        )}
      </Box>
    </Box>
  </Button>
);

SideLink.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  external: PropTypes.bool,
};

const SideSection = ({ heading, items }) => (
  <Box gap="xsmall">
    <Heading level={3} margin="none">
      {heading}
    </Heading>
    <Box>
      {items.map(item => (
        <SideLink key={item.title} {...item} />
      ))}
    </Box>
  </Box>
);

SideSection.propTypes = {
  heading: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
};

const QuickActions = () => (
  <Box gap="xsmall">
    <Box direction="row" align="center" justify="between">
      <Heading level={2} margin="none">
        Quick actions
      </Heading>
      <Button label="Edit" icon={<Edit aria-hidden="true" />} reverse />
    </Box>
    <Box>
      {quickActions.map(({ label, icon }) => (
        <Box
          key={label}
          align="start"
          pad={{ horizontal: 'xsmall', vertical: '3xsmall' }}
        >
          <Anchor icon={icon} label={label} href="#" />
        </Box>
      ))}
    </Box>
  </Box>
);

const SustainabilityTrend = ({ label, unit, value, property, color }) => (
  <>
    <Metric label={label} unit={unit} value={value} size="small" />
    <DataChart
      a11yTitle={`${label} trend`}
      data={sustainabilityData}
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
      size={{ height: '4xsmall' }}
    />
  </>
);

SustainabilityTrend.propTypes = {
  label: PropTypes.string.isRequired,
  unit: PropTypes.string.isRequired,
  value: PropTypes.number.isRequired,
  property: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
};

const StatusIcon = ({ status, a11yTitle }) => {
  const { Icon, color } = statuses[status];
  return (
    <Icon
      color={color}
      a11yTitle={a11yTitle}
      aria-hidden={a11yTitle ? undefined : 'true'}
    />
  );
};

StatusIcon.propTypes = {
  status: PropTypes.oneOf(['critical', 'warning', 'ok', 'info']).isRequired,
  a11yTitle: PropTypes.string,
};

const StatusTile = ({ status, value, label }) => (
  <Box
    background={`background-${status}`}
    round="small"
    pad="xsmall"
    gap="3xsmall"
  >
    <StatusIcon status={status} />
    <Text size="small">
      <Text size="small" weight={500} color="text-strong">
        {value}
      </Text>{' '}
      {label}
    </Text>
  </Box>
);

StatusTile.propTypes = {
  status: PropTypes.oneOf(['critical', 'warning', 'ok', 'info']).isRequired,
  value: PropTypes.number.isRequired,
  label: PropTypes.string.isRequired,
};

const listDividers = count => ({
  [count - 1]: { border: false },
});

const BillingCard = () => (
  <DashboardCard
    title="Billing"
    subtitle="August 1-10, 2023"
    level={2}
    footer={
      <Notification
        status="warning"
        message={
          <Text>
            Your costs have increased by 14% this month. Avoid surprises with a{' '}
            <Anchor href="#" label="budget alert" />.
          </Text>
        }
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
    <Box gap="large">
      <DonutSummary
        a11yTitle="Devices by assignment and subscription status"
        total={347}
        totalLabel="Total devices"
        values={[
          { value: 10, color: 'graph-0' },
          { value: 30, color: 'graph-1' },
          { value: 60, color: 'graph-2' },
        ]}
      />
      <LegendRows items={deviceLegend} />
    </Box>
  </DashboardCard>
);

const SustainabilityCard = () => (
  <DashboardCard title="Sustainability overview" level={2}>
    <Grid columns={[['min-content', 'auto'], 'flex']} gap="xsmall" align="end">
      <SustainabilityTrend
        label="Carbon emissions"
        unit="MTC02e"
        value={132000}
        property="emissions"
        color="graph-0"
      />
      <SustainabilityTrend
        label="Energy consumption"
        unit="kWh"
        value={325000}
        property="energy"
        color="graph-1"
      />
      <SustainabilityTrend
        label="Energy cost"
        unit="USD"
        value={48750}
        property="cost"
        color="graph-2"
      />
    </Grid>
  </DashboardCard>
);

const RecentServices = () => {
  const size = useContext(ResponsiveContext);
  const compact = ['xsmall', 'small'].includes(size);

  return (
    <ContentPane
      heading="Recent services"
      level={2}
      actions={
        <Box direction="row" align="center" gap="small">
          <Button
            a11yTitle="Show services as cards"
            icon={<GridIcon aria-hidden="true" />}
          />
          <Anchor href="#" label="My services" />
        </Box>
      }
    >
      <List
        data={recentServices}
        defaultItemProps={{
          border: { side: 'bottom', color: 'border-weak' },
          pad: { vertical: 'xsmall', horizontal: 'xsmall' },
        }}
        itemProps={listDividers(recentServices.length)}
      >
        {({ name, category, date }) => (
          <Grid
            columns={
              compact ? ['flex', 'auto'] : ['flex', 'flex', 'flex', 'auto']
            }
            align="center"
            gap="small"
          >
            <Text weight={500} color="text-strong">
              {name}
            </Text>
            {!compact && <Text>{category}</Text>}
            {!compact && <Text>{date}</Text>}
            <Button label="Launch" a11yTitle={`Launch ${name}`} secondary />
          </Grid>
        )}
      </List>
    </ContentPane>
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
    <Box gap="large">
      <DonutSummary
        a11yTitle="Users by status"
        total={1345}
        totalLabel="Total users"
        values={[
          { value: 60, color: 'graph-0' },
          { value: 30, color: 'graph-1' },
          { value: 10, color: 'graph-2' },
        ]}
      />
      <LegendRows items={userLegend} />
    </Box>
  </DashboardCard>
);

const NotificationsCard = () => (
  <DashboardCard title="Notifications" level={2}>
    <Box gap="medium">
      <Grid columns={{ count: 'fit', size: '3xsmall' }} gap="xsmall">
        {notificationTiles.map(tile => (
          <StatusTile key={tile.status} {...tile} />
        ))}
      </Grid>
      <Box gap="xsmall">
        <Heading level={3} margin="none">
          Recents
        </Heading>
        <List
          data={recentNotifications}
          defaultItemProps={{
            border: { side: 'bottom', color: 'border-weak' },
            pad: { vertical: 'xsmall', horizontal: 'xsmall' },
          }}
          itemProps={listDividers(recentNotifications.length)}
        >
          {({ status, statusLabel, service, message, time }) => (
            <Box direction="row" align="center" justify="between" gap="small">
              <Box direction="row" align="center" gap="xsmall" flex>
                <Box flex={false}>
                  <StatusIcon status={status} a11yTitle={statusLabel} />
                </Box>
                <Text weight={500} color="text-strong" wordBreak="keep-all">
                  {service}
                </Text>
                <Box flex>
                  <Text truncate>{message}</Text>
                </Box>
              </Box>
              <Box flex={false}>
                <Text>{time}</Text>
              </Box>
            </Box>
          )}
        </List>
      </Box>
    </Box>
  </DashboardCard>
);

const MonthlyChargesCard = () => (
  <DashboardCard title="Monthly charges" level={2}>
    <Box gap="small">
      <Box direction="row" gap="xsmall">
        <Box flex={false} height="xsmall" justify="between">
          <Text size="small">$150K</Text>
          <Text size="small">$0K</Text>
        </Box>
        <Box flex gap="xsmall">
          <Stack guidingChild="first" fill="horizontal">
            <Box height="xsmall" justify="between">
              {monthlyChartGridLines.map(line => (
                <Box
                  key={line}
                  border={{ side: 'top', color: 'border-weak' }}
                />
              ))}
            </Box>
            <Grid columns={monthlyChartColumns}>
              {monthlyCharges.map(({ id, storage, compute, networking }) => (
                <Box key={id} align="center">
                  <Meter
                    a11yTitle={`Charges for month ${id} of ${monthlyCharges.length}`}
                    type="bar"
                    direction="vertical"
                    size="xsmall"
                    thickness="xxsmall"
                    max={MONTHLY_CHART_MAX}
                    values={[
                      { value: storage, color: 'graph-0' },
                      { value: compute, color: 'graph-1' },
                      { value: networking, color: 'graph-2' },
                    ]}
                  />
                </Box>
              ))}
            </Grid>
          </Stack>
          <Grid columns={monthlyChartColumns}>
            {monthlyCharges.map(({ id, label }) => (
              <Box key={id} align="center">
                {label && <Text size="small">{label}</Text>}
              </Box>
            ))}
          </Grid>
        </Box>
      </Box>
      <Box direction="row" justify="center" gap="small" wrap>
        <LegendItem label="Storage" color="graph-0" />
        <LegendItem label="Compute" color="graph-1" />
        <LegendItem label="Networking" color="graph-2" />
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
        pad: { vertical: 'xsmall', horizontal: 'xsmall' },
      }}
      itemProps={listDividers(expiringSubscriptions.length)}
    >
      {({ name, date }) => (
        <Box direction="row" align="start" gap="xsmall">
          <Box flex={false} pad={{ top: '4xsmall' }}>
            <StatusIcon status="critical" a11yTitle="Critical" />
          </Box>
          <Box>
            <Text weight={500} color="text-strong">
              {name}
            </Text>
            <Text>{`Expired ${date}`}</Text>
          </Box>
        </Box>
      )}
    </List>
  </DashboardCard>
);

export default function Example() {
  const size = useContext(ResponsiveContext);
  const split = ['large', 'xlarge'].includes(size);
  const wide = size === 'xlarge';
  const narrow = ['xsmall', 'small'].includes(size);

  return (
    <BackgroundContext.Provider value={backgroundContextValue}>
      <Box background="background-back">
        <AppHeader />
        <Page pad={{ top: 'xlarge', bottom: 'xxlarge' }}>
          <PageContent>
            <Grid
              columns={split ? ['flex', SIDE_PANEL_WIDTH] : ['auto']}
              rows={split ? ['auto', 'auto'] : undefined}
              areas={
                split
                  ? [
                      { name: 'header', start: [0, 0], end: [0, 0] },
                      { name: 'main', start: [0, 1], end: [0, 1] },
                      { name: 'side', start: [1, 1], end: [1, 1] },
                    ]
                  : undefined
              }
              gap={{ row: 'large', column: 'xxlarge' }}
            >
              <Box gridArea={split ? 'header' : undefined}>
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
              </Box>
              <Box gridArea={split ? 'main' : undefined} gap="large">
                <Grid columns={{ count: 'fit', size: 'medium' }} gap="small">
                  <DashboardCard
                    title="Find services"
                    subtitle="Discover and launch services."
                    icon={
                      <Box pad={{ vertical: 'xxsmall' }}>
                        <Apps size="large" aria-hidden="true" />
                      </Box>
                    }
                    level={2}
                  />
                  <DashboardCard
                    title="Manage workspace"
                    subtitle="Configure users, access, and more."
                    icon={
                      <Box pad={{ vertical: 'xxsmall' }}>
                        <UserAdd size="large" aria-hidden="true" />
                      </Box>
                    }
                    level={2}
                  />
                </Grid>
                <Grid columns={{ count: 'fit', size: 'small' }} gap="small">
                  <BillingCard />
                  <DeviceCard />
                  <SustainabilityCard />
                </Grid>
                <RecentServices />
                <Box gap="small">
                  <Grid
                    columns={wide ? ['medium', 'flex'] : ['auto']}
                    gap="small"
                  >
                    <UsersCard />
                    <NotificationsCard />
                  </Grid>
                  <Grid columns={{ count: 'fit', size: 'medium' }} gap="small">
                    <MonthlyChargesCard />
                    <ExpiringSubscriptionsCard />
                  </Grid>
                </Box>
              </Box>
              <ContentPane
                gridArea={split ? 'side' : undefined}
                alignSelf="start"
                pad={narrow ? 'medium' : 'xlarge'}
              >
                <Box gap="xlarge">
                  <QuickActions />
                  <Divider />
                  <SideSection
                    heading="Recommended for you"
                    items={recommended}
                  />
                  <Divider />
                  <SideSection heading="Learn" items={learn} />
                </Box>
              </ContentPane>
            </Grid>
          </PageContent>
        </Page>
      </Box>
    </BackgroundContext.Provider>
  );
}
