// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Grid, Text } from 'grommet';
import { ContentPane } from '../../layouts';

export const StandardBackgrounds = () => {
  return (
    <Grid columns="medium" gap="medium">
      <ContentPane background="background-contrast" gap="xsmall">
        <Text weight="bold">Surfaces</Text>
        {/* TODO: Replace these placeholder values with surface tokens
        when available. */}
        <Box pad="xsmall" round="medium" background="#ffffff" width="xlarge">
          <Text>color.background.surface.base</Text>
        </Box>
        <Box pad="xsmall" round="medium" background="#f5f5f5" width="xlarge">
          <Text>color.background.surface.tone.1</Text>
        </Box>
        <Box pad="xsmall" round="medium" background="#ffffff" width="xlarge">
          <Text>color.background.surface.tone.2</Text>
        </Box>
        <Box pad="xsmall" round="medium" background="#ffffff" width="xlarge">
          <Text>color.background.surface.floating</Text>
        </Box>
      </ContentPane>
      <ContentPane background="background-contrast" gap="xsmall">
        <Text weight="bold">Accent backgrounds</Text>
        <Box
          pad="xsmall"
          round="medium"
          background="background-accent-blue-weak"
          width="xlarge"
        >
          <Text>color.background.accent.blue.weak</Text>
        </Box>
        <Box
          pad="xsmall"
          round="medium"
          background="background-accent-purple-weak"
          width="xlarge"
        >
          <Text>color.background.accent.purple.weak</Text>
        </Box>
        <Box
          pad="xsmall"
          round="medium"
          background="background-accent-cyan-weak"
          width="xlarge"
        >
          <Text>color.background.accent.cyan.weak</Text>
        </Box>
      </ContentPane>
    </Grid>
  );
};
