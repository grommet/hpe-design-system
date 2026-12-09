// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Grommet } from 'grommet';
import { GlobalHeader } from '../GlobalHeader';

describe('GlobalHeader', () => {
  it('renders identity and actions from the shared header API', () => {
    render(
      <Grommet>
        <GlobalHeader
          identity="Service"
          actions={<button type="button">Help</button>}
        />
      </Grommet>,
    );

    expect(screen.getByText('Service')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Help' })).toBeInTheDocument();
  });

  it('supports the dashboard navigation slot and header overrides', () => {
    render(
      <Grommet>
        <GlobalHeader
          identity="Service"
          navigation={<button type="button">Account</button>}
          data-testid="header"
          pad="none"
        />
      </Grommet>,
    );

    expect(
      screen.getByRole('button', { name: 'Account' }),
    ).toBeInTheDocument();
    expect(screen.getByTestId('header')).toHaveStyle('padding: 0px');
  });
});
