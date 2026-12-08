// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { it } from 'node:test';
import yaml from 'yaml';

it('keeps stable and alpha publishing on separate events and gates alpha', () => {
  const workflow = yaml.parse(
    fs.readFileSync(
      new URL(
        '../.github/workflows/design-tokens-publish.yml',
        import.meta.url,
      ),
      'utf8',
    ),
  );
  assert.deepEqual(workflow.on.push.branches, [
    'hpe-design-tokens-v3.0.0-alpha',
  ]);
  assert.ok(workflow.on.workflow_dispatch);
  assert.match(workflow.jobs.publish.if, /workflow_dispatch/);
  assert.match(
    workflow.jobs['alpha-candidate'].if,
    /github\.event_name == 'push'/,
  );
  assert.match(
    workflow.jobs['alpha-publish'].if,
    /github\.event_name == 'push'/,
  );
  assert.match(
    workflow.jobs['alpha-publish'].if,
    /DESIGN_TOKENS_ALPHA_PUBLISH_ENABLED == 'true'/,
  );
  assert.equal(workflow.jobs['alpha-publish'].needs, 'alpha-candidate');
  assert.equal(workflow.jobs['alpha-publish'].concurrency.queue, 'max');
  assert.equal(
    workflow.jobs['alpha-candidate'].permissions['id-token'],
    undefined,
  );
  assert.equal(workflow.jobs['alpha-publish'].permissions['id-token'], 'write');
});
