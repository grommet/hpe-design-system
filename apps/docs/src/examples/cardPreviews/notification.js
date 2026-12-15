// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Notification } from 'grommet';
import { useInert } from '@shared/hooks';

export const NotificationPreview = () => {
  const ref = useInert();

  return (
    <Box ref={ref} fill="horizontal" pad={{ horizontal: 'medium' }}>
      <Notification status="info" message="Notification message" />
    </Box>
  );
};
