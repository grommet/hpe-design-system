// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Box, CardBody, Heading } from 'grommet';
import { LinkCard } from '../../cards';
import {
  activatesIllustration,
  ComponentsIllustration,
  FoundationIllustration,
  TemplatesIllustration,
} from './illustrations';

const illustrations = {
  Foundation: FoundationIllustration,
  Components: ComponentsIllustration,
  Templates: TemplatesIllustration,
};

// A Card that is a link. Hovering or focusing it plays its illustration.
const IllustratedLinkCard = styled(LinkCard)`
  ${activatesIllustration}
`;

// The illustration sits above a centered title. It is at most `xsmall` wide
// and shrinks with a narrow card.
export const ToolkitCard = ({ href, level, name }) => {
  const Illustration = illustrations[name];

  return (
    <IllustratedLinkCard href={href} round="xxlarge">
      <CardBody align="center" gap="small">
        <Box fill="horizontal" width={{ max: 'xsmall' }} flex={false}>
          <Illustration />
        </Box>
        <Heading level={level} size="small" margin="none">
          {name}
        </Heading>
      </CardBody>
    </IllustratedLinkCard>
  );
};

ToolkitCard.propTypes = {
  href: PropTypes.string.isRequired,
  level: PropTypes.number.isRequired,
  name: PropTypes.oneOf(Object.keys(illustrations)).isRequired,
};
