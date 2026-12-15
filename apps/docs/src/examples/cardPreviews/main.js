// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box } from 'grommet';

// The header or the footer of a page, as an empty outline.
const Region = () => (
  <Box
    border={{ color: 'border-default', style: 'dashed' }}
    flex={false}
    pad={{ vertical: 'xsmall' }}
    responsive={false}
    round="xsmall"
  />
);

// The three regions of a page, as in the example on the Main page: a
// header, Main and a footer. Main is the one that is filled in.
export const MainPreview = () => (
  <Box aria-hidden="true" fill gap="xsmall" pad="small" responsive={false}>
    <Region />
    <Box
      flex
      background="background-accent-blue-weak"
      border={{ color: 'border-strong', style: 'dashed' }}
      round="xsmall"
    />
    <Region />
  </Box>
);
