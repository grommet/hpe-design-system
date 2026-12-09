// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import type { ComponentProps, ReactNode } from 'react';
import { Header } from 'grommet';

export type GlobalHeaderProps = Omit<
  ComponentProps<typeof Header>,
  'children'
> & {
  identity: ReactNode;
  actions?: ReactNode;
  navigation?: ReactNode;
};

export const GlobalHeader = ({
  actions,
  identity,
  navigation,
  ...headerProps
}: GlobalHeaderProps) => {
  return (
    <Header
      align="center"
      background="background"
      fill="horizontal"
      heightMin="5xsmall"
      justify="between"
      pad={{
        horizontal: 'medium',
        vertical: '3xsmall',
      }}
      {...headerProps}
    >
      {identity}
      {actions}
      {navigation}
    </Header>
  );
};
