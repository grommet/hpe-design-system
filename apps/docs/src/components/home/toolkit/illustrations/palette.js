// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { useContext, useMemo } from 'react';
import { ThemeContext } from 'styled-components';
import { normalizeColor } from 'grommet/utils';

// Artwork colours that the theme has a decorative token for. Each takes the
// token's light value in both modes, so the artwork is the same in dark mode.
// The other artwork colours have no token and stay as drawn.
const tokens = {
  brand: 'decorative-brand',
  cyan: 'decorative-cyan',
  green: 'decorative-green',
  purple: 'decorative-purple',
};

export const useArtworkColors = () => {
  const theme = useContext(ThemeContext);

  return useMemo(
    () =>
      Object.fromEntries(
        Object.entries(tokens).map(([name, token]) => [
          name,
          normalizeColor(token, theme, false),
        ]),
      ),
    [theme],
  );
};
