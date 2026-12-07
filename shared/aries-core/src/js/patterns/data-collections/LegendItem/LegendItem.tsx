// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import type { ComponentProps } from 'react';
import { Box, Text } from 'grommet';
import type { ColorType } from 'grommet/utils';

type LegendItemProps = Omit<ComponentProps<typeof Box>, 'children' | 'color'> & {
  color: ColorType;
  dash?: boolean;
  label: string;
  // Marker = The swatch, shape, line stroke, texture, or continuous color
  // bars that mirror how data is styled on the chart.
  // TODO: Expand supported marker types.
  marker?: boolean;
};

// Legend entry whose swatch mirrors the stroke it describes: a solid or
// dashed line in the series color.
export const LegendItem = ({
  color,
  dash,
  label,
  marker = true,
  ...rest
}: LegendItemProps) => (
  <Box direction="row" align="center" gap="3xsmall" {...rest}>
    {marker && (
      <Box
        pad={{ horizontal: 'xxsmall' }}
        border={{
          side: 'top',
          size: 'small',
          color,
          style: dash ? 'dashed' : 'solid',
        }}
        flex={false}
        aria-hidden
      />
    )}
    <Text size="small">{label}</Text>
  </Box>
);
