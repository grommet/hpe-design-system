// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { useContext } from 'react';
import PropTypes from 'prop-types';
import { ThemeContext } from 'styled-components';
import {
  Anchor,
  Box,
  Button,
  Card,
  DataChart,
  Grid,
  Heading,
  Image,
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
  Map as MapIcon,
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
import sustainability from '../mockData/sustainability.json';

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
    service: 'Compute',
    date: 'Mar 2nd, 2025',
  },
  {
    name: 'Aruba Central cordelia',
    service: 'Management & Governance',
    date: 'Mar 30th, 2025',
  },
  {
    name: 'HCIPOC',
    service: 'Management & Governance',
    date: 'Feb 16th, 2025',
  },
  { name: 'Data Services', service: 'Storage', date: 'Jan 12th, 2025' },
  {
    name: 'Wellness Dashboard',
    service: 'Management & Governance',
    date: 'Jan 2nd, 2025',
  },
];

const statusIcons = {
  critical: <StatusCritical color="icon-critical" />,
  warning: <StatusWarning color="icon-warning" />,
  ok: <StatusGood color="icon-ok" />,
  info: <StatusInfo color="icon-info" />,
};

const statusTiles = [
  { status: 'critical', value: '3', label: 'Critical' },
  { status: 'warning', value: '2', label: 'Warning' },
  { status: 'ok', value: '86', label: 'Ok' },
  { status: 'info', value: '17', label: 'Information' },
];

const recents = [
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

const expiring = [
  { name: 'Aruba NetInsight 90 Day Eval Subscription', date: 'Mar 24th, 2026' },
  {
    name: 'Backup and Recovery 90 Day Eval Subscription',
    date: 'Mar 30th, 2026',
  },
  { name: 'Block Storage 90 Day Eval Subscription', date: 'Apr 15th, 2026' },
];

// Segment heights in px, bottom to top: storage, compute, networking.
const monthlyCharges = [
  [38, 38, 24],
  [122, 38, 24],
  [38, 38, 61],
  [38, 110, 24],
  [67, 38, 40],
  [38, 38, 90],
  [38, 19, 24],
  [106, 38, 24],
  [38, 99, 24],
];

const chartColors = ['graph-0', 'graph-1', 'graph-2'];

const segmentBorder = [
  { side: 'top', color: 'background-front', size: '3px' },
  { side: 'bottom', color: 'background-front', size: '3px' },
];

const Divider = () => (
  <Box flex={false} border={{ side: 'bottom', color: 'border-weak' }} />
);

const GlobalHeader = ({ compact, size }) => {
  const { dark } = useContext(ThemeContext);
  const logoSrc = `/hpe-grnlk-${dark ? 'rev' : 'pos'}-rgb.svg`;
  let horizontalPad = 'xlarge';
  if (['xsmall', 'small'].includes(size)) horizontalPad = 'small';
  else if (size === 'medium') horizontalPad = 'medium';

  return (
    <Box
      as="header"
      flex={false}
      direction="row"
      align="center"
      gap="xsmall"
      height="60px"
      background="background-front"
      border={{ side: 'bottom', color: 'border-weak' }}
      pad={{ horizontal: horizontalPad }}
    >
      <Box direction="row" align="center" gap="medium" flex>
        <Button icon={<Menu />} size="small" a11yTitle="Menu" />
        <Box flex={false} width="93px" height="24px">
          <Image src={logoSrc} fit="contain" alt="HPE GreenLake" />
        </Box>
        <Button
          size="small"
          label="Workspace name"
          icon={<Down />}
          reverse
        />
        {!compact && (
          <Box flex width={{ min: '3xsmall', max: 'medium' }}>
            <TextInput
              icon={<Search />}
              placeholder="Search"
              a11yTitle="Search"
            />
          </Box>
        )}
      </Box>
      <Box flex={false} direction="row" align="center" gap="3xsmall">
        <Button
          icon={<AIGenFill color="icon-primary" />}
          size="small"
          a11yTitle="AI assistant"
        />
        <Button
          icon={<NotificationIcon />}
          size="small"
          a11yTitle="Notifications"
        />
        <Button icon={<Help />} size="small" a11yTitle="Help and support" />
        <Button
          icon={<Catalog />}
          size="small"
          a11yTitle="Help for this page"
        />
        <Button icon={<User />} size="small" a11yTitle="User" />
      </Box>
    </Box>
  );
};

GlobalHeader.propTypes = {
  compact: PropTypes.bool,
  size: PropTypes.string,
};

const DashboardCard = ({
  title,
  subtitle,
  icon,
  contentGap = 'medium',
  children,
  ...rest
}) => (
  <Card pad="medium" gap={contentGap} {...rest}>
    <Box direction="row" align="start" gap="xsmall" flex={false}>
      {icon && (
        <Box flex={false} pad={{ top: 'xxsmall' }}>
          {icon}
        </Box>
      )}
      <Box flex gap="3xsmall">
        <Heading level={2} margin="none">
          {title}
        </Heading>
        {subtitle && <Text>{subtitle}</Text>}
      </Box>
      <Button icon={<LinkNext />} a11yTitle={`Go to ${title}`} />
    </Box>
    {children}
  </Card>
);

DashboardCard.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  icon: PropTypes.element,
  contentGap: PropTypes.string,
  children: PropTypes.node,
};

const LegendItem = ({ color, label, value }) => (
  <Box direction="row" align="start" gap="small">
    <Box direction="row" align="start" gap="3xsmall" flex>
      <Box flex={false} height="20px" justify="center">
        <Box
          flex={false}
          width="14px"
          height="14px"
          round="xxsmall"
          background={color}
        />
      </Box>
      <Text size="small">{label}</Text>
    </Box>
    {value && (
      <Text size="small" weight={500}>
        {value}
      </Text>
    )}
  </Box>
);

LegendItem.propTypes = {
  color: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.string,
};

const DonutChart = ({ a11yTitle, total, totalLabel, segments }) => (
  <Stack anchor="center">
    <Meter
      type="circle"
      size="xsmall"
      thickness="large"
      a11yTitle={a11yTitle}
      values={segments}
    />
    <Box align="center">
      <Text size="xxlarge" weight={500} color="text-strong">
        {total}
      </Text>
      <Text>{totalLabel}</Text>
    </Box>
  </Stack>
);

DonutChart.propTypes = {
  a11yTitle: PropTypes.string,
  total: PropTypes.string.isRequired,
  totalLabel: PropTypes.string.isRequired,
  segments: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.number,
      color: PropTypes.string,
      label: PropTypes.string,
    }),
  ).isRequired,
};

const Metric = ({ label, value, unit, large }) => (
  <Box gap="4xsmall">
    <Text size="small">{label}</Text>
    {large ? (
      <Text size="xxlarge" weight={500} color="text-strong">
        {value}
      </Text>
    ) : (
      <Box direction="row" align="baseline" gap="3xsmall">
        <Text size="xlarge" weight={600}>
          {value}
        </Text>
        <Text size="small">{unit}</Text>
      </Box>
    )}
  </Box>
);

Metric.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  unit: PropTypes.string,
  large: PropTypes.bool,
};

const SustainabilityMetric = ({ label, value, unit, property, color }) => (
  <Box direction="row" align="center" gap="small" flex>
    <Box flex>
      <Metric label={label} value={value} unit={unit} />
    </Box>
    <Box flex>
      <DataChart
        a11yTitle={`${label} trend`}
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
        size={{ height: '4xsmall' }}
      />
    </Box>
  </Box>
);

SustainabilityMetric.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  unit: PropTypes.string.isRequired,
  property: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
};

const ListLink = ({ title, description, external }) => (
  <Button plain href="#">
    <Box pad="xsmall" direction="row" align="center" gap="xsmall">
      <Box flex>
        <Text size="large" weight={500} color="text-strong">
          {title}
        </Text>
        <Text>{description}</Text>
      </Box>
      <Box flex={false} alignSelf="start" pad={{ top: '3xsmall' }}>
        {external ? <NewWindow /> : <LinkNext />}
      </Box>
    </Box>
  </Button>
);

ListLink.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  external: PropTypes.bool,
};

const RecentServiceRow = ({ item, last, wide }) => {
  const border = last ? undefined : { side: 'bottom', color: 'border-weak' };
  const launch = (
    <Button secondary label="Launch" a11yTitle={`Launch ${item.name}`} />
  );
  return wide ? (
    <Grid
      columns={['2fr', '2fr', '1fr', 'auto']}
      gap="medium"
      align="center"
      pad="xsmall"
      border={border}
    >
      <Text weight={500} color="text-strong">
        {item.name}
      </Text>
      <Text>{item.service}</Text>
      <Text>{item.date}</Text>
      {launch}
    </Grid>
  ) : (
    <Box
      direction="row"
      align="center"
      justify="between"
      gap="medium"
      pad="xsmall"
      border={border}
    >
      <Box>
        <Text weight={500} color="text-strong">
          {item.name}
        </Text>
        <Text>{item.service}</Text>
        <Text>{item.date}</Text>
      </Box>
      {launch}
    </Box>
  );
};

RecentServiceRow.propTypes = {
  item: PropTypes.shape({
    name: PropTypes.string,
    service: PropTypes.string,
    date: PropTypes.string,
  }).isRequired,
  last: PropTypes.bool,
  wide: PropTypes.bool,
};

const MonthlyChart = () => (
  <Grid columns={['auto', 'flex']} gap={{ column: '3xsmall' }}>
    <Box height="xsmall" justify="between" align="end">
      <Text color="text-weak">$150K</Text>
      <Text color="text-weak">$0K</Text>
    </Box>
    <Box height="xsmall">
      <Stack fill>
        <Box fill justify="between">
          {[0, 1, 2, 3, 4].map(line => (
            <Box
              key={line}
              flex={false}
              border={{ side: 'bottom', color: 'border-weak' }}
            />
          ))}
        </Box>
        <Box
          fill
          direction="row"
          justify="between"
          pad={{ horizontal: 'medium' }}
        >
          {monthlyCharges.map((heights, bar) => (
            <Box
              key={bar}
              flex={false}
              width="9px"
              height="100%"
              justify="end"
              overflow="hidden"
              background="background-contrast"
            >
              {[...heights].reverse().map((height, segment) => (
                <Box
                  key={segment}
                  flex={false}
                  height={`${height}px`}
                  background={chartColors[2 - segment]}
                  border={segment === 0 ? undefined : segmentBorder}
                />
              ))}
            </Box>
          ))}
        </Box>
      </Stack>
    </Box>
    <Box />
    <Box gap="xxsmall" margin={{ top: '3xsmall' }}>
      <Box direction="row" justify="between" pad={{ horizontal: 'medium' }}>
        <Text color="text-weak">Jan</Text>
        <Text color="text-weak">Sept</Text>
      </Box>
      <Box direction="row" wrap gap={{ row: 'xxsmall', column: 'large' }}>
        <LegendItem color="graph-0" label="Storage" />
        <LegendItem color="graph-1" label="Compute" />
        <LegendItem color="graph-2" label="Networking" />
      </Box>
    </Box>
  </Grid>
);

const Example = () => {
  const size = useContext(ResponsiveContext);
  const small = ['xsmall', 'small'].includes(size);
  const stacked = size !== 'xlarge';
  const wideMain = ['xlarge', 'large'].includes(size);
  const mediumUp = !small;

  const areas = [
    { name: 'header', start: [0, 0], end: [0, 0] },
    { name: 'main', start: [0, 1], end: [0, 1] },
    { name: 'side', start: stacked ? [0, 2] : [1, 1], end: stacked ? [0, 2] : [1, 1] },
  ];

  return (
    <Box background="background-back" height={{ min: '100vh' }}>
      <GlobalHeader compact={small} size={size} />
      <Page pad={{ bottom: '3xlarge' }}>
        <PageContent>
          <Grid
            areas={areas}
            columns={stacked ? ['auto'] : ['flex', '420px']}
            rows={['auto']}
            gap={{ row: 'large', column: 'xxlarge' }}
            margin={{ bottom: 'xlarge' }}
          >
            <Box gridArea="header">
              <PageHeader
                title="Home"
                pad={{ top: 'xlarge' }}
                actions={
                  <Button
                    secondary
                    label="Customize"
                    icon={<Configure />}
                    reverse
                  />
                }
              />
            </Box>
            <Box gridArea="main" gap="large">
              <Grid
                columns={mediumUp ? ['flex', 'flex'] : ['auto']}
                gap="small"
              >
                <DashboardCard
                  title="Find services"
                  subtitle="Discover and launch services."
                  icon={<Apps size="large" />}
                />
                <DashboardCard
                  title="Manage workspace"
                  subtitle="Configure users, access, and more."
                  icon={<UserAdd size="large" />}
                />
              </Grid>
              <Grid
                columns={wideMain ? ['flex', 'flex', 'flex'] : ['auto']}
                gap="small"
              >
                <DashboardCard title="Billing" subtitle="August 1-10, 2023">
                  <Box flex justify="between" gap="medium">
                    <Box gap="medium">
                      <Metric label="Month-to-date" value="$618.18" large />
                      <Metric
                        label="End-of-month (forecasted)"
                        value="$780.56"
                        large
                      />
                    </Box>
                    <Notification
                      status="warning"
                      message={
                        <>
                          Your costs have increased by 14% this month. Avoid
                          surprises with a <Anchor href="#" label="budget alert" />
                          .
                        </>
                      }
                    />
                  </Box>
                </DashboardCard>
                <DashboardCard title="Device">
                  <Box align="center" gap="large">
                    <DonutChart
                      a11yTitle="Device distribution"
                      total="347"
                      totalLabel="Total devices"
                      segments={[
                        {
                          value: 10,
                          color: 'graph-0',
                          label: 'Require assignments',
                        },
                        {
                          value: 30,
                          color: 'graph-1',
                          label: 'Require subscriptions',
                        },
                        {
                          value: 60,
                          color: 'graph-2',
                          label: 'Assigned and subscribed',
                        },
                      ]}
                    />
                    <Box gap="xxsmall" fill="horizontal">
                      <LegendItem
                        color="graph-0"
                        label="Require assignments"
                        value="10% (20 TiB)"
                      />
                      <LegendItem
                        color="graph-1"
                        label="Require subscriptions"
                        value="30% (20 TiB)"
                      />
                      <LegendItem
                        color="graph-2"
                        label="Assigned and subscribed"
                        value="60% (20 TiB)"
                      />
                    </Box>
                  </Box>
                </DashboardCard>
                <DashboardCard title="Sustainability overview">
                  <Box flex gap="xsmall">
                    <SustainabilityMetric
                      label="Carbon emissions"
                      value="132,000"
                      unit="MTC02e"
                      property="emissions"
                      color="graph-0"
                    />
                    <SustainabilityMetric
                      label="Energy consumption"
                      value="325,000"
                      unit="kWh"
                      property="energy"
                      color="graph-1"
                    />
                    <SustainabilityMetric
                      label="Energy cost"
                      value="48,750"
                      unit="USD"
                      property="cost"
                      color="graph-2"
                    />
                  </Box>
                </DashboardCard>
              </Grid>
              <Box
                as="section"
                background="background-front"
                round="xlarge"
                pad="medium"
                gap="medium"
              >
                <Box direction="row" align="center" gap="xsmall">
                  <Box flex>
                    <Heading level={2} margin="none">
                      Recent services
                    </Heading>
                  </Box>
                  <Button icon={<GridIcon />} a11yTitle="Services grid view" />
                  <Anchor href="#" label="My services" />
                </Box>
                <Box>
                  {recentServices.map((item, index) => (
                    <RecentServiceRow
                      key={item.name}
                      item={item}
                      wide={mediumUp}
                      last={index === recentServices.length - 1}
                    />
                  ))}
                </Box>
              </Box>
              <Box gap="small">
                <Grid
                  columns={wideMain ? ['5fr', '7fr'] : ['auto']}
                  gap="small"
                >
                  <DashboardCard title="Users">
                    <Box flex justify="between" gap="medium">
                      <Box align="center" gap="large">
                        <DonutChart
                          a11yTitle="User distribution"
                          total="1345"
                          totalLabel="Total users"
                          segments={[
                            {
                              value: 60,
                              color: 'graph-0',
                              label: 'Assigned and subscribed',
                            },
                            {
                              value: 30,
                              color: 'graph-1',
                              label: 'Inactive',
                            },
                            {
                              value: 10,
                              color: 'graph-2',
                              label: 'Unverified',
                            },
                          ]}
                        />
                        <Box gap="xxsmall" fill="horizontal">
                          <LegendItem
                            color="graph-0"
                            label="Assigned and subscribed"
                            value="60% (20 TiB)"
                          />
                          <LegendItem
                            color="graph-1"
                            label="Inactive"
                            value="30% (20 TiB)"
                          />
                          <LegendItem
                            color="graph-2"
                            label="Unverified"
                            value="10% (20 TiB)"
                          />
                        </Box>
                      </Box>
                      <Notification
                        status="warning"
                        message="19 unverified users to be removed."
                      />
                    </Box>
                  </DashboardCard>
                  <DashboardCard title="Notifications" contentGap="xxsmall">
                    <Box gap="medium">
                      <Grid
                        columns={
                          small
                            ? ['flex', 'flex']
                            : ['flex', 'flex', 'flex', 'flex']
                        }
                        gap={{ row: 'medium', column: 'xxsmall' }}
                      >
                        {statusTiles.map(({ status, value, label }) => (
                          <Box
                            key={status}
                            alignSelf="start"
                            width={{ max: 'xxsmall' }}
                            pad="xsmall"
                            round="small"
                            gap="3xsmall"
                            background={`background-${status}`}
                          >
                            {statusIcons[status]}
                            <Box direction="row" gap="3xsmall">
                              <Text size="small" weight={500}>
                                {value}
                              </Text>
                              <Text size="small">{label}</Text>
                            </Box>
                          </Box>
                        ))}
                      </Grid>
                      <Box>
                        <Heading level={3} margin="none">
                          Recents
                        </Heading>
                        {recents.map((item, index) => (
                          <Box
                            key={index}
                            direction="row"
                            align="center"
                            gap="3xsmall"
                            pad="xsmall"
                            border={
                              index === recents.length - 1
                                ? undefined
                                : { side: 'bottom', color: 'border-weak' }
                            }
                          >
                            <Box
                              direction="row"
                              align="center"
                              gap="4xsmall"
                              flex
                            >
                              <Box
                                flex={false}
                                direction="row"
                                align="center"
                                gap="xsmall"
                              >
                                {statusIcons[item.status]}
                                <Text weight={500} color="text-strong">
                                  {item.service}
                                </Text>
                              </Box>
                              <Text truncate>{item.message}</Text>
                            </Box>
                            <Text>{item.time}</Text>
                          </Box>
                        ))}
                      </Box>
                    </Box>
                  </DashboardCard>
                </Grid>
                <Grid
                  columns={wideMain ? ['flex', 'flex'] : ['auto']}
                  gap="small"
                >
                  <DashboardCard title="Monthly charges" contentGap="xxsmall">
                    <MonthlyChart />
                  </DashboardCard>
                  <DashboardCard
                    title="Expiring subscriptions"
                    contentGap="xxsmall"
                  >
                    <Box>
                      {expiring.map((item, index) => (
                        <Box
                          key={item.name}
                          direction="row"
                          align="start"
                          gap="xsmall"
                          pad="xsmall"
                          border={
                            index === expiring.length - 1
                              ? undefined
                              : { side: 'bottom', color: 'border-weak' }
                          }
                        >
                          <StatusCritical color="icon-critical" />
                          <Box>
                            <Text weight={500} color="text-strong">
                              {item.name}
                            </Text>
                            <Box direction="row" gap="3xsmall" wrap>
                              <Text>Expired</Text>
                              <Text>{item.date}</Text>
                            </Box>
                          </Box>
                        </Box>
                      ))}
                    </Box>
                  </DashboardCard>
                </Grid>
              </Box>
            </Box>
            <Box
              gridArea="side"
              alignSelf="start"
              background="background-front"
              round="xlarge"
              pad={small ? 'medium' : 'xlarge'}
              gap="xlarge"
            >
              <Box gap="xsmall">
                <Box direction="row" align="start" justify="between">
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
                      align="start"
                    >
                      <Anchor href="#" icon={icon} label={label} />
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
                    <ListLink key={item.title} {...item} />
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
                    <ListLink key={item.title} {...item} />
                  ))}
                </Box>
              </Box>
            </Box>
          </Grid>
        </PageContent>
      </Page>
    </Box>
  );
};

export default Example;
