// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useContext } from 'react';
import { GlobalHeader as ConfigurableGlobalHeader } from '../../../../patterns/navigation/GlobalHeader';
import { AppIdentity } from './AppIdentity';
import { HeaderNav } from './HeaderNav';
import { UserContext } from './UserContext';

export const DevicesGlobalHeader = () => {
  const { user } = useContext(UserContext);
  return (
    <ConfigurableGlobalHeader
      // The header reads as the page, so it clears the pattern's background.
      background={undefined}
      identity={<AppIdentity title="Service Name" />}
      actions={user && <HeaderNav />}
    />
  );
};
