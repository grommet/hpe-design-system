// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import PropTypes from 'prop-types';
import { Box } from 'grommet';

// What the examples are laid out on. It is not a surface design token. It
// keeps white and near-white surfaces visible against each other.
export const BACKDROP = { light: '#EBEBEB', dark: '#121419' };

// Stand-ins for content, so that the examples stay about the surfaces.
export const PLACEHOLDER = {
  light: 'rgba(0, 0, 0, 0.1)',
  dark: 'rgba(255, 255, 255, 0.14)',
};

export const Bar = ({ width = '100%', ...rest }) => (
  <Box
    background={{ color: PLACEHOLDER }}
    height="12px"
    width={width}
    round="xxsmall"
    responsive={false}
    flex={false}
    {...rest}
  />
);

Bar.propTypes = {
  width: PropTypes.string,
};

export const Lines = ({ widths }) => (
  <Box gap="xsmall">
    {widths.map(width => (
      <Bar key={width} width={width} />
    ))}
  </Box>
);

Lines.propTypes = {
  widths: PropTypes.arrayOf(PropTypes.string).isRequired,
};
