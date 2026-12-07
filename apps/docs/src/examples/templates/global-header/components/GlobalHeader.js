// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useContext } from 'react';
import { GlobalHeader as AriesGlobalHeader } from '@shared/aries-core';
import { AppIdentity, HeaderNav, UserContext } from '.';

export const GlobalHeader = () => {
  const { user } = useContext(UserContext);
  return (
    <AriesGlobalHeader
      identity={<AppIdentity title="Service Name" />}
      navigation={user ? <HeaderNav /> : null}
    />
  );
};
