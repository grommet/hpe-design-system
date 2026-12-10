// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { useContext } from 'react';
import { Box, ThemeType } from 'grommet';
import { ThemeContext } from 'styled-components';
import { NavHeader } from './NavHeader';

interface NavContainerProps {
  children: React.ReactNode;
  header?: React.ReactNode;
  navigationId?: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  title?: string;
  [key: string]: any; // Allow other props like pad, width, etc.
}

export const NavContainer = ({
  children,
  header,
  navigationId,
  open,
  setOpen,
  title,
  ...rest
}: NavContainerProps) => {
  // ThemeType only includes base grommet edgeSize keys; HPE extends it with
  // additional sizes (e.g. '3xsmall'). The intersection adds them explicitly.
  const theme = useContext(ThemeContext) as ThemeType & {
    global: { edgeSize: Record<string, string> };
  };
  return (
    <Box
      pad={{ horizontal: '3xsmall' }}
      width={open ? 'small' : undefined}
      {...rest}
    >
      {header || (
        <NavHeader
          title={title}
          navigationId={navigationId}
          open={open}
          setOpen={setOpen}
          // The sticky header covers items as they scroll, so it matches a
          // background set on the menu.
          background={rest.background}
        />
      )}
      {/* Items scroll independently of the sticky header above. pad.top
          ensures the first item's focus ring isn't clipped by the overflow
          boundary when scrollTop is at its floor (0). */}
      <Box
        pad={{ top: '3xsmall', horizontal: 'xsmall', bottom: '3xsmall' }}
        style={{ scrollPaddingTop: theme.global.edgeSize['3xsmall'] }}
        overflow="auto"
      >
        {children}
      </Box>
    </Box>
  );
};
