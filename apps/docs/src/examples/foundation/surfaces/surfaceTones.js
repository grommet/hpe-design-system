// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import PropTypes from 'prop-types';
import { Box, Text } from 'grommet';

// TODO: replace with background.surface.* theme tokens once they land (#5969).
// Light and dark values are those of surface.default.json in PR #6714.
export const SURFACE = {
  base: { light: '#FFFFFF', dark: '#1D1F27' },
  floating: { light: '#FFFFFF', dark: '#22252E' },
  tone1: { light: '#F7F7F7', dark: '#292D3A' },
  tone2: { light: '#FFFFFF', dark: '#22252E' },
};

// The surface the examples are laid out on. It is not a surface token. It
// only keeps white and near-white surfaces visible against each other.
export const CANVAS = { light: '#EBEBEB', dark: '#121419' };

// The names of the tones are still being decided. Change them here.
// NAMES end the design token names. LABELS are the short forms.
export const NAMES = {
  base: 'base',
  floating: 'floating',
  tone1: 'tone.1',
  tone2: 'tone.2',
};

export const LABELS = {
  base: 'base',
  floating: 'floating',
  tone1: 'tone 1',
  tone2: 'tone 2',
};

// The rule: a container takes the tone that is not the one it sits on.
// Anything that sits on a root surface takes tone 1.
export const toneOn = surface => (surface === 'tone1' ? 'tone2' : 'tone1');

export const background = surface => ({ color: SURFACE[surface] });

export const Stage = props => (
  <Box background={{ color: CANVAS }} round="medium" pad="large" {...props} />
);

// With `prefix`, the full design token name, which breaks at its dots only
// and never inside "tone.1". Without it, the short label.
export const TokenName = ({ surface, prefix = true, ...rest }) => (
  <Text size="small" {...rest}>
    {prefix && (
      <>
        background.
        <wbr />
        surface.
        <wbr />
      </>
    )}
    <span style={{ whiteSpace: 'nowrap' }}>
      {prefix ? NAMES[surface] : LABELS[surface]}
    </span>
  </Text>
);

TokenName.propTypes = {
  surface: PropTypes.oneOf(Object.keys(SURFACE)).isRequired,
  prefix: PropTypes.bool,
};
