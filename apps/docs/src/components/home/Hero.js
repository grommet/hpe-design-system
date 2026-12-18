// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useContext, useState } from 'react';
import {
  Box,
  PageContent,
  PageHeader,
  Paragraph,
  ResponsiveContext,
  Stack,
} from 'grommet';
import { normalizeColor } from 'grommet/utils';
import { ThemeContext } from 'styled-components';
import { Featured } from './Featured';
import { HeroIllustration } from './HeroIllustration';
import { useEntrance } from './heroMotion';

export const Hero = () => {
  const theme = useContext(ThemeContext);
  const breakpoint = useContext(ResponsiveContext);
  const [hovered, setHovered] = useState();
  const [focused, setFocused] = useState();
  const entrance = useEntrance();
  const illustrated = ['large', 'xlarge'].includes(breakpoint);
  const nextSurface = normalizeColor('background-surface-tone-1', theme);

  return (
    <Stack guidingChild="last">
      <Box fill justify="end" aria-hidden="true">
        <Box
          height="3xsmall"
          background={{
            image: `linear-gradient(to bottom, transparent, ${nextSurface})`,
          }}
        />
      </Box>
      <Box pad={{ top: 'xlarge', bottom: '3xlarge' }}>
        <PageContent>
          <Box
            alignSelf="center"
            gap="xlarge"
            width={{ width: 'full', max: 'xxlarge' }}
          >
            <Box direction="row" gap="medium" animation={entrance(0)}>
              <PageHeader
                flex
                justify="center"
                gridProps={{ columns: ['flex', 'auto'], gap: 'none' }}
                title="Design, develop and deliver"
                subtitle={
                  <Box pad={{ top: 'small' }}>
                    <Paragraph
                      margin="none"
                      size={breakpoint === 'xsmall' ? 'xlarge' : 'xxlarge'}
                    >
                      The foundations, components, and templates you need to
                      create accessible enterprise app experiences.
                    </Paragraph>
                  </Box>
                }
              />
              {illustrated && (
                <Box flex={false} justify="center" width="medium">
                  <HeroIllustration highlight={focused || hovered} />
                </Box>
              )}
            </Box>
            <Featured
              entrance={entrance}
              onHover={setHovered}
              onFocus={setFocused}
            />
          </Box>
        </PageContent>
      </Box>
    </Stack>
  );
};
