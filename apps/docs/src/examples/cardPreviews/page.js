// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box } from 'grommet';

// The sheet stands for the page. It is narrower than the thumbnail and
// centered, as Page limits the width of its content and centers it. The
// two blocks inside stand for the page title and the content below it.
export const PagePreview = () => (
  <Box
    aria-hidden="true"
    fill
    direction="row"
    justify="center"
    pad={{ top: 'small' }}
  >
    <Box
      basis="2/3"
      background="background-surface-tone-1"
      gap="small"
      pad={{ horizontal: 'small', top: 'small' }}
      round={{ corner: 'top', size: 'xsmall' }}
    >
      <Box
        background="background-surface-tone-2"
        pad={{ vertical: '3xsmall' }}
        responsive={false}
        round="xsmall"
        width="3xsmall"
      />
      <Box
        flex
        background="background-surface-tone-2"
        round={{ corner: 'top', size: 'xsmall' }}
      />
    </Box>
  </Box>
);
