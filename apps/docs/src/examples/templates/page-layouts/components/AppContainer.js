// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { Box } from 'grommet';

// Theme-like object specifying alignment, width, and spacing for
// an AppContainer.
export const appContainer = {
  gap: 'none',
  width: {
    min: 'medium',
  },
};

export const AppContainer = ({ ...rest }) => (
  <Box
    background="background-surface-base"
    gap={appContainer.gap}
    height={{ min: '100%' }}
    width={appContainer.width}
    flex={false}
    {...rest}
  />
);
