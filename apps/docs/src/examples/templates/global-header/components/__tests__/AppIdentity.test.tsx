// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { act, createRef } from 'react';
import { createRoot } from 'react-dom/client';
import { Grommet } from 'grommet';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { AppIdentity } from '../AppIdentity';
import { UserContext } from '../UserContext';

describe('AppIdentity', () => {
  beforeAll(() => vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true));
  afterAll(() => vi.unstubAllGlobals());

  it('forwards and clears an object ref', async () => {
    const container = document.createElement('div');
    const root = createRoot(container);
    const ref = createRef<HTMLAnchorElement | HTMLButtonElement>();

    await act(() => {
      root.render(
        <Grommet>
          <UserContext.Provider value={{ user: undefined, setUser: () => {} }}>
            <AppIdentity href="/" ref={ref} />
          </UserContext.Provider>
        </Grommet>,
      );
    });

    expect(ref.current?.tagName).toBe('A');
    await act(() => root.unmount());
    expect(ref.current).toBeNull();
  });

  it('forwards a callback ref to the button', async () => {
    const container = document.createElement('div');
    const root = createRoot(container);
    const ref = vi.fn();

    await act(() => {
      root.render(
        <Grommet>
          <UserContext.Provider value={{ user: undefined, setUser: () => {} }}>
            <AppIdentity ref={ref} />
          </UserContext.Provider>
        </Grommet>,
      );
    });

    expect(ref.mock.calls[0][0].tagName).toBe('BUTTON');
    await act(() => root.unmount());
    expect(ref).toHaveBeenLastCalledWith(null);
  });
});
