// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import { Box, ResponsiveContext, Text } from 'grommet';

// TODO: replace with the background.surface.* design tokens once they are in
// the theme (#5969). The values are those of surface.default.json.
const SURFACE = {
  base: { light: '#FFFFFF', dark: '#1D1F27' },
  floating: { light: '#FFFFFF', dark: '#22252E' },
  tone1: { light: '#F7F7F7', dark: '#292D3A' },
  tone2: { light: '#FFFFFF', dark: '#22252E' },
};

// The names of the tones are still being decided. Change them here.
const LABEL = {
  base: 'base',
  floating: 'floating',
  tone1: 'tone 1',
  tone2: 'tone 2',
};

// What the example is laid out on. It is not a surface design token. It
// keeps white and near-white surfaces visible against each other.
const BACKDROP = { light: '#EBEBEB', dark: '#121419' };

// Stand-ins for content, so that the example stays about the surfaces.
const PLACEHOLDER = {
  light: 'rgba(0, 0, 0, 0.1)',
  dark: 'rgba(255, 255, 255, 0.14)',
};

// How far the floating layer sits over the page: across it when the two are
// side by side, and down it when the page is stacked above the layer.
const OVERLAP = { across: '20%', down: '12px' };

const Surface = ({ name, ...rest }) => (
  <Box background={{ color: SURFACE[name] }} {...rest} />
);

Surface.propTypes = {
  name: PropTypes.oneOf(Object.keys(SURFACE)).isRequired,
};

const Label = ({ name }) => <Text size="small">{LABEL[name]}</Text>;

Label.propTypes = {
  name: PropTypes.oneOf(Object.keys(LABEL)).isRequired,
};

const Bar = ({ width = '100%', ...rest }) => (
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

const Lines = ({ widths }) => (
  <Box gap="xsmall">
    {widths.map(width => (
      <Bar key={width} width={width} />
    ))}
  </Box>
);

Lines.propTypes = {
  widths: PropTypes.arrayOf(PropTypes.string).isRequired,
};

const ButtonShape = () => <Bar width="72px" height="24px" round="xsmall" />;

export const NestingTonesExample = () => {
  const breakpoint = useContext(ResponsiveContext);
  const stacked = ['xsmall', 'small'].includes(breakpoint);

  // Side by side, the floating layer takes half the row and sits over the
  // end of the page. Stacked, the page takes a whole row and the floating
  // layer wraps to the end of the next one, over the bottom of the page.
  // Either way, the page's padding keeps its content clear of the layer.
  const pageLayout = stacked
    ? {
        basis: 'full',
        flex: false,
        pad: { horizontal: 'medium', top: 'medium', bottom: 'xlarge' },
      }
    : {
        flex: true,
        pad: { vertical: 'medium', left: 'medium', right: OVERLAP.across },
      };
  const floatingLayout = stacked
    ? {
        basis: 'medium',
        flex: 'shrink',
        margin: { horizontal: 'medium', top: `-${OVERLAP.down}` },
      }
    : {
        basis: '1/2',
        flex: false,
        margin: { vertical: 'medium', left: `-${OVERLAP.across}` },
      };

  return (
    <Box background={{ color: BACKDROP }} round="medium" pad="large">
      <Box direction="row" wrap={stacked} justify="end">
        <Surface name="base" round="large" gap="medium" {...pageLayout}>
          <Box direction="row" justify="between" align="center">
            <Label name="base" />
            <Box direction="row" gap="small" flex={false}>
              <Bar width="48px" />
              <Bar width="48px" />
            </Box>
          </Box>
          <Surface name="tone1" round="medium" pad="medium" gap="small">
            <Label name="tone1" />
            <Bar width="35%" />
            <Surface name="tone2" round="small" pad="small" gap="small">
              <Label name="tone2" />
              <Lines widths={['90%', '75%', '60%']} />
            </Surface>
          </Surface>
          <Surface name="tone1" round="medium" pad="medium" gap="small">
            <Label name="tone1" />
            <Lines widths={['70%', '45%']} />
          </Surface>
        </Surface>
        {/* A negative margin sits the floating layer over the page. It is
            never wider than a medium container. */}
        <Surface
          name="floating"
          elevation="large"
          round="large"
          pad="medium"
          gap="medium"
          width={{ max: 'medium' }}
          {...floatingLayout}
        >
          <Box gap="small">
            <Label name="floating" />
            <Bar width="45%" />
            <Lines widths={['95%', '80%']} />
          </Box>
          <Surface name="tone1" round="medium" pad="small" gap="small">
            <Label name="tone1" />
            <Surface name="tone2" round="small" pad="small" gap="small">
              <Label name="tone2" />
              <Lines widths={['85%', '65%']} />
              <Surface name="tone1" round="small" pad="small" gap="xsmall">
                <Label name="tone1" />
                <Bar width="50%" />
              </Surface>
            </Surface>
          </Surface>
          <Box direction="row" gap="small" justify="end">
            <ButtonShape />
            <ButtonShape />
          </Box>
        </Surface>
      </Box>
    </Box>
  );
};
