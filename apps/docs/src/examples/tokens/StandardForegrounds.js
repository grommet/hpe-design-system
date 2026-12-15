// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Grid, Text } from 'grommet';
import { Trigger } from '@hpe-design/icons-grommet';
import { ContentPane } from '../../layouts';

export const StandardForegrounds = () => {
  return (
    <Grid columns="medium" gap="medium">
      <ContentPane background="background-surface-tone-1">
        {[
          'color.text.default',
          'color.text.strong',
          'color.text.weak',
          'color.text.primary',
          'color.text.critical',
          'color.text.warning',
          'color.text.ok',
          'color.text.info',
          'color.text.unknown',
          'color.text.heading',
        ].map(color => (
          <Box key={color} direction="row" gap="3xsmall" pad="xsmall">
            <Text 
            color={color.split('.').slice(1).join('-')}
            weight="bold"
            >Aa</Text> {color}
          </Box>
        ))}
      </ContentPane>
      <ContentPane background="background-surface-tone-1">
        {[
          'color.icon.default',
          'color.icon.strong',
          'color.icon.weak',
          'color.icon.primary',
          'color.icon.critical',
          'color.icon.warning',
          'color.icon.ok',
          'color.icon.info',
          'color.icon.unknown',
        ].map(color => (
          <Box key={color} direction="row" gap="3xsmall" pad="xsmall">
            <Trigger
              aria-label={`Icon styled with ${color}`}
              role="img"
              color={color.split('.').slice(1).join('-')}
              height="medium"
            />{' '}
            {color}
          </Box>
        ))}
      </ContentPane>
    </Grid>
  );
};
