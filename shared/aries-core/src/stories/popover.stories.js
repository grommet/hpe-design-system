// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { PopoverInlineExample } from 'apps/docs/src/examples/templates/popover/PopoverInlineExample';
import { PopoverSimpleExample } from 'apps/docs/src/examples/templates/popover/PopoverSimpleExample';
import PopoverInlineSource from 'apps/docs/src/examples/templates/popover/PopoverInlineExample.js?raw';
import PopoverSimpleSource from 'apps/docs/src/examples/templates/popover/PopoverSimpleExample.js?raw';

const meta = {
  title: 'Patterns/Popover',
  parameters: {
    controls: { disable: true },
  },
};

export default meta;

export const PopoverInline = {
  render: () => <PopoverInlineExample />,
  parameters: {
    background: 'background-surface-base',
    docs: {
      source: {
        code: PopoverInlineSource,
        language: 'jsx',
        type: 'code',
      },
      canvas: {
        sourceState: 'shown',
      },
    },
  },
};

export const PopoverSimple = {
  render: () => <PopoverSimpleExample />,
  parameters: {
    docs: {
      source: {
        code: PopoverSimpleSource,
        language: 'jsx',
        type: 'code',
      },
      canvas: {
        sourceState: 'shown',
      },
    },
  },
};
