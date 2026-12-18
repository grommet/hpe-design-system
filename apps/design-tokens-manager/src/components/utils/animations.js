// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
const skeletonAnimation = [];

for (let index = 0; index < 20; index += 1) {
  const duration = 1000;
  skeletonAnimation.push({
    type: index % 2 === 0 ? 'fadeOut' : 'fadeIn',
    delay: index * duration,
    duration,
  });
}

const skeleton = {
  animation: skeletonAnimation,
  // Skeleton color decision: https://github.com/grommet/hpe-design-system/issues/6680
  colors: {
    dark: ['inherit', 'background-surface-tone-1', 'background-surface-tone-2'],
    light: [
      'inherit',
      'background-surface-tone-1',
      'background-surface-tone-2',
    ],
  },
  depth: 3,
  message: { start: 'Loading...', end: 'Ready' },
};

const cardAnimation = index => {
  return {
    type: 'fadeIn',
    delay: index * 75,
    duration: 700,
  };
};

const tableAnimation = 'fadeIn';

export { cardAnimation, skeleton, tableAnimation };
