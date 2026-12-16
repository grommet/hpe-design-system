// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Header, Heading } from 'grommet';

import { skeleton as skeletonAnimation } from './utils/animations';

export const ContentPane = ({
  actions,
  children,
  contain,
  heading,
  level,
  skeleton,
  ...rest
}) => {
  return (
    <Box
      background={contain ? 'background-surface-tone-1' : undefined}
      gap="medium"
      pad={contain ? { horizontal: 'medium', vertical: 'medium' } : undefined}
      round={contain ? 'large' : undefined}
      {...rest}
    >
      <Header>
        <Heading level={level} margin="none">
          {heading}
        </Heading>
        {actions}
      </Header>
      <Box skeleton={skeleton ? skeletonAnimation : undefined}>{children}</Box>
    </Box>
  );
};
