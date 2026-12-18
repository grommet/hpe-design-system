// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { useContext } from 'react';
import PropTypes from 'prop-types';
import {
  Anchor,
  Box,
  Button,
  Card,
  DataChart,
  Grid,
  Heading,
  Image,
  List,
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
  Down,
  Edit,
  Grid as GridIcon,
  Help,
  LinkNext,
  Map,
  Menu,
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

const quickActions = [
  { label: 'Add devices', icon: <ChapterAdd /> },
  { label: 'Add service subscription', icon: <Cloud /> },
  { label: 'Add users', icon: <UserAdd /> },
  { label: 'Assign roles', icon: <UserAdd /> },
  { label: 'Create location', icon: <Map /> },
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
    title: 'What’s New on HPE GreenLake',
    description: 'See the latest release information and announcements.',
  },
  {
    title: 'Test Drive HPE GreenLake',
    description: 'Experience the edge-to-cloud. Try before you buy.',
    external: true,
  },
];

const deviceLegend = [
  { label: 'Require assignments', value: '10% (20 TiB)', color: 'graph-0' },
  { label: 'Require subscriptions', value: '30% (20 TiB)', color: 'graph-1' },
  { label: 'Assigned and subscribed', value: '60% (20 TiB)', color: 'graph-2' },
];

const deviceValues = [
  { value: 10, color: 'graph-0' },
  { value: 30, color: 'graph-1' },
  { value: 31, color: 'graph-2' },
];

const userLegend = [
  { label: 'Assigned and subscribed', value: '60% (20 TiB)', color: 'graph-0' },
  { label: 'Inactive', value: '30% (20 TiB)', color: 'graph-1' },
  { label: 'Unverified', value: '10% (20 TiB)', color: 'graph-2' },
];

const userValues = [
  { value: 60, color: 'graph-0' },
  { value: 30, color: 'graph-1' },
  { value: 10, color: 'graph-2' },
];

const emissions = [
  20, 24, 19, 23, 27, 30, 29, 34, 41, 49, 47, 55, 53, 64, 76, 92,
];
const energy = [30, 27, 24, 28, 31, 29, 33, 36, 44, 52, 50, 58, 56, 66, 80, 95];
const cost = [18, 21, 17, 22, 25, 24, 26, 31, 40, 46, 45, 52, 50, 60, 70, 84];

const sustainabilityData = emissions.map((value, index) => ({
  point: index,
  emissions: value,
  energy: energy[index],
  cost: cost[index],
}));

const sustainabilityMetrics = [
  {
    label: 'Carbon emissions',
    value: '132,000',
    unit: 'MTC02e',
    property: 'emissions',
    color: 'graph-0',
  },
  {
    label: 'Energy consumption',
    value: '325,000',
    unit: 'kWh',
    property: 'energy',
    color: 'graph-1',
  },
  {
    label: 'Energy cost',
    value: '48,750',
    unit: 'USD',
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

const notificationStatuses = {
  critical: {
    background: 'background-critical',
    icon: StatusCritical,
    iconColor: 'icon-critical',
    label: 'Critical',
  },
  warning: {
    background: 'background-warning',
    icon: StatusWarning,
    iconColor: 'icon-warning',
    label: 'Warning',
  },
  ok: {
    background: 'background-ok',
    icon: StatusGood,
    iconColor: 'icon-ok',
    label: 'Ok',
  },
  info: {
    background: 'background-info',
    icon: StatusInfo,
    iconColor: 'icon-info',
    label: 'Information',
  },
};

const notificationCounts = [
  { status: 'critical', value: 3 },
  { status: 'warning', value: 2 },
  { status: 'ok', value: 86 },
  { status: 'info', value: 17 },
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

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept'];
// [storage, compute, networking] in thousands of dollars
const charges = [
  [27, 26, 20],
  [96, 26, 20],
  [27, 26, 50],
  [27, 85, 20],
  [51, 26, 33],
  [27, 25, 75],
  [27, 10, 20],
  [83, 27, 19],
  [27, 76, 20],
];

const monthlyCharges = charges.map(([storage, compute, networking], index) => ({
  month: months[index],
  storage: storage * 1000,
  compute: compute * 1000,
  networking: networking * 1000,
}));

const expiringSubscriptions = [
  { name: 'Aruba NetInsight 90 Day Eval Subscription', date: 'Mar 24th, 2026' },
  {
    name: 'Backup and Recovery 90 Day Eval Subscription',
    date: 'Mar 30th, 2026',
  },
  { name: 'Block Storage 90 Day Eval Subscription', date: 'Apr 15th, 2026' },
];

const listBorder = { side: 'bottom', color: 'border-weak' };
const listItemPad = { vertical: 'xsmall', horizontal: 'xsmall' };

// the design separates rows without a trailing rule after the last one
const lastItemWithoutBorder = data => ({
  [data.length - 1]: { border: false },
});

const AppHeader = () => {
  const size = useContext(ResponsiveContext);
  const compact = ['xsmall', 'small'].includes(size);
  return (
    <Box
      as="header"
      direction="row"
      align="center"
      justify="between"
      gap="xsmall"
      height="60px"
      background="background-front"
      border={{ side: 'bottom', color: 'border-weak' }}
      pad={{ horizontal: compact ? 'xsmall' : 'xlarge' }}
      flex={false}
    >
      <Box direction="row" align="center" gap="medium" flex>
        <Button icon={<Menu />} a11yTitle="Menu" size="small" />
        <Box height="24px" width="93px" flex={false}>
          <Image
            src="/hpe-grnlk-pos-rgb.svg"
            alt="HPE GreenLake"
            fit="contain"
          />
        </Box>
        {!compact && (
          <>
            <Button
              label="Workspace name"
              icon={<Down />}
              reverse
              size="small"
            />
            <Box flex width={{ max: 'medium' }}>
              <TextInput
                icon={<Search />}
                placeholder="Search"
                a11yTitle="Search"
              />
            </Box>
          </>
        )}
      </Box>
      <Box direction="row" align="center" gap="3xsmall">
        <Button
          icon={<AIGenFill color="icon-primary" />}
          a11yTitle="Copilot"
          size="small"
        />
        <Button
          icon={<NotificationIcon />}
          a11yTitle="Notifications"
          size="small"
        />
        <Button icon={<Help />} a11yTitle="Help and support" size="small" />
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

const SectionCard = ({
  actions,
  children,
  gap = 'medium',
  icon,
  subtitle,
  title,
  ...rest
}) => (
  <Card as="section" pad="medium" gap={gap} {...rest}>
    <Box direction="row" align="start" gap="xsmall" flex={false}>
      {icon && <Box pad={{ top: 'xxsmall' }}>{icon}</Box>}
      <Box flex gap="3xsmall">
        <Heading level={2} margin="none">
          {title}
        </Heading>
        {subtitle && <Text>{subtitle}</Text>}
      </Box>
      {actions === undefined ? (
        <Button icon={<LinkNext />} a11yTitle={`Go to ${title}`} />
      ) : (
        actions
      )}
    </Box>
    {children}
  </Card>
);

SectionCard.propTypes = {
  actions: PropTypes.node,
  children: PropTypes.node,
  gap: PropTypes.string,
  icon: PropTypes.node,
  subtitle: PropTypes.string,
  title: PropTypes.string.isRequired,
};

const LegendSwatch = ({ color }) => (
  <Box height="20px" justify="center" flex={false}>
    <Box
      width="14px"
      height="14px"
      round="xxsmall"
      background={color}
      flex={false}
    />
  </Box>
);

LegendSwatch.propTypes = {
  color: PropTypes.string.isRequired,
};

const LegendItem = ({ color, label, value }) => (
  <Box direction="row" justify="between" gap="small">
    <Box direction="row" gap="3xsmall" flex>
      <LegendSwatch color={color} />
      <Text size="small">{label}</Text>
    </Box>
    <Text
      size="small"
      weight={500}
      textAlign="end"
      style={{ whiteSpace: 'nowrap' }}
    >
      {value}
    </Text>
  </Box>
);

LegendItem.propTypes = {
  color: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
};

const DonutChart = ({ a11yTitle, label, total, values }) => (
  <Stack anchor="center" alignSelf="center">
    <Meter
      type="circle"
      size="xsmall"
      thickness="medium"
      a11yTitle={a11yTitle}
      values={values}
    />
    <Box align="center" pad={{ bottom: '3xsmall' }}>
      <Text size="xxlarge" weight={500} color="text-strong">
        {total}
      </Text>
      <Text>{label}</Text>
    </Box>
  </Stack>
);

DonutChart.propTypes = {
  a11yTitle: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  total: PropTypes.string.isRequired,
  values: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
};

const SidePanelItem = ({ description, external, title }) => (
  <Button
    plain
    href="#"
    a11yTitle={external ? `${title} (opens in a new window)` : title}
  >
    <Box
      direction="row"
      justify="between"
      align="start"
      gap="small"
      pad={{ horizontal: 'xsmall' }}
    >
      <Box>
        <Text weight={500} color="text-strong">
          {title}
        </Text>
        <Text size="small">{description}</Text>
      </Box>
      <Box pad={{ vertical: '3xsmall' }} flex={false}>
        {external ? <NewWindow /> : <LinkNext />}
      </Box>
    </Box>
  </Button>
);

SidePanelItem.propTypes = {
  description: PropTypes.string.isRequired,
  external: PropTypes.bool,
  title: PropTypes.string.isRequired,
};

const SidePanelSection = ({ items, title }) => (
  <Box gap="xsmall">
    <Heading level={2} margin="none">
      {title}
    </Heading>
    <Box gap="small">
      {items.map(item => (
        <SidePanelItem key={item.title} {...item} />
      ))}
    </Box>
  </Box>
);

SidePanelSection.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  title: PropTypes.string.isRequired,
};

const Divider = () => <Box border={{ side: 'bottom', color: 'border-weak' }} />;

const SidePanel = () => {
  const size = useContext(ResponsiveContext);
  const pad = ['xlarge', 'large'].includes(size) ? 'xlarge' : 'medium';
  return (
    <Card as="aside" pad={pad} gap="xlarge" alignSelf="start">
      <Box gap="xsmall">
        <Box direction="row" align="center" justify="between">
          <Heading level={2} margin="none">
            Quick actions
          </Heading>
          <Button label="Edit" icon={<Edit />} reverse />
        </Box>
        <Box>
          {quickActions.map(({ label, icon }) => (
            <Box
              key={label}
              pad={{ horizontal: 'xsmall', vertical: '3xsmall' }}
            >
              <Anchor href="#" icon={icon} label={label} />
            </Box>
          ))}
        </Box>
      </Box>
      <Divider />
      <SidePanelSection title="Recommended for you" items={recommended} />
      <Divider />
      <SidePanelSection title="Learn" items={learn} />
    </Card>
  );
};

const GetStarted = () => (
  <Grid columns={{ count: 'fit', size: 'medium' }} gap="small">
    <SectionCard
      title="Find services"
      subtitle="Discover and launch services."
      icon={<Apps size="large" />}
      gap="none"
    />
    <SectionCard
      title="Manage workspace"
      subtitle="Configure users, access, and more."
      icon={<UserAdd size="large" />}
      gap="none"
    />
  </Grid>
);

const BillingCard = () => (
  <SectionCard title="Billing" subtitle="August 1-10, 2023">
    <Box flex justify="between" gap="medium">
      <Box gap="medium">
        <Box gap="4xsmall">
          <Text size="small">Month-to-date</Text>
          <Text size="xxlarge" weight={500}>
            $618.18
          </Text>
        </Box>
        <Box gap="4xsmall">
          <Text size="small">End-of-month (forecasted)</Text>
          <Text size="xxlarge" weight={500}>
            $780.56
          </Text>
        </Box>
      </Box>
      <Notification
        status="warning"
        message={
          <>
            Your costs have increased by 14% this month. Avoid surprises with a{' '}
            <Anchor href="#" label="budget alert" />.
          </>
        }
      />
    </Box>
  </SectionCard>
);

const DeviceCard = () => (
  <SectionCard title="Device">
    <Box gap="large">
      <DonutChart
        a11yTitle="Device distribution"
        label="Total devices"
        total="347"
        values={deviceValues}
      />
      <Box gap="xxsmall">
        {deviceLegend.map(item => (
          <LegendItem key={item.label} {...item} />
        ))}
      </Box>
    </Box>
  </SectionCard>
);

const SustainabilityCard = () => (
  <SectionCard title="Sustainability overview">
    <Box gap="xsmall">
      {sustainabilityMetrics.map(({ label, value, unit, property, color }) => (
        <Box key={label} direction="row" align="end" gap="4xsmall">
          <Box flex gap="4xsmall">
            <Text size="small">{label}</Text>
            <Box direction="row" align="end">
              <Text size="xlarge" weight={600}>
                {value}
              </Text>
              <Box pad={{ bottom: '4xsmall' }}>
                <Text size="small">{unit}</Text>
              </Box>
            </Box>
          </Box>
          <Box basis="2/5">
            <DataChart
              data={sustainabilityData}
              series={['point', property]}
              chart={[
                {
                  property,
                  type: 'area',
                  color: { color, opacity: 'weak' },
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
              size={{ height: '4xsmall', width: 'fill' }}
              a11yTitle={`${label} trend`}
            />
          </Box>
        </Box>
      ))}
    </Box>
  </SectionCard>
);

const RecentServicesCard = () => (
  <SectionCard
    title="Recent services"
    actions={
      <Box direction="row" align="center" gap="small">
        <Button icon={<GridIcon />} a11yTitle="Switch to card view" />
        <Anchor href="#" label="My services" />
      </Box>
    }
  >
    <List
      data={recentServices}
      border={listBorder}
      defaultItemProps={{ pad: listItemPad }}
      itemProps={lastItemWithoutBorder(recentServices)}
    >
      {datum => (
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
      )}
    </List>
  </SectionCard>
);

const UsersCard = () => (
  <SectionCard title="Users">
    <Box gap="large">
      <DonutChart
        a11yTitle="User distribution"
        label="Total users"
        total="1345"
        values={userValues}
      />
      <Box gap="xxsmall">
        {userLegend.map(item => (
          <LegendItem key={item.label} {...item} />
        ))}
      </Box>
      <Notification
        status="warning"
        message="19 unverified users to be removed."
      />
    </Box>
  </SectionCard>
);

const NotificationsCard = () => (
  <SectionCard title="Notifications">
    <Box gap="medium">
      <Grid columns={{ count: 'fit', size: '3xsmall' }} gap="xxsmall">
        {notificationCounts.map(({ status, value }) => {
          const {
            background,
            icon: Icon,
            iconColor,
            label,
          } = notificationStatuses[status];
          return (
            <Box
              key={status}
              background={background}
              round="small"
              pad={{ vertical: 'xsmall', horizontal: 'small' }}
              gap="3xsmall"
            >
              <Icon color={iconColor} />
              <Text size="small">
                <Text size="small" weight={500} color="text-strong">
                  {value}
                </Text>{' '}
                {label}
              </Text>
            </Box>
          );
        })}
      </Grid>
      <Box gap="xxsmall">
        <Heading level={3} margin="none">
          Recents
        </Heading>
        <List
          data={recentNotifications}
          border={listBorder}
          defaultItemProps={{ pad: listItemPad }}
          itemProps={lastItemWithoutBorder(recentNotifications)}
        >
          {({ status, service, message, time }) => {
            const { icon: Icon, iconColor } = notificationStatuses[status];
            return (
              <Box direction="row" justify="between" gap="medium">
                <Box direction="row" gap="xsmall" flex>
                  <Box pad={{ vertical: '3xsmall' }} flex={false}>
                    <Icon color={iconColor} />
                  </Box>
                  <Box flex={false}>
                    <Text weight={500} color="text-strong">
                      {service}
                    </Text>
                  </Box>
                  <Box flex>
                    <Text truncate>{message}</Text>
                  </Box>
                </Box>
                <Box flex={false}>
                  <Text>{time}</Text>
                </Box>
              </Box>
            );
          }}
        </List>
      </Box>
    </Box>
  </SectionCard>
);

const MonthlyChargesCard = () => (
  <SectionCard title="Monthly charges" gap="xxsmall">
    <Box gap="xsmall">
      <DataChart
        data={monthlyCharges}
        series={[
          {
            property: 'month',
            render: month => (month === 'Jan' || month === 'Sept' ? month : ''),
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
            type: 'bars',
            property: [
              { property: 'storage', color: 'graph-0', thickness: 'xsmall' },
              { property: 'compute', color: 'graph-1', thickness: 'xsmall' },
              {
                property: 'networking',
                color: 'graph-2',
                thickness: 'xsmall',
              },
            ],
          },
        ]}
        axis={{
          x: { property: 'month', granularity: 'fine' },
          y: { property: 'storage', granularity: 'coarse' },
        }}
        guide={{ y: { granularity: 'medium' } }}
        bounds={{ y: [0, 150000] }}
        size={{ height: 'xsmall', width: 'fill' }}
        a11yTitle="Monthly charges by service"
      />
      <Box direction="row" alignSelf="center" gap="medium">
        {[
          { color: 'graph-0', label: 'Storage' },
          { color: 'graph-1', label: 'Compute' },
          { color: 'graph-2', label: 'Networking' },
        ].map(({ color, label }) => (
          <Box key={label} direction="row" align="center" gap="3xsmall">
            <LegendSwatch color={color} />
            <Text size="small">{label}</Text>
          </Box>
        ))}
      </Box>
    </Box>
  </SectionCard>
);

const ExpiringSubscriptionsCard = () => (
  <SectionCard title="Expiring subscriptions" gap="xxsmall">
    <List
      data={expiringSubscriptions}
      border={listBorder}
      defaultItemProps={{ pad: listItemPad }}
      itemProps={lastItemWithoutBorder(expiringSubscriptions)}
    >
      {({ name, date }) => (
        <Box direction="row" gap="xxsmall" align="start">
          <Box pad={{ vertical: '3xsmall' }} flex={false}>
            <StatusCritical color="icon-critical" />
          </Box>
          <Box>
            <Text weight={500} color="text-strong">
              {name}
            </Text>
            <Text>Expired {date}</Text>
          </Box>
        </Box>
      )}
    </List>
  </SectionCard>
);

const Example = () => {
  const size = useContext(ResponsiveContext);
  const wide = ['xlarge', 'large'].includes(size);
  return (
    <Box background="background-back" height={{ min: '100vh' }}>
      <AppHeader />
      <Page pad={{ top: 'xlarge', bottom: 'xlarge' }}>
        <PageContent>
          <Grid
            columns={wide ? ['flex', '420px'] : ['auto']}
            gap={wide ? 'xxlarge' : 'large'}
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
              <GetStarted />
              <Grid columns={{ count: 'fit', size: 'small' }} gap="small">
                <BillingCard />
                <DeviceCard />
                <SustainabilityCard />
              </Grid>
              <RecentServicesCard />
              <Grid columns={wide ? ['medium', 'flex'] : ['auto']} gap="small">
                <UsersCard />
                <NotificationsCard />
              </Grid>
              <Grid columns={{ count: 'fit', size: 'medium' }} gap="small">
                <MonthlyChargesCard />
                <ExpiringSubscriptionsCard />
              </Grid>
            </Box>
            <SidePanel />
          </Grid>
        </PageContent>
      </Page>
    </Box>
  );
};

export default Example;
