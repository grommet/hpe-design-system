// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Footer, Text } from 'grommet';

const year = new Date().getFullYear();

export const FooterPreview = () => (
  <Footer
    aria-hidden="true"
    border={{ color: 'border-weak', side: 'top' }}
    fill="horizontal"
    pad={{ horizontal: 'medium', vertical: 'small' }}
  >
    <Text size="small">&copy; {year} HPE</Text>
    <Box direction="row" gap="xsmall">
      <Text size="small">Terms</Text>
      <Text size="small">Privacy</Text>
    </Box>
  </Footer>
);
