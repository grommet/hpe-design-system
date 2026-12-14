// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import { ThemeContext } from 'grommet';

// Thumbnails that show a single icon share one size. It is larger than the
// icon scale goes, so it comes from the container scale. The size is applied
// last so that a Button given this as its icon cannot resize it.
export const PreviewIcon = ({ icon: Icon, ...rest }) => {
  const theme = useContext(ThemeContext);

  return <Icon {...rest} size={theme.global.size['4xsmall']} />;
};

PreviewIcon.propTypes = {
  icon: PropTypes.elementType.isRequired,
};
