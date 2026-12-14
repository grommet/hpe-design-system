// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { ServerStyleSheet } from 'styled-components';
import { Box, Grommet } from 'grommet';
import { createServer } from 'vite';
import { hpe as hpeV5 } from 'grommet-theme-hpe-v5';
import { hpe as hpeV6 } from 'grommet-theme-hpe-v6';
import { hpe as hpeV8 } from 'grommet-theme-hpe-v8';
import { hpe as hpeV9 } from 'grommet-theme-hpe-v9';

const originalScales = [hpeV5, hpeV6, hpeV8].map(theme =>
  JSON.stringify({
    size: theme.global.size,
    edgeSize: theme.global.edgeSize,
    borderSize: theme.global.borderSize,
    radius: theme.global.radius,
    breakpoints: theme.global.breakpoints,
    page: theme.page,
    pageHeader: theme.pageHeader,
  }),
);
const { themes } = await import('./themes');

const scaleNames = ['size', 'edgeSize', 'borderSize', 'radius'] as const;
const breakpointNames = ['xsmall', 'small'] as const;

test('legacy previews use the modern global and responsive scales', () => {
  for (const theme of [themes.v0, themes.v1]) {
    for (const scale of scaleNames) {
      for (const [name, value] of Object.entries(hpeV8.global[scale])) {
        assert.equal(theme.global[scale][name], value, `${scale}.${name}`);
      }
      for (const breakpoint of breakpointNames) {
        for (const [name, value] of Object.entries(
          hpeV8.global.breakpoints[breakpoint][scale],
        )) {
          assert.equal(
            theme.global.breakpoints[breakpoint][scale][name],
            value,
            `${breakpoint}.${scale}.${name}`,
          );
        }
      }
    }
    assert.equal(theme.global.size['4xsmall'], '64px');
    assert.equal(theme.global.edgeSize['4xsmall'], '4px');
    assert.equal(theme.global.breakpoints.small.edgeSize.small, '8px');
  }
});

test('legacy previews retain non-layout styling and breakpoint thresholds', () => {
  for (const [theme, original] of [
    [themes.v0, hpeV5],
    [themes.v1, hpeV6],
  ]) {
    assert.deepEqual(theme.global.font, original.global.font);
    for (const [name, value] of Object.entries(original.global.colors)) {
      assert.deepEqual(theme.global.colors[name], value, name);
    }
    for (const [name, breakpoint] of Object.entries(original.global.breakpoints)) {
      assert.equal(theme.global.breakpoints[name].value, breakpoint.value);
    }
    assert.deepEqual(theme.pageHeader.subtitle, original.pageHeader.subtitle);
    assert.deepEqual(theme.button, original.button);
  }
});

test('legacy previews use modern page, header, and card layout defaults', () => {
  for (const theme of [themes.v0, themes.v1]) {
    assert.deepEqual(theme.page, hpeV8.page);
    for (const breakpoint of ['xsmall', 'small', 'medium', 'large', 'xlarge']) {
      assert.deepEqual(theme.pageHeader[breakpoint], hpeV8.pageHeader[breakpoint]);
    }
    assert.deepEqual(theme.pageHeader.pad, hpeV8.pageHeader.pad);
    assert.deepEqual(theme.card.footer.pad, hpeV8.card.footer.pad);
    assert.equal(theme.list.container.gap, hpeV8.list.container.gap);
    assert.equal(theme.box.border.offset, hpeV8.box.border.offset);
    assert.equal(theme.layer.border.radius, hpeV8.layer.border.radius);
  }
});

test('composition leaves the source themes and modern preview untouched', () => {
  assert.notEqual(themes.v2, hpeV8);
  for (const [name, value] of Object.entries(hpeV8.global.colors)) {
    assert.deepEqual(themes.v2.global.colors[name], value, name);
  }
  assert.deepEqual(
    [hpeV5, hpeV6, hpeV8].map(theme =>
      JSON.stringify({
        size: theme.global.size,
        edgeSize: theme.global.edgeSize,
        borderSize: theme.global.borderSize,
        radius: theme.global.radius,
        breakpoints: theme.global.breakpoints,
        page: theme.page,
        pageHeader: theme.pageHeader,
      }),
    ),
    originalScales,
  );
});

test('legacy surface aliases render their legacy colors in both modes', () => {
  for (const theme of [themes.v0, themes.v1, themes.v2]) {
    for (const mode of ['light', 'dark'] as const) {
      const sheet = new ServerStyleSheet();
      try {
        renderToString(sheet.collectStyles(React.createElement(
          Grommet,
          { theme, themeMode: mode },
          React.createElement(Box, { background: 'background-surface-tone-1' }),
        )));
        const color = theme.global.colors['background-front'];
        const expected = typeof color === 'string' ? color : color[mode];
        assert.ok(sheet.getStyleTags().toLowerCase().includes(`background-color:${expected.toLowerCase()}`));
      } finally {
        sheet.seal();
      }
    }
  }
});

test('Grommet emits modern sizing and responsive styles for legacy previews', () => {
  for (const theme of [themes.v0, themes.v1]) {
    const sheet = new ServerStyleSheet();
    try {
      renderToString(
        sheet.collectStyles(
          React.createElement(
            Grommet,
            { theme },
            React.createElement(Box, {
              width: '4xsmall',
              pad: 'small',
              border: { size: 'medium' },
              round: 'small',
            }),
          ),
        ),
      );
      const css = sheet.getStyleTags();
      assert.match(css, /width:64px/);
      assert.match(css, /padding:16px/);
      assert.match(css, /border:solid 4px/);
      assert.match(css, /border-radius:8px/);
      assert.match(css, /max-width: 768px\)[^{]*\{[^}]*padding:8px/);
      assert.match(css, /max-width: 768px\)[^{]*\{[^}]*border:solid 2px/);
      assert.match(css, /max-width: 768px\)[^{]*\{[^}]*border-radius:6px/);
    } finally {
      sheet.seal();
    }
  }
});

test('v3 renders using the v9 theme and its v3 surface colors', () => {
  assert.equal(themes.v3, hpeV9);
  const sheet = new ServerStyleSheet();
  try {
    renderToString(
      sheet.collectStyles(
        React.createElement(
          Grommet,
          { theme: themes.v3, themeMode: 'light' },
          React.createElement(Box, { background: 'background-surface-tone-1' }),
        ),
      ),
    );
    assert.match(sheet.getStyleTags(), /background-color:#f7f7f7/i);
  } finally {
    sheet.seal();
  }
});

test('ContentPane preserves legacy containment and respects explicit overrides', async () => {
  const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
  try {
    const { default: ContentPane } = await server.ssrLoadModule('/src/components/ContentPane/index.jsx');
    const { BackgroundContext } = await server.ssrLoadModule('/src/contexts/BackgroundContext.jsx');
    const renderPane = (modernSurfaces: boolean, backgroundBack: boolean, props = {}) => {
      const sheet = new ServerStyleSheet();
      try {
        const html = renderToString(sheet.collectStyles(React.createElement(
          Grommet,
          { theme: themes.v3 },
          React.createElement(
            BackgroundContext.Provider,
            { value: { modernSurfaces, backgroundBack } },
            React.createElement(ContentPane, { 'data-testid': 'pane', ...props }, 'content'),
          ),
        )));
        const className = html.match(/data-testid="pane" class="[^"]* (\w+)"/)?.[1];
        assert.ok(className);
        const rule = sheet.getStyleTags().match(new RegExp(`\\.${className}\\{([^}]+)\\}`));
        assert.ok(rule);
        return rule[1];
      } finally {
        sheet.seal();
      }
    };
    const legacy = renderPane(false, true, { containOnModern: false });
    assert.match(legacy, /background-color:/);
    assert.match(legacy, /padding:/);
    assert.match(legacy, /border-radius:/);
    const modern = renderPane(true, true, { containOnModern: false });
    assert.doesNotMatch(modern, /background-color:|padding:|border-radius:/);
    assert.doesNotMatch(renderPane(false, false), /background-color:|padding:|border-radius:/);
    assert.doesNotMatch(renderPane(false, true, { contain: false }), /background-color:|padding:|border-radius:/);
    assert.match(renderPane(true, true, { containOnModern: false, contain: true }), /background-color:/);
    const overrides = renderPane(true, true, {
      containOnModern: false, background: 'background-info', pad: 'small', round: 'small',
    });
    assert.match(overrides, /background-color:/);
    assert.match(overrides, /padding:/);
    assert.match(overrides, /border-radius:/);
  } finally {
    await server.close();
  }
});
