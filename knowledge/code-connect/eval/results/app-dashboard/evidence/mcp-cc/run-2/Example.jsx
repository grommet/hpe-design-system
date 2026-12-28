// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { Fragment, useContext } from 'react';
import PropTypes from 'prop-types';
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
  StatusWarning,
  User,
  UserAdd,
} from '@hpe-design/icons-grommet';
import { DashboardCard, Metric, NotificationMetric } from '../components';
import ContentPane from '../components/ContentPane';
import { BackgroundContext } from '../contexts';

const backgroundContextValue = { backgroundBack: true };

const currencyOptions = {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
};

const toSeries = values => values.map((value, month) => ({ month, value }));

const sustainability = [
  {
    label: 'Carbon emissions',
    unit: 'MTCO2e',
    value: 132000,
    color: 'graph-0',
    data: toSeries([140, 120, 150, 135, 130, 160, 175, 215, 260, 310, 350, 480]),
  },
  {
    label: 'Energy consumption',
    unit: 'kWh',
    value: 325000,
    color: 'graph-1',
    data: toSeries([110, 130, 100, 120, 115, 135, 150, 190, 240, 280, 330, 450]),
  },
  {
    label: 'Energy cost',
    unit: 'USD',
    value: 48750,
    color: 'graph-2',
    data: toSeries([90, 110, 95, 125, 100, 120, 140, 170, 210, 260, 300, 430]),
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
    message: 'We are experiencing an issue with the storage array',
    time: 'now; a min ago',
  },
  {
    status: 'critical',
    service: 'Networking',
    message: 'Critical fan faults and system shutdown',
    time: '7 minutes ago',
  },
  {
    status: 'critical',
    service: 'Networking',
    message: 'Critical fan faults and system shutdown',
    time: 'yesterday',
  },
  {
    status: 'warning',
    service: 'Compute',
    message: 'HPE Apollo 2000 Gen 10 Plus - Fan faults detected',
    time: 'Wed, 3 May 2023',
  },
  {
    status: 'critical',
    service: 'Networking',
    message: 'Critical fan faults and system shutdown',
    time: 'Mon, 1 May 2023',
  },
];

const notificationIcons = {
  warning: <StatusWarning color="icon-warning" />,
  critical: <StatusCritical color="icon-critical" />,
};

const monthlyCharges = [
  { month: 'Jan', storage: 26000, compute: 26000, networking: 20000 },
  { month: 'Feb', storage: 97000, compute: 25000, networking: 20000 },
  { month: 'Mar', storage: 26000, compute: 27000, networking: 51000 },
  { month: 'Apr', storage: 26000, compute: 87000, networking: 19000 },
  { month: 'May', storage: 51000, compute: 26000, networking: 33000 },
  { month: 'Jun', storage: 26000, compute: 27000, networking: 75000 },
  { month: 'Jul', storage: 26000, compute: 11000, networking: 20000 },
  { month: 'Aug', storage: 83000, compute: 27000, networking: 19000 },
  { month: 'Sept', storage: 26000, compute: 77000, networking: 20000 },
];

const expiringSubscriptions = [
  { name: 'Aruba NetInsight 90 Day Eval Subscription', date: 'Mar 24th, 2026' },
  {
    name: 'Backup and Recovery 90 Day Eval Subscription',
    date: 'Mar 30th, 2026',
  },
  { name: 'Block Storage 90 Day Eval Subscription', date: 'Apr 15th, 2026' },
];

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

const Swatch = ({ color }) => (
  <Box
    flex={false}
    width="14px"
    height="14px"
    margin={{ top: '3px' }}
    round="xxsmall"
    background={color}
  />
);

Swatch.propTypes = { color: PropTypes.string.isRequired };

const LegendRow = ({ color, label, value }) => (
  <Box direction="row" justify="between" align="start" gap="small">
    <Box direction="row" gap="xsmall" flex>
      <Swatch color={color} />
      <Text size="small">{label}</Text>
    </Box>
    {value && (
      <Text size="small" weight={500} textAlign="end">
        {value}
      </Text>
    )}
  </Box>
);

LegendRow.propTypes = {
  color: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.string,
};

const DonutChart = ({ a11yTitle, total, totalLabel, values }) => (
  <Stack anchor="center" alignSelf="center">
    <Meter
      a11yTitle={a11yTitle}
      type="circle"
      values={values}
      size="small"
      thickness="medium"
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
  a11yTitle: PropTypes.string.isRequired,
  total: PropTypes.number.isRequired,
  totalLabel: PropTypes.string.isRequired,
  values: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
};

const ResourceLink = ({ title, description, external }) => {
  const Icon = external ? NewWindow : LinkNext;
  return (
    <Button
      plain
      href="#"
      a11yTitle={external ? `${title} (opens in a new window)` : title}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      <Box
        direction="row"
        justify="between"
        align="start"
        gap="small"
        pad={{ horizontal: 'xsmall' }}
      >
        <Box>
          <Heading level={3} margin="none">
            {title}
          </Heading>
          <Text size="small">{description}</Text>
        </Box>
        <Box flex={false}>
          <Icon color="icon-default" />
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

const Divider = () => <Box border={{ side: 'bottom', color: 'border-weak' }} />;

const lastItemNoBorder = data => ({
  [data.length - 1]: { border: { side: 'bottom', color: 'transparent' } },
});

const AppHeader = () => {
  const breakpoint = useContext(ResponsiveContext);
  const narrow = ['xsmall', 'small'].includes(breakpoint);

  return (
    <Box
      as="header"
      direction="row"
      align="center"
      justify="between"
      gap="small"
      background="background-front"
      border={{ side: 'bottom', color: 'border-weak' }}
      pad={{ horizontal: narrow ? 'small' : 'xlarge', vertical: 'small' }}
    >
      <Box direction="row" align="center" gap="medium" flex>
        <Button icon={<MenuIcon />} a11yTitle="Menu" />
        <Box height="24px" width="93px" flex={false}>
          <Image
            src="/hpe-grnlk-pos-rgb.svg"
            fit="contain"
            alt="HPE GreenLake"
          />
        </Box>
        {!narrow && (
          <>
            <Menu
              label="Workspace name"
              items={[{ label: 'Workspace name' }]}
              dropProps={{ align: { top: 'bottom', left: 'left' } }}
            />
            <Box width={{ max: 'medium' }} flex>
              <TextInput
                icon={<Search />}
                placeholder="Search"
                a11yTitle="Search"
              />
            </Box>
          </>
        )}
      </Box>
      <Box direction="row" gap="xxsmall" flex={false}>
        <Button icon={<AIGenFill color="brand" />} a11yTitle="AI assistant" />
        <Button icon={<NotificationIcon />} a11yTitle="Notifications" />
        <Button icon={<Help />} a11yTitle="Help and support" />
        <Button icon={<Catalog />} a11yTitle="Help for this page" />
        <Button icon={<User />} a11yTitle="User" />
      </Box>
    </Box>
  );
};

const HomeContent = () => {
  const size = useContext(ResponsiveContext);
  const wide = size === 'xlarge';
  const sidePanel = ['xlarge', 'large', 'medium'].includes(size);
  const narrow = ['xsmall', 'small'].includes(size);

  return (
    <Grid columns={sidePanel ? ['flex', 'medium'] : ['auto']} gap="large">
      <Box gap="medium">
        <PageHeader
          title="Home"
          actions={
            <Button label="Customize" icon={<Configure />} reverse secondary />
          }
          pad="none"
        />
        <Box gap="large">
          <Grid columns={{ count: 'fit', size: 'small' }} gap="medium">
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

          <Grid columns={{ count: 'fit', size: 'small' }} gap="medium">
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
              <Box gap="medium">
                <DonutChart
                  a11yTitle="Devices by assignment and subscription status"
                  total={347}
                  totalLabel="Total devices"
                  values={[
                    { value: 10, color: 'graph-0' },
                    { value: 30, color: 'graph-1' },
                    { value: 60, color: 'graph-2' },
                  ]}
                />
                <Box gap="xsmall">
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
            <DashboardCard title="Sustainability overview" level={2}>
              <Grid
                columns={[['xsmall', 'small'], 'flex']}
                gap={{ column: 'medium', row: 'small' }}
                align="center"
              >
                {sustainability.map(({ label, unit, value, color, data }) => (
                  <Fragment key={label}>
                    <Metric
                      label={label}
                      unit={unit}
                      value={value}
                      size="small"
                    />
                    <DataChart
                      data={data}
                      series={['month', 'value']}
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
                <Button icon={<GridIcon />} a11yTitle="Change view" />
                <Anchor href="#" label="My services" />
              </Box>
            }
          >
            <List
              data={recentServices}
              defaultItemProps={{
                border: { color: 'border-weak', side: 'bottom' },
                pad: { vertical: 'small', horizontal: 'none' },
              }}
              itemProps={lastItemNoBorder(recentServices)}
            >
              {datum =>
                narrow ? (
                  <Box
                    direction="row"
                    justify="between"
                    align="center"
                    gap="small"
                  >
                    <Box>
                      <Text weight={500} color="text-strong">
                        {datum.name}
                      </Text>
                      <Text size="small">{datum.category}</Text>
                      <Text size="small">{datum.date}</Text>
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

          <Grid columns={wide ? ['medium', 'flex'] : ['auto']} gap="medium">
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
                <DonutChart
                  a11yTitle="Users by status"
                  total={1345}
                  totalLabel="Total users"
                  values={[
                    { value: 60, color: 'graph-0' },
                    { value: 30, color: 'graph-1' },
                    { value: 10, color: 'graph-2' },
                  ]}
                />
                <Box gap="xsmall">
                  <LegendRow
                    color="graph-0"
                    label="Assigned and subscribed"
                    value="60% (20 TiB)"
                  />
                  <LegendRow
                    color="graph-1"
                    label="Inactive"
                    value="30% (20 TiB)"
                  />
                  <LegendRow
                    color="graph-2"
                    label="Unverified"
                    value="10% (20 TiB)"
                  />
                </Box>
              </Box>
            </DashboardCard>
            <DashboardCard title="Notifications" level={2}>
              <Box gap="medium">
                <Grid columns={{ count: 'fit', size: 'xsmall' }} gap="xsmall">
                  <NotificationMetric status="critical" value={3} />
                  <NotificationMetric status="warning" value={2} />
                  <NotificationMetric status="ok" value={86} />
                  <NotificationMetric status="info" value={17} />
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
                    itemProps={lastItemNoBorder(recentNotifications)}
                  >
                    {datum => (
                      <Box
                        direction="row"
                        justify="between"
                        align="center"
                        gap="medium"
                      >
                        <Box direction="row" gap="small" flex>
                          {notificationIcons[datum.status]}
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
          </Grid>

          <Grid columns={wide ? ['flex', 'flex'] : ['auto']} gap="medium">
            <DashboardCard title="Monthly charges" level={2}>
              <Box gap="small">
                <Box direction="row" gap="small">
                  <Box height="small" justify="between" flex={false}>
                    <Text size="small">$150K</Text>
                    <Text size="small">$0K</Text>
                  </Box>
                  <Box flex>
                    <Stack fill="horizontal">
                      <Box height="small" justify="between" fill="horizontal">
                        {[0, 1, 2].map(line => (
                          <Box
                            key={line}
                            flex={false}
                            border={{ side: 'top', color: 'border-weak' }}
                          />
                        ))}
                      </Box>
                      <Box
                        direction="row"
                        justify="between"
                        height="small"
                        fill="horizontal"
                        pad={{ horizontal: 'xsmall' }}
                      >
                        {monthlyCharges.map(
                          ({ month, storage, compute, networking }) => (
                            <Meter
                              key={month}
                              a11yTitle={`${month} charges`}
                              type="bar"
                              direction="vertical"
                              size="small"
                              thickness="xsmall"
                              max={150000}
                              values={[
                                { value: storage, color: 'graph-0' },
                                { value: compute, color: 'graph-1' },
                                { value: networking, color: 'graph-2' },
                              ]}
                            />
                          ),
                        )}
                      </Box>
                    </Stack>
                    <Box
                      direction="row"
                      justify="between"
                      pad={{ horizontal: 'xsmall' }}
                    >
                      <Text size="small">Jan</Text>
                      <Text size="small">Sept</Text>
                    </Box>
                  </Box>
                </Box>
                <Box direction="row" gap="medium" justify="center" wrap>
                  <LegendRow color="graph-0" label="Storage" />
                  <LegendRow color="graph-1" label="Compute" />
                  <LegendRow color="graph-2" label="Networking" />
                </Box>
              </Box>
            </DashboardCard>
            <DashboardCard title="Expiring subscriptions" level={2}>
              <List
                data={expiringSubscriptions}
                defaultItemProps={{
                  border: { side: 'bottom', color: 'border-weak' },
                  pad: { vertical: 'xsmall' },
                }}
                itemProps={lastItemNoBorder(expiringSubscriptions)}
              >
                {datum => (
                  <Box direction="row" gap="xsmall" align="start">
                    <StatusCritical color="icon-critical" />
                    <Box>
                      <Text weight={500} color="text-strong">
                        {datum.name}
                      </Text>
                      <Text>{`Expired ${datum.date}`}</Text>
                    </Box>
                  </Box>
                )}
              </List>
            </DashboardCard>
          </Grid>
        </Box>
      </Box>

      <ContentPane
        alignSelf="start"
        pad={narrow ? 'medium' : 'xlarge'}
        gap="large"
      >
        <Box gap="medium">
          <Box direction="row" align="center" justify="between">
            <Heading level={2} margin="none">
              Quick actions
            </Heading>
            <Button label="Edit" icon={<Edit />} reverse />
          </Box>
          <Box gap="small">
            {quickActions.map(({ label, icon }) => (
              <Anchor key={label} icon={icon} label={label} href="#" />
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
              <ResourceLink key={item.title} {...item} />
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
              <ResourceLink key={item.title} {...item} />
            ))}
          </Box>
        </Box>
      </ContentPane>
    </Grid>
  );
};

const Example = () => (
  <BackgroundContext.Provider value={backgroundContextValue}>
    <Box background="background-back" height={{ min: '100vh' }}>
      <AppHeader />
      <Page pad={{ top: 'large', bottom: 'xlarge' }}>
        <PageContent gap="medium" responsive="container">
          <HomeContent />
        </PageContent>
      </Page>
    </Box>
  </BackgroundContext.Provider>
);

export default Example;
