// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { useSyncExternalStore } from 'react';

export const duration = 600;
export const stagger = 120;

const media =
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: no-preference)');

const subscribe = onChange => {
  if (!media) return undefined;
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};

export const useEntrance = () => {
  const animate = useSyncExternalStore(
    subscribe,
    () => media?.matches,
    () => false,
  );

  return step => {
    if (!animate) return undefined;
    const timing = { duration, delay: step * stagger };
    return [
      { type: 'fadeIn', ...timing },
      { type: 'slideUp', size: 'small', ...timing },
    ];
  };
};
