// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useContext } from 'react';
import { Box, Text, ThemeContext } from 'grommet';
import { Chat } from '@hpe-design/icons-grommet';

// The tip is drawn with the theme's Tip styles rather than rendered as a
// live Tip. A live Tip closes when Escape is pressed anywhere on the page
// and stays closed until the page is reloaded.
export const TipPreview = () => {
  const theme = useContext(ThemeContext);

  return (
    <Box aria-hidden="true" align="center">
      <Box border={{ color: 'border-strong' }} pad="3xsmall" round="full">
        <Chat aria-hidden="true" size="small" />
      </Box>
      <Box {...theme.tip.content}>
        <Text size="xsmall">This is a tip</Text>
      </Box>
    </Box>
  );
};
