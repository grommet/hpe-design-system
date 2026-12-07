// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { Grommet } from 'grommet';
import { render, screen } from '@testing-library/react';
import { GlobalHeader } from '..';

describe('GlobalHeader', () => {
  it('renders caller-provided identity and actions', () => {
    render(
      <Grommet>
        <GlobalHeader
          identity={<a href="/">Example service</a>}
          actions={<button type="button">Help</button>}
        />
      </Grommet>,
    );

    expect(screen.getByRole('link', { name: 'Example service' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Help' })).toBeVisible();
  });
});
