// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useContext } from 'react';
import { Box, Image } from 'grommet';
import { ThemeContext } from 'styled-components';
import positiveLogo from './assets/HPE_logo_full-clr_pos_rgb.svg';
import reverseLogo from './assets/HPE_logo_full-clr_rev_rgb.svg';

// An imported SVG is its URL in Storybook, and an object holding that URL as
// src in the docs site.
const getSrc = logo => logo.src ?? logo;

export const HpeLogo = () => {
  const theme = useContext(ThemeContext);
  return (
    <Box width="4xsmall" animation={{ type: 'fadeIn', duration: 500 }}>
      <Image
        alt="HPE logo"
        fit="contain"
        src={getSrc(theme?.dark ? reverseLogo : positiveLogo)}
      />
    </Box>
  );
};
