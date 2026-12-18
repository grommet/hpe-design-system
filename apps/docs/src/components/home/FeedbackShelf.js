// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useContext, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import styled, { ThemeContext } from 'styled-components';
import {
  AnnounceContext,
  Avatar,
  Box,
  Button,
  CheckBox,
  Stepper,
  Tab,
  Tabs,
  Text,
} from 'grommet';
import {
  StatusCritical,
  StatusGood,
  StatusUnknown,
  StatusWarning,
} from '@hpe-design/icons-grommet';
import { useInert } from '@shared/hooks';
import {
  CheckBoxGroupPreview,
  PaginationPreview,
  RadioButtonGroupPreview,
  RangeInputPreview,
} from '../../examples/cardPreviews';

// A real toast would open a layer outside the decorative shelf.
const Saved = () => {
  const { notification } = useContext(ThemeContext);
  const { close, container, iconContainer, normal, toast } = notification;
  const { icon: StatusIcon } = normal;
  const { icon: CloseIcon } = close;

  return (
    <Box
      {...container}
      align="center"
      background={normal.toast.background}
      direction="row"
      elevation={toast.container.elevation}
      gap={notification.gap}
    >
      <Box direction="row" align="center">
        <Box {...iconContainer}>
          <StatusIcon color={normal.color} />
        </Box>
        <Text {...notification.title}>Saved</Text>
      </Box>
      <CloseIcon />
    </Box>
  );
};

const fade = ({ $left }) =>
  `linear-gradient(to ${$left ? 'left' : 'right'}, currentColor, transparent)`;

const ShelfSide = styled(Box)`
  -webkit-mask-image: ${fade};
  mask-image: ${fade};
`;

const steps = ['Design', 'Develop', 'Deliver'];
// Button announces its busy and success states outside the inert subtree.
const noAnnouncement = () => {};

const useFeedback = animate => {
  const [phase, setPhase] = useState('initial');

  useEffect(() => {
    if (!animate) return undefined;
    setPhase('initial');
    const timers = [
      setTimeout(() => setPhase('enabled'), 1200),
      setTimeout(() => setPhase('busy'), 1800),
      setTimeout(() => setPhase('success'), 3000),
      setTimeout(() => setPhase('done'), 4200),
    ];
    return () => timers.forEach(clearTimeout);
  }, [animate]);

  return animate ? phase : 'done';
};

export const FeedbackShelf = ({ entrance }) => {
  const ref = useInert();
  const theme = useContext(ThemeContext);
  const phase = useFeedback(!!entrance);
  const current = ['success', 'done'].includes(phase) ? 2 : 1;
  const profile = (
    <Box key="profile" align="center" direction="row" gap="small">
      <Avatar background="background-contrast" size="large">
        <Text color="text-strong" size={theme.avatar.text.size.large}>
          JS
        </Text>
      </Avatar>
      <CheckBox toggle readOnly checked={phase !== 'initial'} />
    </Box>
  );
  const flow = (
    <Box key="flow" align="center" gap="small">
      <Box flex={false}>
        <Stepper
          clickableSteps={false}
          currentStep={steps[current]}
          direction="vertical"
          steps={steps.map((title, index) => ({
            id: title,
            title,
            ...(index < current && { status: 'completed' }),
          }))}
        />
      </Box>
      <Button
        secondary
        label="Button"
        busy={phase === 'busy'}
        success={phase === 'success'}
      />
    </Box>
  );
  const tabs = (
    <Box key="tabs" flex={false} width={{ min: 'xsmall', max: 'none' }}>
      <Tabs>
        {[1, 2, 3].map(tab => (
          <Tab key={tab} title={`Tab ${tab}`} />
        ))}
      </Tabs>
    </Box>
  );
  const status = (
    <Box key="status" direction="row" gap="xsmall">
      <StatusGood color="icon-ok" />
      <StatusWarning color="icon-warning" />
      <StatusCritical color="icon-critical" />
      <StatusUnknown color="icon-unknown" />
    </Box>
  );

  // Keep the nearest column centered in the available space. Further
  // columns retain their width and run out under the mask.
  const side = (left, columns) => (
    <ShelfSide
      $left={left}
      direction={left ? 'row-reverse' : 'row'}
      flex
      gap="small"
      overflow="hidden"
    >
      {columns.map((tiles, column) => (
        <Box
          key={tiles[0].key}
          flex={false}
          gap="small"
          width={column === 0 ? { width: 'small', max: '100%' } : 'small'}
        >
          {tiles.map(tile => (
            <Box
              key={tile.key}
              align={left ? 'end' : 'start'}
              animation={entrance?.(3 + column)}
              background="background-surface-tone-1"
              flex
              overflow="hidden"
              pad="medium"
              round="medium"
            >
              <Box
                align="center"
                flex
                justify="center"
                width={{ width: '100%', min: 'min-content', max: 'none' }}
              >
                {tile}
              </Box>
            </Box>
          ))}
        </Box>
      ))}
    </ShelfSide>
  );

  return (
    <AnnounceContext.Provider value={noAnnouncement}>
      <Box ref={ref} fill direction="row" gap="xlarge" aria-hidden="true">
        {side(true, [
          [<Saved key="saved" />, profile],
          [<RangeInputPreview key="range" />, tabs],
          [<CheckBoxGroupPreview key="checkboxes" />],
        ])}
        <Box flex={{ shrink: 1 }} width="large" />
        {side(false, [
          [flow],
          [status, <PaginationPreview key="pages" />],
          [<RadioButtonGroupPreview key="radios" />],
        ])}
      </Box>
    </AnnounceContext.Provider>
  );
};

FeedbackShelf.propTypes = {
  entrance: PropTypes.func,
};
