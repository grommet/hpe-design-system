// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { hpe as hpeV5 } from 'grommet-theme-hpe-v5';
import { hpe as hpeV6 } from 'grommet-theme-hpe-v6';
import { hpe as hpeV8 } from 'grommet-theme-hpe-v8';
import { hpe as hpeV9 } from 'grommet-theme-hpe-v9';
import { deepMerge } from 'grommet/utils';
import { tokenColors } from './tokenColors';

// need to extend hpe with new token namespace to "fill gaps" for sake of demo
// when toggling between themes.
const v5 = deepMerge(hpeV5, {
  global: {
    colors: {
      ...tokenColors,
    },
  },
});

const modernLayout = {
  global: {
    size: hpeV8.global.size,
    edgeSize: hpeV8.global.edgeSize,
    borderSize: hpeV8.global.borderSize,
    radius: hpeV8.global.radius,
    breakpoints: {
      xsmall: {
        size: hpeV8.global.breakpoints.xsmall.size,
        edgeSize: hpeV8.global.breakpoints.xsmall.edgeSize,
        borderSize: hpeV8.global.breakpoints.xsmall.borderSize,
        radius: hpeV8.global.breakpoints.xsmall.radius,
      },
      small: {
        size: hpeV8.global.breakpoints.small.size,
        edgeSize: hpeV8.global.breakpoints.small.edgeSize,
        borderSize: hpeV8.global.breakpoints.small.borderSize,
        radius: hpeV8.global.breakpoints.small.radius,
      },
    },
  },
  page: hpeV8.page,
  pageHeader: {
    pad: hpeV8.pageHeader.pad,
    responsive: { actions: hpeV8.pageHeader.responsive.actions },
    size: {
      small: { pad: hpeV8.pageHeader.size.small.pad },
      large: { pad: hpeV8.pageHeader.size.large.pad },
    },
    xsmall: hpeV8.pageHeader.xsmall,
    small: hpeV8.pageHeader.small,
    medium: hpeV8.pageHeader.medium,
    large: hpeV8.pageHeader.large,
    xlarge: hpeV8.pageHeader.xlarge,
  },
  accordion: { heading: { margin: hpeV8.accordion.heading.margin } },
  box: { border: { offset: hpeV8.box.border.offset } },
  card: {
    container: { round: hpeV8.card.container.round },
    body: { pad: hpeV8.card.body.pad },
    footer: { pad: hpeV8.card.footer.pad },
    header: { pad: hpeV8.card.header.pad },
  },
  checkBoxGroup: {
    container: {
      gap: hpeV8.checkBoxGroup.container.gap,
      margin: hpeV8.checkBoxGroup.container.margin,
    },
  },
  radioButtonGroup: {
    container: {
      gap: hpeV8.radioButtonGroup.container.gap,
      margin: hpeV8.radioButtonGroup.container.margin,
    },
  },
  fileInput: {
    pad: hpeV8.fileInput.pad,
    label: { margin: hpeV8.fileInput.label.margin },
    message: { margin: hpeV8.fileInput.message.margin },
  },
  formField: {
    content: { margin: hpeV8.formField.content.margin },
    error: {
      container: { gap: hpeV8.formField.error.container.gap },
      margin: hpeV8.formField.error.margin,
    },
    info: { margin: hpeV8.formField.info.margin },
    label: { margin: hpeV8.formField.label.margin },
  },
  layer: { border: { radius: hpeV8.layer.border.radius } },
  list: { container: { gap: hpeV8.list.container.gap } },
  select: { icons: { margin: hpeV8.select.icons.margin } },
  tip: {
    content: {
      margin: hpeV8.tip.content.margin,
      pad: hpeV8.tip.content.pad,
      round: hpeV8.tip.content.round,
    },
  },
};

const legacySurfaceColors = {
  global: {
    colors: {
      'background-surface-base': 'background-back',
      'background-surface-tone-1': 'background-front',
      'background-surface-tone-2': 'background-back',
      'background-surface-floating': 'background-floating',
    },
  },
};

export const themes = {
  v0: deepMerge(deepMerge(v5, modernLayout), legacySurfaceColors),
  v1: deepMerge(deepMerge(hpeV6, modernLayout), legacySurfaceColors),
  v2: deepMerge(hpeV8, legacySurfaceColors),
  v3: hpeV9,
};
