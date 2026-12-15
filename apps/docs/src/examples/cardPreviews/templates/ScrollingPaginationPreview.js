// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Pagination } from 'grommet';
import { useInert } from '@shared/hooks';

// A placeholder item. Items keep their width, so the third one is cut off, as
// content is in a region that scrolls sideways. Items have no detail, which
// leaves the scrollbar as the only bar in the drawing.
const Item = () => (
  <Box
    background="background-surface-tone-2"
    round="xxsmall"
    width="40%"
    flex={false}
    responsive={false}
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

// The one scrollbar in the drawing: a track with the thumb at its start.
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
        <Region flex gap="xsmall">
          <Box
            flex
            direction="row"
            gap="xsmall"
            overflow="hidden"
            responsive={false}
          >
            <Item />
            <Item />
            <Item />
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
