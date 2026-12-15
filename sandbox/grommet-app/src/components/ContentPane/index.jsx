// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { useContext } from 'react';
import PropTypes from 'prop-types';
import { Box, Header, Heading } from 'grommet';
import { BackgroundContext } from '../../contexts';

const ContentPane = ({
  actions,
  children,
  contain: containProp,
  heading,
  level,
  skeleton,
  ...rest
}) => {
  const { backgroundBack, modernSurfaces } = useContext(BackgroundContext);
  const contain = backgroundBack &&
    (containProp === 'legacy' ? !modernSurfaces : (containProp ?? true));

  return (
    <Box
      gap="medium"
      background={contain ? 'background-surface-tone-1' : undefined}
      pad={contain ? { horizontal: 'medium', vertical: 'medium' } : undefined}
      round={contain}
      {...rest}
    >
      {heading && (
        <Header>
          <Heading level={level} margin="none">
            {heading}
          </Heading>
          {actions}
        </Header>
      )}
      <Box
        skeleton={skeleton ? true : undefined}
        height={skeleton && skeleton.height}
      >
        {children}
      </Box>
    </Box>
  );
};

ContentPane.propTypes = {
  actions: PropTypes.node,
  children: PropTypes.node.isRequired,
  contain: PropTypes.oneOfType([PropTypes.bool, PropTypes.oneOf(['legacy'])]),
  heading: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  level: PropTypes.number,
  skeleton: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.shape({
      height: PropTypes.string,
    }),
  ]),
};

export default ContentPane;
