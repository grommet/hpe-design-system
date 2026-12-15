// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import { Box, ThemeContext, defaultProps } from 'grommet';

// This creates the overall canvas/frame that the Example sits inside of
export const Container = ({
  designer, // link to grommet designer example
  docs, // link to grommet doc for component
  figma, // link to figma design
  guidance, // link to Design System guidance
  hasControls, // controls bar below completes the bottom edge
  height: heightProp,
  horizontalLayout,
  pad,
  plain, // remove Container from around example
  screenContainer, // show example in mock browser
  showResponsiveControls,
  template, // showing as template causes appropriate aspect ratio
  ...rest
}) => {
  // Height for template screen needs to be between medium and large
  // to maintain aspect ratio, so this is small + medium
  const { small, medium } = defaultProps.theme.global.size;
  const aspectHeight = `${parseInt(medium, 10) + parseInt(small, 10)}px`;
  // A template fills the container, so add the default bottom padding to the
  // height to keep the full aspect height for the template itself
  const { edgeSize } = useContext(ThemeContext).global;
  const templateHeight = `calc(${aspectHeight} + ${edgeSize.xlarge})`;

  let height;
  if (heightProp) height = heightProp;
  else if (template && !pad) height = templateHeight;
  else if (template || screenContainer) height = heightProp || aspectHeight;
  else if (!plain) height = { min: 'medium' };
  else height = undefined;

  return (
    <Box
      align={!template && !screenContainer ? 'center' : undefined}
      background="background-surface-tone-1"
      direction="row"
      height={height}
      justify="center"
      margin={showResponsiveControls ? { top: '3xsmall' } : undefined}
      pad={pad || 'xlarge'}
      round={
        !horizontalLayout && hasControls
          ? { corner: 'top', size: 'medium' }
          : 'medium'
      }
      {...rest}
    />
  );
};

Container.propTypes = {
  designer: PropTypes.string,
  docs: PropTypes.string,
  figma: PropTypes.string,
  guidance: PropTypes.string,
  hasControls: PropTypes.bool,
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  horizontalLayout: PropTypes.bool,
  pad: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  plain: PropTypes.bool,
  screenContainer: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.shape({
      scale: PropTypes.number,
    }),
  ]),
  showResponsiveControls: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.string),
    PropTypes.bool,
  ]),
  template: PropTypes.bool,
};
