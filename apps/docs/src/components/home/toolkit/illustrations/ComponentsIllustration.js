// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
/* eslint-disable max-len */
import React from 'react';
import { IllustrationSvg, Lift, useGradientId } from './motion';
import { useArtworkColors } from './palette';

// The four tiles are one shape, drawn back to front. `x` and `y` place each
// tile.
const tiles = [
  { x: 0, y: 0 },
  { x: 51.744, y: 30.964 },
  { x: -54.16, y: 32.775 },
  { x: -3.216, y: 65.174 },
];

// One gradient runs across all four tiles, so each tile's copy is offset by
// the tile's position.
const gradient = { x1: 55.9979, y1: 123.561, x2: 101.452, y2: 5.91218 };

const TileStops = () => {
  const { cyan, green, purple } = useArtworkColors();

  return (
    <>
      <stop stopColor={purple} />
      <stop offset="0.075" stopColor="#708DFA" />
      <stop offset="0.20151" stopColor="#6AB2F8" />
      <stop offset="0.284083" stopColor="#65CEF7" />
      <stop offset="0.3444" stopColor="#62DFF6" />
      <stop offset="0.397954" stopColor={cyan} />
      <stop offset="0.61" stopColor="#3FDBD1" />
      <stop offset="1" stopColor={green} />
    </>
  );
};

const PlateStops = () => (
  <>
    <stop stopColor="white" stopOpacity="0.12" />
    <stop offset="1" stopColor="white" stopOpacity="0" />
  </>
);

export const ComponentsIllustration = props => {
  const id = useGradientId();
  const { brand } = useArtworkColors();

  return (
    <IllustrationSvg {...props}>
      {/* The tiles rise together while the lower plate drops. */}
      <Lift $by={-4}>
        <path
          d="M13.9175 142.82C3.36082 136.649 3.36083 121.392 13.9175 115.221L81.9118 75.4736C91.8785 69.6475 104.212 69.6475 114.179 75.4737L182.173 115.221C192.73 121.392 192.73 136.649 182.173 142.82L114.179 182.567C104.212 188.393 91.8785 188.393 81.9118 182.567L13.9175 142.82Z"
          opacity="0.56"
          fill={`url(#${id}-paint0)`}
          stroke="currentColor"
          strokeWidth="2"
        />
      </Lift>
      <path
        d="M13.9175 123.239C3.36082 117.068 3.36083 101.811 13.9175 95.64L81.9118 55.8926C91.8785 50.0664 104.212 50.0664 114.179 55.8926L182.173 95.64C192.73 101.811 192.73 117.068 182.173 123.239L114.179 162.986C104.212 168.812 91.8785 168.812 81.9118 162.986L13.9175 123.239Z"
        opacity="0.85"
        fill={`url(#${id}-paint1)`}
        stroke="currentColor"
        strokeWidth="2"
      />
      <Lift $by={8}>
        {tiles.map(({ x, y }, index) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <path
              d="M62.0931 45.2935C62.2309 46.8623 63.3891 48.2802 65.2015 49.3267L65.2129 49.3328C65.2137 49.3332 65.2142 49.3341 65.2142 49.335C65.2142 49.3359 65.2147 49.3367 65.2155 49.3371L92.6001 65.1475C92.6005 65.1477 92.601 65.1474 92.601 65.147C92.601 65.1465 92.6014 65.1463 92.6018 65.1465L92.639 65.1675C94.7243 66.3714 97.4597 66.9741 100.196 66.9741C102.932 66.9741 105.666 66.3713 107.751 65.1675L107.788 65.1469C107.788 65.1465 107.789 65.1471 107.789 65.1479C107.789 65.1488 107.79 65.1494 107.791 65.1489L135.178 49.3371C135.179 49.3367 135.179 49.3359 135.179 49.335C135.179 49.3341 135.18 49.3332 135.18 49.3328L135.192 49.3267C137.115 48.216 138.303 46.6869 138.315 45.003C138.315 44.9892 138.326 44.978 138.34 44.978C138.353 44.978 138.365 44.9892 138.365 45.0029V61.3657C138.364 63.0847 137.158 64.6369 135.217 65.7573L135.181 65.7776C135.18 65.7781 135.179 65.7775 135.179 65.7764C135.179 65.7753 135.178 65.7746 135.177 65.7752L107.791 81.5867C107.79 81.5871 107.789 81.588 107.789 81.5889C107.789 81.5898 107.789 81.5906 107.788 81.5911L107.777 81.5981C105.682 82.8074 102.938 83.4116 100.196 83.4116C97.4532 83.4116 94.7084 82.8075 92.6136 81.5981L92.603 81.5916C92.6017 81.5908 92.601 81.5894 92.601 81.5879C92.601 81.5864 92.6001 81.585 92.5988 81.5842L65.2163 65.7751C65.2154 65.7746 65.2142 65.7753 65.2142 65.7764C65.2142 65.7775 65.2131 65.7781 65.2121 65.7776L65.1771 65.7573C63.2365 64.6369 62.029 63.0848 62.0287 61.3657V45.004C62.0287 44.9896 62.0403 44.978 62.0546 44.978C62.0685 44.978 62.0799 44.989 62.0805 45.0028L62.0931 45.2935Z"
              fill="#00E0AF"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinejoin="round"
              paintOrder="stroke"
            />
            <rect
              width="31.682"
              height="16.3873"
              transform="matrix(0.866025 0.5 0 1 65.1143 49.3906)"
              fill={brand}
            />
            <path
              d="M61.9795 45.0205C61.9795 46.7271 63.1776 48.2721 65.1147 49.3904V65.7777C63.1776 64.6593 61.9795 63.1143 61.9795 61.4078V45.0205Z"
              fill={brand}
            />
            <path
              d="M100.121 22C102.99 22 105.913 22.6292 108.191 23.9443L135.628 39.7852C137.9 41.0971 139.263 42.9568 139.263 45.0215C139.263 47.086 137.9 48.945 135.628 50.2568L108.191 66.0977C105.913 67.4128 102.99 68.042 100.121 68.042C97.2528 68.042 94.3298 67.4128 92.0519 66.0977L64.6144 50.2568C62.3425 48.945 60.9798 47.086 60.9796 45.0215C60.9796 42.9568 62.3423 41.0971 64.6144 39.7852L92.0519 23.9443C94.3298 22.6292 97.2528 22 100.121 22Z"
              fill={`url(#${id}-tile-${index})`}
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M92.6376 24.9976C96.8178 22.5841 103.595 22.5841 107.776 24.9976L135.213 40.8386C139.393 43.2521 139.393 47.165 135.213 49.5785L107.776 65.4195C103.595 67.833 96.8178 67.833 92.6376 65.4195L65.2002 49.5785C61.0199 47.165 61.0199 43.2521 65.2002 40.8386L92.6376 24.9976Z"
              fill={`url(#${id}-tile-${index})`}
            />
          </g>
        ))}
      </Lift>
      <defs>
        <linearGradient
          id={`${id}-paint0`}
          x1="50.6394"
          y1="163.157"
          x2="114.088"
          y2="71.1039"
          gradientUnits="userSpaceOnUse"
        >
          <PlateStops />
        </linearGradient>
        <linearGradient
          id={`${id}-paint1`}
          x1="50.6394"
          y1="143.576"
          x2="114.088"
          y2="51.5229"
          gradientUnits="userSpaceOnUse"
        >
          <PlateStops />
        </linearGradient>
        {tiles.map(({ x, y }, index) => (
          <linearGradient
            key={`${x}-${y}`}
            id={`${id}-tile-${index}`}
            x1={gradient.x1 - x}
            y1={gradient.y1 - y}
            x2={gradient.x2 - x}
            y2={gradient.y2 - y}
            gradientUnits="userSpaceOnUse"
          >
            <TileStops />
          </linearGradient>
        ))}
      </defs>
    </IllustrationSvg>
  );
};
