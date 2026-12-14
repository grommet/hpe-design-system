// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box } from 'grommet';

const outline = { color: 'border-default', style: 'dashed' };

// Page limits the width of its content and centers it. The two outer
// guides mark that width. The regions inside stand for the page header
// and the content below it.
export const PagePreview = () => (
  <Box aria-hidden="true" fill direction="row" justify="center">
    <Box
      basis="2/3"
      border={{ ...outline, side: 'vertical' }}
      gap="xsmall"
      pad={{ horizontal: 'medium', top: 'small' }}
    >
      <Box
        background="background-contrast"
        border={outline}
        pad={{ vertical: 'xsmall' }}
        responsive={false}
        round="xsmall"
      />
      <Box
        flex
        background="background-contrast"
        border={[
          { ...outline, side: 'top' },
          { ...outline, side: 'vertical' },
        ]}
        round={{ corner: 'top', size: 'xsmall' }}
      />
    </Box>
  </Box>
);
