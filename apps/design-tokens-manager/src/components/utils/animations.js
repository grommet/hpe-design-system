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
  // Decision for #6680: these use the surface design tokens, not the earlier
  // background colors. Grommet applies the entries as the fills of boxes
  // nested inside a loading pane, one entry for each depth, so they alternate
  // as containers do: the pane inherits, a filled box in it takes tone 1, and
  // a filled box inside that takes tone 2.
  // This order suits a pane that sits on the page. In a pane with `contain`
  // the first fill matches the pane, as it did with the earlier colors.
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
