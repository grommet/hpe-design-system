// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import { Box, ResponsiveContext } from 'grommet';
import { Stage, TokenName, background } from './surfaceTones';

// Stand-ins for content, so that the example stays about the surfaces.
const SKELETON = {
  light: 'rgba(0, 0, 0, 0.1)',
  dark: 'rgba(255, 255, 255, 0.14)',
};

const Bar = ({ width = '100%', ...rest }) => (
  <Box
    background={{ color: SKELETON }}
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

const ButtonShape = () => <Bar width="72px" height="24px" round="xsmall" />;

const Label = ({ surface }) => (
  <TokenName surface={surface} prefix={false} size="xsmall" color="text-weak" />
);

Label.propTypes = {
  surface: PropTypes.string.isRequired,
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

export const NestingTonesSceneExample = () => {
  const size = useContext(ResponsiveContext);
  const narrow = ['xsmall', 'small'].includes(size);

  return (
    <Stage>
      <Box direction={narrow ? 'column' : 'row'}>
        <Box
          background={background('base')}
          round="large"
          pad="medium"
          gap="medium"
          flex
          style={narrow ? undefined : { paddingRight: '20%' }}
        >
          <Box direction="row" justify="between" align="center">
            <Label surface="base" />
            <Box direction="row" gap="small" flex={false}>
              <Bar width="48px" />
              <Bar width="48px" />
            </Box>
          </Box>
          <Box
            background={background('tone1')}
            round="medium"
            pad="medium"
            gap="small"
          >
            <Label surface="tone1" />
            <Bar width="35%" />
            <Box
              background={background('tone2')}
              round="small"
              pad="small"
              gap="small"
            >
              <Label surface="tone2" />
              <Lines widths={['90%', '75%', '60%']} />
            </Box>
          </Box>
          <Box
            background={background('tone1')}
            round="medium"
            pad="medium"
            gap="small"
          >
            <Label surface="tone1" />
            <Lines widths={['70%', '45%']} />
          </Box>
        </Box>
        <Box
          background={background('floating')}
          elevation="large"
          round="large"
          pad="medium"
          gap="medium"
          basis={narrow ? undefined : '50%'}
          flex={false}
          margin={narrow ? { horizontal: 'medium' } : { vertical: 'medium' }}
          style={{
            position: 'relative',
            zIndex: 1,
            marginLeft: narrow ? undefined : '-20%',
            marginTop: narrow ? '-48px' : undefined,
          }}
        >
          <Box gap="small">
            <Label surface="floating" />
            <Bar width="45%" />
            <Lines widths={['95%', '80%']} />
          </Box>
          <Box
            background={background('tone1')}
            round="medium"
            pad="small"
            gap="small"
          >
            <Label surface="tone1" />
            <Box
              background={background('tone2')}
              round="small"
              pad="small"
              gap="small"
            >
              <Label surface="tone2" />
              <Lines widths={['85%', '65%']} />
              <Box
                background={background('tone1')}
                round="small"
                pad="small"
                gap="xsmall"
              >
                <Label surface="tone1" />
                <Bar width="50%" />
              </Box>
            </Box>
          </Box>
          <Box direction="row" gap="small" justify="end">
            <ButtonShape />
            <ButtonShape />
          </Box>
        </Box>
      </Box>
    </Stage>
  );
};
