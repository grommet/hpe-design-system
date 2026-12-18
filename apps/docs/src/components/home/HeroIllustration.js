// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useContext, useId } from 'react';
import PropTypes from 'prop-types';
import styled, { keyframes, ThemeContext } from 'styled-components';
import { normalizeColor } from 'grommet/utils';
import { Deliver } from '@hpe-design/icons-grommet';
import { featured } from '../../data';
import { duration, stagger } from './heroMotion';

// One rounded tile, projected onto a 30-degree grid in SVG coordinates.
const face = `M -66.0641 0 A 24.4949 14.1421 0 0 1 -58.8897 -10
  L -17.3205 -34 A 24.4949 14.1421 0 0 1 0 -38.1421
  A 24.4949 14.1421 0 0 1 17.3205 -34 L 58.8897 -10
  A 24.4949 14.1421 0 0 1 66.0641 0 A 24.4949 14.1421 0 0 1 58.8897 10
  L 17.3205 34 A 24.4949 14.1421 0 0 1 0 38.1421
  A 24.4949 14.1421 0 0 1 -17.3205 34 L -58.8897 10
  A 24.4949 14.1421 0 0 1 -66.0641 0 Z`;
const edge = `M -66.0641 0 V 22 A 24.4949 14.1421 0 0 0 -58.8897 32
  L -17.3205 56 A 24.4949 14.1421 0 0 0 0 60.1421
  A 24.4949 14.1421 0 0 0 17.3205 56 L 58.8897 32
  A 24.4949 14.1421 0 0 0 66.0641 22 V 0`;
const rightSide = `M 66.0641 0 A 24.4949 14.1421 0 0 1 58.8897 10
  L 17.3205 34 A 24.4949 14.1421 0 0 1 0 38.1421
  V 60.1421 A 24.4949 14.1421 0 0 0 17.3205 56 L 58.8897 32
  A 24.4949 14.1421 0 0 0 66.0641 22 Z`;

const grid = Array.from({ length: 26 }, (_, index) => {
  const y = (index - 13) * 22;
  const rise = 192 / Math.sqrt(3);
  return `M -192 ${y - rise} L 192 ${y + rise}
          M -192 ${y + rise} L 192 ${y - rise}`;
}).join(' ');

const tiles = [...featured, { name: 'Deliver', icon: Deliver }];
const positions = ['-95.2628 33', '95.2628 33', '0 88'];

const appear = keyframes`
  from { opacity: 0; }
`;
const land = keyframes`
  from { opacity: 0; transform: translateY(calc(-1 * var(--drop))); }
`;
const Part = styled.g`
  @media (prefers-reduced-motion: no-preference) {
    --drop: ${({ theme }) => theme.global.edgeSize.small};
    animation: ${({ $land }) => ($land ? land : appear)} ${duration}ms
      ${({ $step }) => $step * stagger}ms backwards;
  }
`;

const Lift = styled.g`
  ${({ $lifted }) => $lifted && 'transform: translateY(-11px);'}
  @media (prefers-reduced-motion: no-preference) {
    transition: transform 300ms ease-in-out;
  }
`;

const AlphaMask = styled.mask`
  mask-type: alpha;
`;

export const HeroIllustration = ({ highlight }) => {
  const theme = useContext(ThemeContext);
  const id = useId().replace(/[^\w-]/g, '');
  // Like the Figma covers, keep the artwork light in both modes. Only the
  // outline on the page itself follows the surrounding surface.
  const color = token => normalizeColor(token, theme, false);
  const outline = color('icon-strong');
  const mark = normalizeColor('border-strong', theme);
  const green = color('decorative-green');
  const shade = color('decorative-neutral');

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="-192 -186 384 360"
      width="100%"
    >
      <defs>
        <linearGradient id={`${id}-hue`} x1="0" x2="1" y1="1" y2="0">
          <stop offset="0" stopColor={color('decorative-purple')} />
          <stop offset="0.5" stopColor={color('decorative-cyan')} />
          <stop offset="1" stopColor={green} />
        </linearGradient>
        <linearGradient
          href={`#${id}-hue`}
          id={`${id}-floor`}
          gradientUnits="userSpaceOnUse"
          x1="-192"
          x2="192"
          y1="0"
          y2="0"
        />
        <linearGradient id={`${id}-shade`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0.4" stopColor={shade} stopOpacity="0" />
          <stop
            offset="1"
            stopColor={shade}
            stopOpacity={theme.global.opacity.medium}
          />
        </linearGradient>
        <radialGradient
          id={`${id}-reach`}
          gradientUnits="userSpaceOnUse"
          cx="0"
          cy="55"
          r="192"
        >
          <stop offset="0.35" stopOpacity={theme.global.opacity.strong} />
          <stop offset="1" stopOpacity="0" />
        </radialGradient>
        <AlphaMask id={`${id}-fade`}>
          <rect
            x="-192"
            y="-186"
            width="384"
            height="360"
            fill={`url(#${id}-reach)`}
          />
        </AlphaMask>
        <g id={`${id}-sides`} strokeWidth="2" strokeLinejoin="round">
          <path d={edge} fill={color('decorative-brand')} />
          <path d={rightSide} fill={green} />
          <path d={edge} fill="none" stroke={outline} strokeLinecap="round" />
        </g>
        <g id={`${id}-tile`}>
          <use href={`#${id}-sides`} />
          <path d={face} fill={color('background-surface-base')} />
          <path d={face} fill={`url(#${id}-shade)`} />
          <path d={face} fill="none" stroke={outline} strokeWidth="2" />
        </g>
      </defs>
      <Part $step={1}>
        <path
          d={grid}
          fill="none"
          mask={`url(#${id}-fade)`}
          stroke={`url(#${id}-floor)`}
        />
      </Part>
      <Part $step={5}>
        <path
          d={face}
          fill={mark}
          fillOpacity={theme.global.opacity.weak}
          stroke={mark}
          strokeDasharray="6 7"
          strokeLinecap="round"
          strokeWidth="2"
        />
      </Part>
      {tiles.map(({ name, icon: Icon }, index) => (
        <Part key={name} $step={2 + index} $land>
          <Lift $lifted={highlight === name}>
            <g transform={`translate(${positions[index]})`}>
              <use href={`#${id}-tile`} />
              <g transform="scale(1.2247 0.7071)">
                <svg x="-20" y="-20" width="40" height="40" viewBox="0 0 40 40">
                  <Icon aria-hidden="true" color={outline} size="100%" />
                </svg>
              </g>
            </g>
          </Lift>
        </Part>
      ))}
      {[-48.8579, -28.9052, -8.9526, 11].map((y, index) => (
        <Part key={y} $step={7 + index / 2}>
          <circle cy={y} fill={green} r="4" />
        </Part>
      ))}
      <Part $step={6} $land>
        <g transform="translate(0 -121)">
          <use href={`#${id}-sides`} />
          <path
            d={face}
            fill={`url(#${id}-hue)`}
            stroke={outline}
            strokeWidth="2"
          />
        </g>
      </Part>
    </svg>
  );
};

HeroIllustration.propTypes = {
  highlight: PropTypes.string,
};
