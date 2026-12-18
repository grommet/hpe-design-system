// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  CardBody,
  Grid,
  Heading,
  Paragraph,
  ResponsiveContext,
} from 'grommet';
import { LinkNext } from '@hpe-design/icons-grommet';
import { LinkCard } from '../cards';
import { featured } from '../../data';

export const Featured = ({ entrance, onHover, onFocus }) => {
  const breakpoint = useContext(ResponsiveContext);
  const stacked = ['xsmall', 'small'].includes(breakpoint);
  const roomy = ['large', 'xlarge'].includes(breakpoint);

  return (
    <Grid
      gap="small"
      {...(stacked
        ? { rows: featured.map(() => 'flex') }
        : { columns: { count: 'fit', size: 'medium' } })}
    >
      {featured.map(
        ({ name, description, icon: Icon, background, href }, index) => (
          <LinkCard
            key={name}
            href={href}
            animation={entrance(2 + index)}
            onFocus={() => onFocus(name)}
            onBlur={() => onFocus()}
            onMouseEnter={() => onHover(name)}
            onMouseLeave={() => onHover()}
          >
            <CardBody
              align="center"
              direction="row"
              gap={roomy ? 'medium' : 'small'}
              {...(roomy && { pad: 'large' })}
            >
              <Box
                background={background}
                flex={false}
                pad={roomy ? 'medium' : 'small'}
                round="small"
              >
                <Icon color="icon-onStrong" size="xxlarge" aria-hidden="true" />
              </Box>
              <Box flex gap={roomy ? 'xsmall' : '3xsmall'}>
                <Heading level={2} size="small" margin="none">
                  {name}
                </Heading>
                <Paragraph size={roomy ? 'xlarge' : 'large'} margin="none">
                  {description}
                </Paragraph>
              </Box>
              <LinkNext color="icon-strong" aria-hidden="true" />
            </CardBody>
          </LinkCard>
        ),
      )}
    </Grid>
  );
};

Featured.propTypes = {
  entrance: PropTypes.func.isRequired,
  onHover: PropTypes.func.isRequired,
  onFocus: PropTypes.func.isRequired,
};
