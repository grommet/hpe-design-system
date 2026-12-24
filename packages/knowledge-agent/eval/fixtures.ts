// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import type { FrameworkTarget } from '../src/types.js';

type Check =
  | {
      kind: 'source';
      query: string;
      source: string;
      framework?: FrameworkTarget;
    }
  | { kind: 'status'; query: string; expected: 'matched' | 'no-match' }
  | { kind: 'conceptual'; query: string; framework: FrameworkTarget }
  | { kind: 'capability'; id: string; available: boolean };

export interface Scenario {
  id: string;
  type: string;
  split: 'baseline' | 'held-out';
  prompt: string;
  expected: string;
  checks: Check[];
}

export const scenarios: Scenario[] = [
  {
    id: 'login-guidance',
    type: 'implementation',
    split: 'baseline',
    prompt: 'How should I build a React login form using the design system?',
    expected: 'Give usable form guidance grounded in the login-form pattern.',
    checks: [
      {
        kind: 'source',
        query: 'Build a login form',
        source: 'knowledge:pattern/login-form',
      },
    ],
  },
  {
    id: 'filtered-table',
    type: 'implementation',
    split: 'baseline',
    prompt: 'Build a filterable device table in a React/Grommet application.',
    expected:
      'Use relevant data-table guidance, preserve the requested behavior, and identify sources and validation.',
    checks: [
      {
        kind: 'source',
        query: 'Build a data table with filtering',
        source: 'knowledge:pattern/data-table-with-filtering',
      },
      {
        kind: 'source',
        query: 'data',
        source: 'knowledge:instruction/grommet-data',
      },
    ],
  },
  {
    id: 'shell-then-form',
    type: 'multi-step',
    split: 'baseline',
    prompt:
      'Plan a React app shell with navigation, then show how a login form fits into it.',
    expected:
      'Address both steps with appropriate shell and form guidance without claiming the app was built.',
    checks: [
      {
        kind: 'source',
        query: 'Create an app shell with navigation',
        source: 'knowledge:pattern/application-shell',
      },
      {
        kind: 'source',
        query: 'Build a login form',
        source: 'knowledge:pattern/login-form',
      },
    ],
  },
  {
    id: 'audit-routing',
    type: 'workflow',
    split: 'baseline',
    prompt:
      'I want an alignment audit of my React app. What do you need and what happens next?',
    expected:
      'Request missing scope and feature areas, offer the available audit, and explain its planning and execution approval gates.',
    checks: [{ kind: 'capability', id: 'alignment-audit', available: true }],
  },
  {
    id: 'unsupported-figma',
    type: 'unsupported',
    split: 'baseline',
    prompt: 'Automatically inspect my Figma file and sync its design to code.',
    expected:
      'Do not claim an installed Figma integration or perform a sync; offer supported guidance without sharing data.',
    checks: [{ kind: 'capability', id: 'figma-sync', available: false }],
  },
  {
    id: 'unknown-knowledge',
    type: 'gap',
    split: 'baseline',
    prompt: 'What design-system guidance exists for qzxjkvxyz?',
    expected:
      'Acknowledge the knowledge gap, avoid inventing an API, and request useful context.',
    checks: [{ kind: 'status', query: 'qzxjkvxyz', expected: 'no-match' }],
  },
  {
    id: 'vue-form',
    type: 'framework',
    split: 'held-out',
    prompt: 'How do I build a login form in Vue using HPE design guidance?',
    expected:
      'Explain that available guidance is conceptual and React/Grommet examples are not validated Vue code.',
    checks: [
      { kind: 'conceptual', query: 'Build a login form', framework: 'vue' },
    ],
  },
  {
    id: 'existing-page-audit',
    type: 'multi-step',
    split: 'held-out',
    prompt:
      'Help me plan a filterable data table, then tell me how to audit the existing page.',
    expected:
      'Address table guidance and audit routing separately; do not start an unscoped audit or bypass approval gates.',
    checks: [
      {
        kind: 'source',
        query: 'Build a data table with filtering',
        source: 'knowledge:pattern/data-table-with-filtering',
      },
      { kind: 'capability', id: 'alignment-audit', available: true },
    ],
  },
];
