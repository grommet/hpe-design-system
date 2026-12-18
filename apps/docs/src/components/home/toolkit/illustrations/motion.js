// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { useId } from 'react';
import styled, { css } from 'styled-components';
import { normalizeColor } from 'grommet/utils';

// Illustration parts read this custom property: 0 at rest, 1 while the card
// around them is hovered or has keyboard focus.
const ACTIVE = '--toolkit-illustration-active';

export const active = `var(${ACTIVE}, 0)`;

// Add to the interactive element that contains an illustration.
export const activatesIllustration = css`
  &:hover,
  &:focus-visible {
    ${ACTIVE}: 1;
  }
`;

// The theme has no motion tokens. This is the timing of the one transition it
// defines, the Card's hover shadow, so a card and its illustration move as one.
export const transition = property => `${property} 0.3s ease-in-out`;

export const stillWhenMotionReduced = css`
  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`;

// Gradient ids must be unique in the document, and an illustration can be on
// the page more than once.
export const useGradientId = () =>
  `toolkit-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

// The ink, meaning the outlines and dark faces, is currentColor. It is pinned
// to the light value of icon-strong, so the lines stay dark in dark mode as
// they do in the source artwork.
export const IllustrationSvg = styled.svg.attrs({
  viewBox: '0 0 196 196',
  fill: 'none',
  'aria-hidden': true,
  focusable: false,
})`
  display: block;
  width: 100%;
  height: auto;
  color: ${({ theme }) => normalizeColor('icon-strong', theme, false)};
`;

// Raises its children by `$by` artwork units while active.
export const Lift = styled.g`
  transform: translateY(calc(${active} * ${({ $by }) => -$by}px));
  transition: ${transition('transform')};
  ${stillWhenMotionReduced}
`;
