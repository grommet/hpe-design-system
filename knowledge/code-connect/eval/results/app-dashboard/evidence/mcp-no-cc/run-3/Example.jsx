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
  ThemeContext,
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
import { Metric } from '../components/Metric';

const quickActions = [
  { label: 'Add devices', Icon: ChapterAdd },
  { label: 'Add service subscription', Icon: Cloud },
  { label: 'Add users', Icon: UserAdd },
  { label: 'Assign roles', Icon: UserAdd },
  { label: 'Create location', Icon: Map },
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

const statuses = {
  critical: {
    Icon: StatusCritical,
    iconColor: 'icon-critical',
    background: 'background-critical',
    label: 'Critical',
  },
  warning: {
    Icon: StatusWarning,
    iconColor: 'icon-warning',
    background: 'background-warning',
    label: 'Warning',
  },
  ok: {
    Icon: StatusGood,
    iconColor: 'icon-ok',
    background: 'background-ok',
    label: 'Ok',
  },
  info: {
    Icon: StatusInfo,
    iconColor: 'icon-info',
    background: 'background-info',
    label: 'Information',
  },
};

const notificationCounts = [
  { status: 'critical', count: 3 },
  { status: 'warning', count: 2 },
  { status: 'ok', count: 86 },
  { status: 'info', count: 17 },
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

const expiringSubscriptions = [
  { name: 'Aruba NetInsight 90 Day Eval Subscription', date: 'Mar 24th, 2026' },
  {
    name: 'Backup and Recovery 90 Day Eval Subscription',
    date: 'Mar 30th, 2026',
  },
  { name: 'Block Storage 90 Day Eval Subscription', date: 'Apr 15th, 2026' },
];

// Values are in thousands of dollars; the chart axis runs from $0K to $150K.
const monthlyCharges = [
  { storage: 29.7, compute: 29.7, networking: 18.8 },
  { storage: 95.3, compute: 29.7, networking: 18.8 },
  { storage: 29.7, compute: 29.7, networking: 47.7 },
  { storage: 29.7, compute: 85.9, networking: 18.8 },
  { storage: 52.3, compute: 29.7, networking: 31.3 },
  { storage: 29.7, compute: 29.7, networking: 70.3 },
  { storage: 29.7, compute: 14.8, networking: 18.8 },
  { storage: 82.8, compute: 29.7, networking: 18.8 },
  { storage: 29.7, compute: 77.3, networking: 18.8 },
];

const sustainability = {
  emissions: [42, 38, 40, 36, 44, 41, 52, 60, 78, 102],
  energy: [20, 28, 26, 34, 32, 40, 38, 52, 56, 66],
  cost: [24, 18, 22, 16, 28, 20, 30, 26, 42, 58],
};

const Divider = () => <Box border={{ side: 'bottom', color: 'border-weak' }} />;

const Panel = ({ children, gap = 'medium', ...rest }) => (
  <Card
    background="background-front"
    round="medium"
    pad="medium"
    gap={gap}
    elevation="none"
    {...rest}
  >
    {children}
  </Card>
);

Panel.propTypes = {
  children: PropTypes.node,
  gap: PropTypes.string,
};

const PanelHeader = ({ title, subtitle }) => (
  <CardHeader pad="none" align="start" gap="3xsmall">
    <Box flex gap="3xsmall">
      <Heading level={2} margin="none">
        {title}
      </Heading>
      {subtitle ? <Text>{subtitle}</Text> : undefined}
    </Box>
    <Button
      icon={<LinkNext aria-hidden="true" />}
      a11yTitle={`Go to ${title}`}
    />
  </CardHeader>
);

PanelHeader.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
};

const LegendItem = ({ color, label }) => {
  const theme = useContext(ThemeContext);
  const size = theme.global.edgeSize.xsmall;
  return (
    <Box direction="row" align="center" gap="3xsmall">
      <Box
        flex={false}
        background={color}
        height={size}
        width={size}
        round="xxsmall"
      />
      <Text size="small">{label}</Text>
    </Box>
  );
};

LegendItem.propTypes = {
  color: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
};

const LegendRow = ({ color, label, value }) => (
  <Box direction="row" gap="small" justify="between" align="start">
    <LegendItem color={color} label={label} />
    <Text size="small" weight={500} textAlign="end">
      {value}
    </Text>
  </Box>
);

LegendRow.propTypes = {
  color: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
};

const DonutSummary = ({ a11yTitle, total, totalLabel, values, legend }) => (
  <Box gap="large">
    <Stack anchor="center" alignSelf="center">
      <Meter
        a11yTitle={a11yTitle}
        type="circle"
        size="small"
        thickness="medium"
        background="background-contrast"
        values={values}
      />
      <Box align="center">
        <Text size="xxlarge" weight={500} color="text-strong">
          {total}
        </Text>
        <Text>{totalLabel}</Text>
      </Box>
    </Stack>
    <Box gap="xxsmall">
      {legend.map(item => (
        <LegendRow key={item.label} {...item} />
      ))}
    </Box>
  </Box>
);

DonutSummary.propTypes = {
  a11yTitle: PropTypes.string.isRequired,
  total: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  totalLabel: PropTypes.string.isRequired,
  values: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  legend: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
};

const Sparkline = ({ a11yTitle, color, values }) => (
  <DataChart
    a11yTitle={a11yTitle}
    data={values.map((value, index) => ({ index, value }))}
    series={['index', 'value']}
    chart={[
      {
        property: 'value',
        type: 'area',
        thickness: 'xsmall',
        color: { color, opacity: 'strong' },
      },
      {
        property: 'value',
        type: 'line',
        thickness: 'xxsmall',
        color,
        round: true,
      },
    ]}
    axis={{ x: false, y: false }}
    size={{ height: 'xxsmall' }}
  />
);

Sparkline.propTypes = {
  a11yTitle: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
  values: PropTypes.arrayOf(PropTypes.number).isRequired,
};

const ResourceLink = ({ title, description, external }) => {
  const Icon = external ? NewWindow : LinkNext;
  return (
    <Button
      plain
      href="#"
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      <Box direction="row" gap="3xsmall" align="start" pad="xsmall">
        <Box flex>
          <Text size="large" weight={500} color="text-strong">
            {title}
          </Text>
          <Text>{description}</Text>
        </Box>
        <Box flex={false} pad={{ top: '3xsmall' }}>
          <Icon aria-hidden="true" />
        </Box>
      </Box>
    </Button>
  );
};

ResourceLink.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  external: PropTypes.bool,
};

const SidePanel = ({ wide }) => (
  <Box
    as="aside"
    a11yTitle="Quick actions, recommendations, and learning resources"
    background="background-front"
    round="xlarge"
    pad={wide ? 'xlarge' : 'medium'}
    gap="xlarge"
    alignSelf="start"
  >
    <Box gap="xsmall">
      <Box direction="row" align="center" justify="between" gap="small">
        <Heading level={2} margin="none">
          Quick actions
        </Heading>
        <Button label="Edit" icon={<Edit aria-hidden="true" />} reverse />
      </Box>
      <Box>
        {quickActions.map(({ label, Icon }) => (
          <Box key={label} pad={{ horizontal: 'xsmall', vertical: '3xsmall' }}>
            <Anchor
              href="#"
              label={label}
              icon={<Icon aria-hidden="true" />}
              alignSelf="start"
            />
          </Box>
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
          <ResourceLink key={item.title} {...item} />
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
          <ResourceLink key={item.title} {...item} />
        ))}
      </Box>
    </Box>
  </Box>
);

SidePanel.propTypes = {
  wide: PropTypes.bool,
};

const GetStarted = ({ columns }) => (
  <Grid columns={columns} gap="small">
    <Panel>
      <Box direction="row" gap="xsmall" align="start">
        <Box flex={false} pad={{ top: 'xxsmall' }}>
          <Apps aria-hidden="true" />
        </Box>
        <Box flex gap="3xsmall">
          <Heading level={2} margin="none">
            Find services
          </Heading>
          <Text>Discover and launch services.</Text>
        </Box>
        <Box flex={false} pad="xxsmall">
          <LinkNext aria-hidden="true" />
        </Box>
      </Box>
    </Panel>
    <Panel>
      <Box direction="row" gap="xsmall" align="start">
        <Box flex={false} pad={{ top: 'xxsmall' }}>
          <UserAdd aria-hidden="true" />
        </Box>
        <Box flex gap="3xsmall">
          <Heading level={2} margin="none">
            Manage workspace
          </Heading>
          <Text>Configure users, access, and more.</Text>
        </Box>
        <Box flex={false} pad="xxsmall">
          <LinkNext aria-hidden="true" />
        </Box>
      </Box>
    </Panel>
  </Grid>
);

GetStarted.propTypes = {
  columns: PropTypes.arrayOf(PropTypes.string).isRequired,
};

const BillingCard = () => (
  <Panel>
    <PanelHeader title="Billing" subtitle="August 1-10, 2023" />
    <CardBody pad="none" flex justify="between" gap="medium">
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
    </CardBody>
  </Panel>
);

const DeviceCard = () => (
  <Panel>
    <PanelHeader title="Device" />
    <CardBody pad="none">
      <DonutSummary
        a11yTitle="Devices: 10% require assignments, 30% require subscriptions, 60% assigned and subscribed"
        total={347}
        totalLabel="Total devices"
        values={[
          { value: 10, color: 'graph-0' },
          { value: 30, color: 'graph-1' },
          { value: 60, color: 'graph-2' },
        ]}
        legend={[
          {
            color: 'graph-0',
            label: 'Require assignments',
            value: '10% (20 TiB)',
          },
          {
            color: 'graph-1',
            label: 'Require subscriptions',
            value: '30% (20 TiB)',
          },
          {
            color: 'graph-2',
            label: 'Assigned and subscribed',
            value: '60% (20 TiB)',
          },
        ]}
      />
    </CardBody>
  </Panel>
);

const SustainabilityCard = () => (
  <Panel>
    <PanelHeader title="Sustainability overview" />
    <CardBody pad="none">
      <Grid
        columns={[['min-content', 'auto'], 'flex']}
        gap={{ row: 'xsmall', column: '4xsmall' }}
        align="end"
      >
        <Metric
          label="Carbon emissions"
          value="132,000"
          unit="MTC02e"
          size="small"
        />
        <Sparkline
          a11yTitle="Carbon emissions trend"
          color="graph-0"
          values={sustainability.emissions}
        />
        <Metric
          label="Energy consumption"
          value="325,000"
          unit="kWh"
          size="small"
        />
        <Sparkline
          a11yTitle="Energy consumption trend"
          color="graph-1"
          values={sustainability.energy}
        />
        <Metric label="Energy cost" value="48,750" unit="USD" size="small" />
        <Sparkline
          a11yTitle="Energy cost trend"
          color="graph-2"
          values={sustainability.cost}
        />
      </Grid>
    </CardBody>
  </Panel>
);

const RecentServices = ({ narrow }) => (
  <Box
    background="background-front"
    round="xlarge"
    pad="medium"
    gap="medium"
    as="section"
  >
    <Box direction="row" align="center" gap="xsmall">
      <Box flex>
        <Heading level={2} margin="none">
          Recent services
        </Heading>
      </Box>
      <Button
        icon={<GridIcon aria-hidden="true" />}
        a11yTitle="Change services view"
      />
      <Anchor href="#" label="My services" />
    </Box>
    <List
      data={recentServices}
      defaultItemProps={{
        border: { side: 'bottom', color: 'border-weak' },
        pad: 'xsmall',
      }}
      itemProps={{
        [recentServices.length - 1]: { border: { size: 'none' } },
      }}
    >
      {datum =>
        narrow ? (
          <Box direction="row" gap="medium" align="center" justify="between">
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
            columns={['2fr', '2fr', '1fr', 'auto']}
            gap="medium"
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
            />
          </Grid>
        )
      }
    </List>
  </Box>
);

RecentServices.propTypes = {
  narrow: PropTypes.bool,
};

const UsersCard = () => (
  <Panel>
    <PanelHeader title="Users" />
    <CardBody pad="none" gap="medium">
      <DonutSummary
        a11yTitle="Users: 60% assigned and subscribed, 30% inactive, 10% unverified"
        total={1345}
        totalLabel="Total users"
        values={[
          { value: 60, color: 'graph-0' },
          { value: 30, color: 'graph-1' },
          { value: 10, color: 'graph-2' },
        ]}
        legend={[
          {
            color: 'graph-0',
            label: 'Assigned and subscribed',
            value: '60% (20 TiB)',
          },
          { color: 'graph-1', label: 'Inactive', value: '30% (20 TiB)' },
          { color: 'graph-2', label: 'Unverified', value: '10% (20 TiB)' },
        ]}
      />
      <Notification
        status="warning"
        message="19 unverified users to be removed."
      />
    </CardBody>
  </Panel>
);

const NotificationsCard = ({ narrow }) => (
  <Panel gap="xxsmall">
    <PanelHeader title="Notifications" />
    <CardBody pad="none" gap="medium">
      <Grid
        columns={narrow ? ['flex', 'flex'] : ['flex', 'flex', 'flex', 'flex']}
        gap="xxsmall"
      >
        {notificationCounts.map(({ status, count }) => {
          const { Icon, iconColor, background, label } = statuses[status];
          return (
            <Box
              key={status}
              background={background}
              round="small"
              pad="xsmall"
              gap="xsmall"
              align="start"
            >
              <Icon color={iconColor} aria-hidden="true" />
              <Text size="small">
                <Text size="small" weight={500} color="text-strong">
                  {count}
                </Text>{' '}
                {label}
              </Text>
            </Box>
          );
        })}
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
            [recentNotifications.length - 1]: { border: { size: 'none' } },
          }}
        >
          {datum => {
            const { Icon, iconColor } = statuses[datum.status];
            return (
              <Box direction="row" gap="3xsmall" align="center">
                <Box direction="row" gap="xsmall" align="center" flex={false}>
                  <Icon color={iconColor} aria-hidden="true" />
                  <Text weight={500} color="text-strong">
                    {datum.service}
                  </Text>
                </Box>
                <Box flex overflow="hidden">
                  <Text truncate>{datum.message}</Text>
                </Box>
                <Box flex={false}>
                  <Text>{datum.time}</Text>
                </Box>
              </Box>
            );
          }}
        </List>
      </Box>
    </CardBody>
  </Panel>
);

NotificationsCard.propTypes = {
  narrow: PropTypes.bool,
};

const MonthlyChargesCard = () => (
  <Panel gap="xxsmall">
    <PanelHeader title="Monthly charges" />
    <CardBody pad="none" gap="xsmall">
      <Box
        direction="row"
        gap="3xsmall"
        role="img"
        a11yTitle="Stacked bar chart of monthly storage, compute, and networking charges from January to September, from $0K to $150K"
      >
        <Box height="small" justify="between" align="end" flex={false}>
          <Text color="text-weak">$150K</Text>
          <Text color="text-weak">$0K</Text>
        </Box>
        <Box flex>
          <Box height="small">
            <Stack fill>
              <Box fill justify="between">
                {[0, 1, 2, 3, 4].map(line => (
                  <Box
                    key={line}
                    border={{ side: 'top', color: 'border-weak' }}
                  />
                ))}
              </Box>
              <Box fill direction="row" justify="around" align="center">
                {monthlyCharges.map((month, index) => (
                  <Meter
                    key={`month-${index + 1}`}
                    a11yTitle=""
                    type="bar"
                    direction="vertical"
                    size="small"
                    thickness="xsmall"
                    max={150}
                    background="background-contrast"
                    values={[
                      { value: month.storage, color: 'graph-0' },
                      { value: month.compute, color: 'graph-1' },
                      { value: month.networking, color: 'graph-2' },
                    ]}
                  />
                ))}
              </Box>
            </Stack>
          </Box>
          <Box direction="row" justify="between" pad={{ horizontal: 'medium' }}>
            <Text color="text-weak">Jan</Text>
            <Text color="text-weak">Sept</Text>
          </Box>
        </Box>
      </Box>
      <Box direction="row" gap="medium" justify="center" wrap>
        <LegendItem color="graph-0" label="Storage" />
        <LegendItem color="graph-1" label="Compute" />
        <LegendItem color="graph-2" label="Networking" />
      </Box>
    </CardBody>
  </Panel>
);

const ExpiringSubscriptionsCard = () => (
  <Panel gap="xxsmall">
    <PanelHeader title="Expiring subscriptions" />
    <CardBody pad="none">
      <List
        data={expiringSubscriptions}
        defaultItemProps={{
          border: { side: 'bottom', color: 'border-weak' },
          pad: 'xsmall',
        }}
        itemProps={{
          [expiringSubscriptions.length - 1]: { border: { size: 'none' } },
        }}
      >
        {datum => (
          <Box direction="row" gap="xxsmall" align="start">
            <Box flex={false} pad={{ top: '4xsmall' }}>
              <StatusCritical color="icon-critical" aria-hidden="true" />
            </Box>
            <Box>
              <Text weight={500} color="text-strong">
                {datum.name}
              </Text>
              <Text>Expired {datum.date}</Text>
            </Box>
          </Box>
        )}
      </List>
    </CardBody>
  </Panel>
);

const AppHeader = () => {
  const { dark } = useContext(ThemeContext);
  const size = useContext(ResponsiveContext);
  const compact = ['xsmall', 'small'].includes(size);
  const logoSrc = `/hpe-grnlk-${dark ? 'rev' : 'pos'}-rgb.svg`;

  return (
    <Header
      background="background-front"
      border={{ side: 'bottom', color: 'border-weak' }}
      pad={{ horizontal: compact ? 'medium' : 'xlarge', vertical: 'small' }}
      gap="xsmall"
    >
      <Box direction="row" align="center" gap="medium" flex>
        <Button size="small" icon={<Menu />} a11yTitle="Open navigation menu" />
        <Box height="24px" width="93px" flex={false}>
          <Image src={logoSrc} fit="contain" alt="HPE GreenLake" />
        </Box>
        {!compact ? (
          <>
            <Button
              size="small"
              label="Workspace name"
              icon={<Down aria-hidden="true" />}
              reverse
            />
            <Box flex width={{ min: 'xsmall', max: 'medium' }}>
              <TextInput
                icon={<Search aria-hidden="true" />}
                placeholder="Search"
                a11yTitle="Search"
              />
            </Box>
          </>
        ) : undefined}
      </Box>
      <Box direction="row" align="center" gap="3xsmall">
        <Button size="small" icon={<AIGenFill />} a11yTitle="Copilot" />
        <Button
          size="small"
          icon={<NotificationIcon />}
          a11yTitle="Notifications"
        />
        <Button size="small" icon={<Help />} a11yTitle="Help and support" />
        <Button
          size="small"
          icon={<Catalog />}
          a11yTitle="Help for this page"
        />
        <Button size="small" icon={<User />} a11yTitle="User account" />
      </Box>
    </Header>
  );
};

const HomeContent = () => {
  const size = useContext(ResponsiveContext);
  const wide = ['large', 'xlarge'].includes(size);
  const narrow = ['xsmall', 'small'].includes(size);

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
      columns={wide ? ['flex', 'medium'] : ['auto']}
      rows={wide ? ['auto', 'auto'] : ['auto', 'auto', 'auto']}
      areas={areas}
      gap={{ row: 'large', column: 'xxlarge' }}
    >
      <Box gridArea="header">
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
      <Box gridArea="main" gap="large">
        <GetStarted columns={size === 'xsmall' ? ['auto'] : ['flex', 'flex']} />
        <Grid
          columns={narrow ? ['auto'] : ['flex', 'flex', 'flex']}
          gap="small"
        >
          <BillingCard />
          <DeviceCard />
          <SustainabilityCard />
        </Grid>
        <RecentServices narrow={narrow} />
        <Box gap="small">
          <Grid columns={narrow ? ['auto'] : ['medium', 'flex']} gap="small">
            <UsersCard />
            <NotificationsCard narrow={narrow} />
          </Grid>
          <Grid columns={narrow ? ['auto'] : ['flex', 'flex']} gap="small">
            <MonthlyChargesCard />
            <ExpiringSubscriptionsCard />
          </Grid>
        </Box>
      </Box>
      <Box gridArea="side">
        <SidePanel wide={wide} />
      </Box>
    </Grid>
  );
};

const Example = () => (
  <>
    <AppHeader />
    <Main>
      <Page background="background-back" pad={{ vertical: 'xlarge' }}>
        <PageContent responsive="container">
          <HomeContent />
        </PageContent>
      </Page>
    </Main>
  </>
);

export default Example;
