// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import type { ComponentProps } from 'react';
import { Box, Heading } from 'grommet';
import { MetricCards } from '../../../../patterns/cards';

export const HealthSection = ({
  children,
  ...rest
}: ComponentProps<typeof Box>) => (
  <Box as="section" gap="small" {...rest}>
    <Heading level={2} margin="none">
      Health overview
    </Heading>
    <MetricCards>{children}</MetricCards>
  </Box>
);
