// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useContext, useSyncExternalStore } from 'react';
import { ThemeContext } from 'styled-components';
import {
  Box,
  CardBody,
  Grid,
  Heading,
  PageContent,
  PageHeader,
  Paragraph,
  ResponsiveContext,
  Stack,
} from 'grommet';
import { normalizeColor } from 'grommet/utils';
import { LinkNext } from '@hpe-design/icons-grommet';
import { LinkCard } from '../cards';
import { featured } from '../../data';
import { FeedbackShelf } from './FeedbackShelf';

const motionQuery = '(prefers-reduced-motion: reduce)';
const subscribe = onChange => {
  const media = window.matchMedia(motionQuery);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};

// Intro, then the cards, then the shelf from the center outwards.
const entrance = step => {
  const timing = { duration: 600, delay: step * 120 };
  return [
    { type: 'fadeIn', ...timing },
    { type: 'slideUp', size: 'small', ...timing },
  ];
};

export const Featured = () => {
  const theme = useContext(ThemeContext);
  const breakpoint = useContext(ResponsiveContext);
  const showShelf = ['large', 'xlarge'].includes(breakpoint);
  const reducedMotion = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(motionQuery).matches,
    () => true,
  );
  const animate = reducedMotion ? undefined : entrance;
  const surface = normalizeColor('background-surface-tone-1', theme);

  const cards = featured.map((item, index) => (
    <LinkCard key={item.name} href={item.href} animation={animate?.(index + 1)}>
      <CardBody
        align="center"
        direction="row"
        gap={showShelf ? 'medium' : 'small'}
        {...(showShelf && { pad: 'large' })}
      >
        <Box
          background={item.background}
          flex={false}
          pad={showShelf ? 'medium' : 'small'}
          round="small"
        >
          {item.icon}
        </Box>
        <Box flex gap={showShelf ? 'xsmall' : '3xsmall'}>
          <Heading level={2} size="small" margin="none">
            {item.name}
          </Heading>
          <Paragraph size={showShelf ? 'xlarge' : 'large'} margin="none">
            {item.description}
          </Paragraph>
        </Box>
        <LinkNext color="icon-strong" aria-hidden="true" />
      </CardBody>
    </LinkCard>
  ));

  return (
    <Stack guidingChild="last">
      <Box fill justify="end" aria-hidden="true">
        <Box
          height="3xsmall"
          background={{
            image: `linear-gradient(to bottom, transparent, ${surface})`,
          }}
        />
      </Box>
      <Box gap="xlarge" pad={{ top: 'xlarge', bottom: '3xlarge' }}>
        <PageContent>
          <PageHeader
            alignSelf="center"
            animation={animate?.(0)}
            width={{ max: 'xxlarge' }}
            gridProps={{
              columns: ['flex', 'auto'],
              gap: 'none',
              justify: 'center',
            }}
            title={
              <Heading margin="none" size="medium" textAlign="center">
                Design, develop and deliver
              </Heading>
            }
            subtitle={
              <Box pad={{ top: 'small' }}>
                <Paragraph
                  margin="none"
                  size={breakpoint === 'xsmall' ? 'xlarge' : 'xxlarge'}
                  textAlign="center"
                >
                  The foundations, components, and templates you need to create
                  accessible enterprise app experiences.
                </Paragraph>
              </Box>
            }
          />
        </PageContent>
        <Stack guidingChild="last">
          {showShelf && <FeedbackShelf entrance={animate} />}
          <Box>
            <PageContent>
              <Grid
                alignSelf="center"
                gap="small"
                width={{ width: 'full', max: showShelf ? 'large' : 'xxlarge' }}
                {...(breakpoint === 'medium'
                  ? { columns: { count: 'fit', size: 'medium' } }
                  : { rows: cards.map(() => 'flex') })}
              >
                {cards}
              </Grid>
            </PageContent>
          </Box>
        </Stack>
      </Box>
    </Stack>
  );
};
