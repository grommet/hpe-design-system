// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Grid } from 'grommet';
import { useInert } from '@shared/hooks';

const Bar = props => (
  <Box
    background="decorative-neutral"
    round="xsmall"
    pad={{ vertical: '4xsmall' }}
    responsive={false}
    {...props}
  />
);

const Region = props => (
  <Box
    background="background-surface-tone-1"
    round="xsmall"
    pad="xsmall"
    responsive={false}
    {...props}
  />
);

// The regions of an app: header, navigation and page content.
// Spacing is not responsive and the width is capped, so the drawing keeps its
// proportions in a thumbnail of any width.
export const PageLayoutsPreview = () => {
  const ref = useInert();

  return (
    <Box ref={ref} fill align="center" pad="small" responsive={false}>
      <Grid
        fill
        width={{ max: 'medium' }}
        columns={['5xsmall', 'flex']}
        rows={['auto', 'flex']}
        areas={[
          ['header', 'header'],
          ['nav', 'main'],
        ]}
        gap="xsmall"
        responsive={false}
      >
        <Region gridArea="header">
          <Bar width="25%" />
        </Region>
        <Region gridArea="nav" gap="xsmall">
          <Bar />
          <Bar />
          <Bar />
        </Region>
        <Region gridArea="main" gap="xsmall">
          <Bar width="50%" />
          <Box
            flex
            background="decorative-brand"
            round="xxsmall"
            responsive={false}
          />
        </Region>
      </Grid>
    </Box>
  );
};
