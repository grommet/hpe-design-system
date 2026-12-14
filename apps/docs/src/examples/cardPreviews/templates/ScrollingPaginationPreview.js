// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Pagination } from 'grommet';
import { useInert } from '@shared/hooks';

// A placeholder row: a short label and a longer value.
const Row = () => (
  <Box direction="row" gap="xsmall" flex={false} responsive={false}>
    <Box
      background="decorative-neutral"
      round="xsmall"
      pad={{ vertical: '4xsmall' }}
      width="25%"
      responsive={false}
    />
    <Box
      flex
      background="background-surface-tone-2"
      round="xsmall"
      pad={{ vertical: '4xsmall' }}
      responsive={false}
    />
  </Box>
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

// A drawn scrollbar: a track with the thumb at its start.
const Scrollbar = () => (
  <Box
    background="background-surface-tone-2"
    round="xsmall"
    direction="row"
    flex={false}
    responsive={false}
  >
    <Box
      background="decorative-neutral"
      round="xsmall"
      pad={{ horizontal: 'large', vertical: '5xsmall' }}
      responsive={false}
    />
  </Box>
);

// A region that scrolls sideways, with pagination below it.
// Spacing is not responsive and the width is capped, so the drawing keeps its
// proportions in a thumbnail of any width.
export const ScrollingPaginationPreview = () => {
  const ref = useInert();

  return (
    <Box ref={ref} fill align="center" pad="small" responsive={false}>
      <Box fill width={{ max: 'medium' }} gap="xsmall" responsive={false}>
        <Region flex gap="xsmall" justify="between">
          <Box gap="xsmall" responsive={false}>
            <Row />
            <Row />
            <Row />
            <Row />
          </Box>
          <Scrollbar />
        </Region>
        <Box align="center" flex={false}>
          <Pagination numberItems={40} step={10} page={2} size="small" />
        </Box>
      </Box>
    </Box>
  );
};
