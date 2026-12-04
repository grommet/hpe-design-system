// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import type { ComponentProps } from 'react';
import { Text } from 'grommet';
import { useRouter } from 'next/router';
import mdxLastModified from '../../data/generated/mdxLastModified.json';

const dateFormat = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

const lastModifiedByPath: Readonly<Record<string, string>> = mdxLastModified;

type LastModifiedProps = {
  margin?: ComponentProps<typeof Text>['margin'];
};

export const LastModified = ({
  margin = { top: 'none', bottom: 'medium' },
}: LastModifiedProps) => {
  const { pathname } = useRouter();
  const timestamp = Object.hasOwn(lastModifiedByPath, pathname)
    ? lastModifiedByPath[pathname]
    : undefined;

  // Only MDX routes have modification metadata.
  if (!timestamp) return null;

  return (
    <Text as="p" size="small" color="text-weak" margin={margin}>
      Last modified:{' '}
      <time dateTime={timestamp}>{dateFormat.format(new Date(timestamp))}</time>
    </Text>
  );
};
