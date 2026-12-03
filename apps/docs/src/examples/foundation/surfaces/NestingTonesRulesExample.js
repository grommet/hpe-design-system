// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import { Box, Grid, ResponsiveContext, Text } from 'grommet';
import { Stage, TokenName, background } from './surfaceTones';

// A pair showing the rule on its own: what a container sits on, and the
// surface it takes there. `child` is left out for a container that takes no
// surface.
const Pair = ({ parent, child, elevation, ...rest }) => (
  <Box
    background={background(parent)}
    elevation={elevation}
    round="large"
    pad="medium"
    gap="medium"
    {...rest}
  >
    <Box gap="3xsmall">
      <Text size="xsmall" color="text-weak">
        Sits on
      </Text>
      <TokenName surface={parent} />
    </Box>
    {child ? (
      <Box
        background={background(child)}
        round="medium"
        pad={{ vertical: 'small', horizontal: 'medium' }}
        gap="3xsmall"
      >
        <Text size="xsmall" color="text-weak">
          Takes
        </Text>
        <TokenName surface={child} />
      </Box>
    ) : (
      <Box
        border={{ style: 'dashed', color: 'border' }}
        round="medium"
        pad={{ vertical: 'small', horizontal: 'medium' }}
        gap="3xsmall"
      >
        <Text size="xsmall" color="text-weak">
          Takes
        </Text>
        <Text size="small">No surface</Text>
      </Box>
    )}
  </Box>
);

Pair.propTypes = {
  parent: PropTypes.string.isRequired,
  child: PropTypes.string,
  elevation: PropTypes.string,
};

export const NestingTonesRulesExample = () => {
  const size = useContext(ResponsiveContext);
  const narrow = ['xsmall', 'small'].includes(size);

  return (
    <Stage>
      <Grid columns={{ count: narrow ? 1 : 2, size: 'flex' }} gap="medium">
        <Pair parent="base" child="tone1" />
        <Pair parent="floating" child="tone1" elevation="medium" />
        <Pair parent="tone1" child="tone2" />
        <Pair parent="tone2" child="tone1" />
        <Pair
          parent="tone1"
          style={narrow ? undefined : { gridColumn: '1 / -1' }}
        />
      </Grid>
    </Stage>
  );
};
