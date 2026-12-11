// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Text, Tip } from 'grommet';
import { Chat } from '@hpe-design/icons-grommet';
import { useInert } from '@shared/hooks';

export const TipPreview = () => {
  const ref = useInert();

  return (
    <Box ref={ref} aria-hidden="true" align="center" pad={{ bottom: 'medium' }}>
      <Tip
        content={<Text size="xsmall">This is a tip</Text>}
        defaultVisible
        dropProps={{ inline: true, overflow: 'visible', responsive: false }}
      >
        <Box border={{ color: 'border-strong' }} pad="3xsmall" round="full">
          <Chat aria-hidden="true" size="small" />
        </Box>
      </Tip>
    </Box>
  );
};
