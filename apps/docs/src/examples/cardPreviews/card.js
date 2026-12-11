// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Card, CardBody, CardHeader, Heading, Text } from 'grommet';
import { useInert } from '@shared/hooks';

export const CardPreview = () => {
  const ref = useInert();

  return (
    <Card ref={ref} width="small">
      <CardHeader>
        <Heading level={3} size="small" margin="none">
          Card title
        </Heading>
      </CardHeader>
      <CardBody>
        <Text size="small">Card content</Text>
      </CardBody>
    </Card>
  );
};
