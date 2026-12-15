// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import { ThemeContext } from 'styled-components';
import { Box } from 'grommet';

export const ColorSwatch = ({ background, mode }) => {
  const theme = useContext(ThemeContext);

  let backgroundColor;
  if (background.sidebar && theme.dark) backgroundColor = 'decorative-blue';
  else backgroundColor = background;

  // With a mode, show the color's value in that mode, whichever mode the
  // page is in. The value is also the swatch's name, as it may stand alone.
  const value = mode ? theme.global.colors[background]?.[mode] : undefined;

  return (
    <Box
      as="span"
      role={value ? 'img' : undefined}
      aria-label={value}
      background={value || backgroundColor}
      border
      round="xsmall"
      height="20px"
      width="20px"
      style={{ display: 'inline-block', verticalAlign: 'text-top' }}
    />
  );
};

ColorSwatch.propTypes = {
  background: PropTypes.oneOfType([
    PropTypes.shape({
      sidebar: PropTypes.bool,
    }),
    PropTypes.string,
  ]).isRequired,
  mode: PropTypes.oneOf(['light', 'dark']),
};
