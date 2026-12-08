// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { useContext } from 'react';
import type { ComponentType, PropsWithChildren } from 'react';
import {
  Box,
  Button,
  Footer,
  Image,
  Nav,
  ResponsiveContext,
  Text,
} from 'grommet';
import type { TextProps, ThemeType } from 'grommet';
import { AIGen, Help, Home } from '@hpe-design/icons-grommet';
import { Aruba } from 'grommet-icons';
import { ThemeContext } from 'styled-components';
import { TextEmphasis as UntypedTextEmphasis } from '../../../../patterns/TextEmphasis';
import {
  GlobalHeader,
  GlobalHeaderIdentity,
  HeaderNav,
  MenuLayer,
  UserAvatar,
  useHeaderUser,
} from '../../../../patterns/navigation/GlobalHeader';

const TextEmphasis: ComponentType<PropsWithChildren<TextProps>> =
  UntypedTextEmphasis;

const AccountHeader = () => (
  <Box
    align="start"
    border={{ color: 'border-weak', side: 'bottom' }}
    pad={{ top: 'xsmall', bottom: 'medium' }}
    gap="medium"
    flex={false}
  >
    <Box gap="xsmall">
      <UserAvatar initials="A" />
      <Box gap="3xsmall">
        <TextEmphasis>AT&T Corporation</TextEmphasis>
        <Text size="small">ID: 0a7141c332ec4c4aae04aa4b8fe59deb</Text>
      </Box>
    </Box>
    <Button label="Switch Account" secondary />
  </Box>
);

const AccountNavigation = () => (
  <Nav a11yTitle="Sidebar Navigation">
    {['Home', 'My apps', 'App catalog', 'Manage'].map(label => (
      <Button key={label}>
        <Text color="text-strong">{label}</Text>
      </Button>
    ))}
  </Nav>
);

const AccountFooter = () => (
  <Footer pad={{ bottom: 'xsmall' }}>
    <Box fill="horizontal" gap="medium">
      <Box border={{ side: 'bottom' }} pad={{ bottom: '3xsmall' }}>
        <Text size="xsmall">Last Visited</Text>
      </Box>
      <Button>
        <Box direction="row" gap="xsmall">
          <Box pad="xsmall" round="medium">
            <Aruba />
          </Box>
          <Box>
            <TextEmphasis size="xsmall">Aruba Network Manager</TextEmphasis>
            <Text size="xsmall">US West</Text>
          </Box>
        </Box>
      </Button>
    </Box>
  </Footer>
);

const HpeLogo = () => {
  // Grommet adds the active mode at runtime, outside ThemeType's declarations.
  const theme = useContext(ThemeContext) as
    | (ThemeType & { dark?: boolean })
    | undefined;
  return (
    <Box width="4xsmall" animation={{ type: 'fadeIn', duration: 500 }}>
      <Image
        alt="HPE logo"
        fit="contain"
        src={
          theme?.dark
            ? '/HPE_logo_full-clr_rev_rgb.svg'
            : '/HPE_logo_full-clr_pos_rgb.svg'
        }
      />
    </Box>
  );
};

type AssistantToggle = {
  controls?: string;
  id?: string;
  label?: string;
  onToggle: () => void;
  open?: boolean;
};

type SubscriptionHeaderProps = {
  // Adds the AI assistant toggle to the header's global services. Omit it
  // for applications without an assistant.
  assistant?: AssistantToggle;
};

export const SubscriptionHeader = ({ assistant }: SubscriptionHeaderProps) => {
  const size = useContext(ResponsiveContext);
  const { user, setUser } = useHeaderUser();
  const small = ['xsmall', 'small'].includes(size);
  return (
    <GlobalHeader
      identity={
        <GlobalHeaderIdentity
          logo={<HpeLogo />}
          title={
            user ? (
              'Service Name'
            ) : (
              <Text color="text-strong" weight="bold">
                Hewlett Packard Enterprise
              </Text>
            )
          }
          menu={
            user && (
              <MenuLayer
                openLabel="Open menu"
                closeLabel={`You are in a navigation layer. To close this layer,
                press Enter`}
                header={<AccountHeader />}
                navigation={<AccountNavigation />}
                footer={<AccountFooter />}
              />
            )
          }
        />
      }
      navigation={
        user && (
          // HeaderNav hides its actions on small screens, so the assistant
          // toggle sits beside it to stay available at every size. It is
          // flush with the Help and Home actions, which HeaderNav renders
          // without gaps between them, and gapped from the user menu once
          // those actions are hidden.
          <Box
            direction="row"
            align="center"
            gap={small ? 'xsmall' : undefined}
          >
            {assistant && (
              <Button
                id={assistant.id}
                icon={<AIGen />}
                a11yTitle={assistant.label}
                title={assistant.label}
                aria-expanded={assistant.open}
                aria-controls={assistant.open ? assistant.controls : undefined}
                active={assistant.open}
                onClick={assistant.onToggle}
              />
            )}
            <HeaderNav
              userMenuLabel="User menu"
              actions={
                <>
                  <Button icon={<Help />} a11yTitle="Help" title="Help" />
                  <Button icon={<Home />} a11yTitle="Home" title="Home" />
                </>
              }
              userActions={
                <>
                  <Button label="My Profile" />
                  <Button label="Sign Out" onClick={() => setUser()} />
                </>
              }
            />
          </Box>
        )
      }
    />
  );
};
