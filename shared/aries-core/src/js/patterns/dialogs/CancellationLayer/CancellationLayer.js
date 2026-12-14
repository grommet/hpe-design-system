// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  Button,
  Footer,
  Heading,
  Layer,
  Paragraph,
  Text,
  ResponsiveContext,
} from 'grommet';

export const CancellationLayer = ({
  exitLabel = 'Yes, exit',
  heading = 'Cancel',
  message = 'You have unsaved changes. Leaving this page will cause you to ' +
    'lose all of your progress.',
  onExit,
  onSetOpen,
  stayLabel = 'No, stay',
  title,
  ...rest
}) => {
  const size = useContext(ResponsiveContext);
  return (
    <Layer
      position="center"
      onEsc={() => onSetOpen(false)}
      {...rest}
    >
      <Box pad="medium" gap="medium">
        <>
          <Heading level={2} margin="none">
            {heading}
          </Heading>
          <Text color="text-strong">{title}</Text>
        </>
        <Paragraph margin="none">{message}</Paragraph>
        <Footer justify="end" gap="xsmall">
          <Button
            label={stayLabel}
            onClick={() => onSetOpen(false)}
            secondary
            fill={!['xsmall', 'small'].includes(size) ? false : 'horizontal'}
          />
          <Button
            label={exitLabel}
            fill={!['xsmall', 'small'].includes(size) ? false : 'horizontal'}
            onClick={() => {
              onSetOpen(false);
              onExit();
            }}
            primary
          />
        </Footer>
      </Box>
    </Layer>
  );
};

CancellationLayer.propTypes = {
  exitLabel: PropTypes.string,
  heading: PropTypes.string,
  message: PropTypes.string,
  onExit: PropTypes.func.isRequired,
  onSetOpen: PropTypes.func.isRequired,
  stayLabel: PropTypes.string,
  target: PropTypes.object,
  title: PropTypes.string.isRequired,
};
