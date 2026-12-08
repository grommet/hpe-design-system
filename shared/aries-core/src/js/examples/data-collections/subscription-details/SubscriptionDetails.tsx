// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { useContext, useMemo, useState } from 'react';
import type { ComponentProps, MouseEvent } from 'react';
import styled from 'styled-components';
import {
  Anchor,
  Box,
  Collapsible,
  Grid,
  Main,
  Menu,
  Page,
  PageContent,
  PageHeader,
  Paragraph,
  ResponsiveContext,
  Tab,
  Tabs,
  ThemeContext,
  type ThemeType,
} from 'grommet';
import {
  Apps,
  Beacon,
  Cloud,
  Console,
  Cube,
  Left,
  Storage,
  VirtualStorage,
} from '@hpe-design/icons-grommet';
import { AppContainer } from '../../../patterns/AppContainer/AppContainer';
import { NavigationMenu } from '../../../patterns/NavigationMenu';
import { UserContext } from '../../../patterns/navigation/GlobalHeader';
import type { User } from '../../../patterns/navigation/GlobalHeader';
import { defaultUser } from '../../shared/defaultUser';
import { CopilotPanel } from './assistant/CopilotPanel';
import { SubscriptionHeader } from './GlobalHeader/SubscriptionHeader';
import { CopilotConversation } from './CopilotConversation';
import { SubscribedDevices } from './SubscribedDevices';
import { SubscriptionSummary } from './SubscriptionSummary';
import {
  followUpPrompts,
  pageBackground,
  raisedBackground,
  subscription,
  surfaceBackground,
} from './data';

const assistantName = 'GreenLake Copilot';
const assistantToggleId = 'copilot-toggle';
const assistantPanelId = 'copilot-panel';

// styled-components types `theme` as its empty DefaultTheme; read the Grommet
// sizes this slot needs from the theme the Grommet provider supplies.
type SlotTheme = ThemeType & {
  global: { edgeSize: Record<string, string>; size: Record<string, string> };
};

// Size the grid column along with its content so the page reflows smoothly.
const AssistantPanelSlot = styled(Box)<{ $open: boolean }>`
  width: ${({ $open, theme }) => {
    const { global } = theme as SlotTheme;
    return $open
      ? `calc(${global.size.medium} + 2 * ${global.edgeSize.xsmall})`
      : '0px';
  }};
  transition: width 200ms ease-in-out;
`;

const navigation = [
  { label: 'Workloads', icon: <Cube /> },
  { label: 'Console', icon: <Console /> },
  { label: 'Applications', icon: <Apps /> },
  { label: 'Cloud services', icon: <Cloud /> },
  { label: 'Storage', icon: <Storage /> },
  { label: 'Virtual storage', icon: <VirtualStorage /> },
  { label: 'Monitoring', icon: <Beacon /> },
];

// The assistant always occupies a shell column, reducing the page width
// rather than covering its content.
const shell: Record<
  'navAndPanel' | 'panel',
  Pick<ComponentProps<typeof Grid>, 'columns' | 'rows' | 'areas'>
> = {
  navAndPanel: {
    columns: ['auto', 'flex', 'auto'],
    rows: ['auto', 'flex'],
    areas: [
      ['header', 'header', 'header'],
      ['nav', 'main', 'panel'],
    ],
  },
  panel: {
    columns: ['flex', 'auto'],
    rows: ['auto', 'flex'],
    areas: [
      ['header', 'header'],
      ['main', 'panel'],
    ],
  },
};

// The theme's page padding is xlarge at every breakpoint except medium,
// where it steps down to medium; keep xlarge there too.
const pageTheme = {
  page: {
    wide: {
      medium: { pad: { horizontal: 'xlarge' } },
    },
  },
};

// In an application this would return to the subscriptions list.
const openSubscriptions = (event: MouseEvent) => event.preventDefault();

const actions = [
  { label: 'Renew subscription' },
  { label: 'Transfer devices' },
  { label: 'Download report' },
  { label: 'Cancel subscription' },
];

// Details is the only tab with content in this example; the others stand
// in for the activity log and order history the application would show.
function DetailsTabs() {
  return (
    <Tabs justify="start">
      <Tab title="Details">
        <Box pad={{ top: 'small' }} gap="xlarge">
          <SubscriptionSummary />
          <SubscribedDevices />
        </Box>
      </Tab>
      <Tab title="Activity">
        <Box pad={{ top: 'small' }}>
          <Paragraph margin="none">
            Recent activity for this subscription would be listed here.
          </Paragraph>
        </Box>
      </Tab>
      <Tab title="Order details">
        <Box pad={{ top: 'small' }}>
          <Paragraph margin="none">
            The purchase order and billing details would be shown here.
          </Paragraph>
        </Box>
      </Tab>
    </Tabs>
  );
}

export const SubscriptionDetails = () => {
  const size = useContext(ResponsiveContext);
  const [user, setUser] = useState<User | undefined>(defaultUser);
  const contextValue = useMemo(() => ({ user, setUser }), [user]);
  // The assistant is open on arrival so the page is seen with its answer.
  const [assistantOpen, setAssistantOpen] = useState(true);

  const small = size === 'xsmall' || size === 'small';
  // On small screens the navigation would move into a drawer opened from
  // the global header; it is omitted here to keep the example focused.
  const showNav = !small;
  const { areas, columns, rows } = shell[showNav ? 'navAndPanel' : 'panel'];

  // Return focus to the control that opened the pane so keyboard users are
  // not dropped at the top of the document when it closes.
  const closeAssistant = () => {
    setAssistantOpen(false);
    document.getElementById(assistantToggleId)?.focus();
  };

  const panelProps = {
    id: assistantPanelId,
    title: assistantName,
    background: surfaceBackground,
    raisedBackground,
    disclaimer: `${assistantName} is AI and can make mistakes.`,
    placeholder: 'Ask anything about HPE GreenLake...',
    prompts: followUpPrompts,
    onClose: closeAssistant,
  };

  return (
    <UserContext.Provider value={contextValue}>
      <AppContainer background={pageBackground}>
        {/* The shell fills the viewport and the page scrolls inside Main, so
            the header, navigation, and assistant stay in place. */}
        <Grid columns={columns} rows={rows} areas={areas} height="100vh">
          <Box gridArea="header">
            <SubscriptionHeader
              assistant={{
                id: assistantToggleId,
                label: assistantName,
                open: assistantOpen,
                controls: assistantPanelId,
                onToggle: () =>
                  assistantOpen ? closeAssistant() : setAssistantOpen(true),
              }}
            />
          </Box>
          {showNav && (
            <Box gridArea="nav" pad="xsmall" flex={false}>
              <NavigationMenu
                items={navigation}
                open={false}
                background="background-front"
                fill="vertical"
                round="large"
              />
            </Box>
          )}
          <Main gridArea="main" overflow="auto">
            {/* Page sizes to its content so its bottom padding follows the
                list rather than the viewport. */}
            <ThemeContext.Extend value={pageTheme}>
              <Page pad={{ bottom: '3xlarge' }} flex={false}>
                {/* PageHeader already pads below itself, so a medium gap is
                    enough before the tabs. */}
                <PageContent gap="medium" responsive={false}>
                  <PageHeader
                    title={subscription.key}
                    subtitle={`${subscription.tier} • ${subscription.product}`}
                    parent={
                      <Anchor
                        icon={<Left />}
                        label="Device subscriptions"
                        href="#"
                        onClick={openSubscriptions}
                      />
                    }
                    actions={
                      <Menu
                        label="Actions"
                        a11yTitle="Actions"
                        items={actions}
                        dropAlign={{ top: 'bottom', right: 'right' }}
                      />
                    }
                  />
                  <DetailsTabs />
                </PageContent>
              </Page>
            </ThemeContext.Extend>
          </Main>
          <AssistantPanelSlot
            gridArea="panel"
            direction="row"
            overflow="hidden"
            $open={assistantOpen}
          >
            <Collapsible direction="horizontal" open={assistantOpen}>
              <Box pad="xsmall" responsive={false} fill="vertical" flex={false}>
                <CopilotPanel {...panelProps} width="medium">
                  <CopilotConversation />
                </CopilotPanel>
              </Box>
            </Collapsible>
          </AssistantPanelSlot>
        </Grid>
      </AppContainer>
    </UserContext.Provider>
  );
};
