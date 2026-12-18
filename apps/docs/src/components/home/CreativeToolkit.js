// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import { Box, Grid, Heading, PageContent, ResponsiveContext } from 'grommet';
import { toolkitItems } from '../../data/toolkitItems';
import { ToolkitCard } from './toolkit/ToolkitCard';

// Three across until the content area is too narrow for the cards, then one
// column. With three cards, a fluid grid would leave two on one row and one
// on the next.
const CreativeToolkitLayout = ({ level }) => {
  const size = useContext(ResponsiveContext);
  const stacked = ['xsmall', 'small'].includes(size);

  return (
    <Grid
      alignSelf="center"
      columns={{ count: stacked ? 1 : 3, size: 'auto' }}
      gap="small"
      width={{ width: 'full', max: stacked ? 'medium' : undefined }}
    >
      {toolkitItems.map(({ href, name }) => (
        <ToolkitCard key={name} href={href} level={level} name={name} />
      ))}
    </Grid>
  );
};

CreativeToolkitLayout.propTypes = {
  level: PropTypes.number.isRequired,
};

export const CreativeToolkit = ({ ...rest }) => {
  const sectionHeadingLevel = 2;

  return (
    <PageContent>
      <Box fill gap="large" pad={{ vertical: '3xlarge' }} {...rest}>
        <Heading
          alignSelf="center"
          level={sectionHeadingLevel}
          size="small"
          margin="large"
          textAlign="center"
        >
          Creative toolkit
        </Heading>
        <CreativeToolkitLayout level={sectionHeadingLevel + 1} />
      </Box>
    </PageContent>
  );
};
