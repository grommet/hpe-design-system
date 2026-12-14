// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import PropTypes from 'prop-types';
import { ThemeContext } from 'styled-components';
// eslint-disable-next-line import/no-unresolved
import { dark, light } from 'hpe-design-tokens/grommet';
import { describe, expect, it, vi } from 'vitest';
import { BackgroundSwatch, SurfaceSwatch } from './ColorSwatches';

vi.mock('grommet', () => {
  const Box = ({ background, border, children }) => (
    <div data-background={background} data-border={border?.color}>
      {children}
    </div>
  );
  Box.propTypes = {
    background: PropTypes.string,
    border: PropTypes.shape({ color: PropTypes.string }),
    children: PropTypes.node,
  };
  const Grid = ({ children }) => <div>{children}</div>;
  Grid.propTypes = { children: PropTypes.node };
  const Text = ({ children }) => <span>{children}</span>;
  Text.propTypes = { children: PropTypes.node };
  return { Box, Grid, Text };
});

vi.mock('../../../components', () => ({
  structuredTokens: { semantic: { color: {} } },
  getTokens: () => [
    { id: 'hpe.color.background.hover', value: '#111111' },
    { id: 'hpe.color.background.info', value: '#222222' },
    { id: 'hpe.color.background.primary.strong', value: '#333333' },
  ],
}));

const valuesByLabel = (component, attribute = 'background') => {
  const container = document.createElement('div');
  container.innerHTML = renderToStaticMarkup(component);
  return Object.fromEntries(
    Array.from(container.querySelectorAll('span'), label => [
      label.textContent,
      label.parentElement.parentElement.firstElementChild.dataset[attribute],
    ]),
  );
};

describe('surface color swatches', () => {
  it.each([
    ['light', light],
    ['dark', dark],
  ])('resolves surface tokens in %s mode', (mode, tokens) => {
    const renderInMode = component =>
      valuesByLabel(
        <ThemeContext.Provider value={{ dark: mode === 'dark' }}>
          {component}
        </ThemeContext.Provider>,
      );
    const colors = tokens.hpe.color.background;
    expect(renderInMode(<BackgroundSwatch />)).toMatchObject({
      'background.surface.base': colors['surface-base'],
      'background.hover': '#111111',
      'background.info': '#222222',
      'background.primary.strong': '#333333',
    });
    expect(renderInMode(<SurfaceSwatch />)).toEqual({
      'background.surface.base': colors['surface-base'],
      'background.surface.tone.1': colors['surface-tone-1'],
      'background.surface.floating': colors['surface-floating'],
      'background.surface.tone.2': colors['surface-tone-2'],
    });

  });

  it('outlines the base and tone 2 surface swatches', () => {
    expect(valuesByLabel(<SurfaceSwatch />, 'border')).toMatchObject({
      'background.surface.base': 'border-weak',
      'background.surface.tone.2': 'border-weak',
    });
  });
});
