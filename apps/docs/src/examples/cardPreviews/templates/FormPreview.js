// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Button, Form, FormField, Text, TextInput } from 'grommet';
import { useInert } from '@shared/hooks';

export const FormPreview = () => {
  const ref = useInert();

  return (
    <Box ref={ref} width="small" flex={false}>
      <Form>
        <Box gap="3xsmall">
          <Text color="text-strong" weight={500}>
            Log in
          </Text>
          <Box gap="xxsmall">
            <FormField
              name="email"
              htmlFor="form-preview-email"
              contentProps={{ margin: 'none' }}
            >
              <TextInput
                aria-label="Email"
                id="form-preview-email"
                name="email"
                placeholder="jane@hpe.com"
                type="email"
              />
            </FormField>
            <FormField
              name="password"
              htmlFor="form-preview-password"
              contentProps={{ margin: 'none' }}
            >
              <TextInput
                aria-label="Password"
                id="form-preview-password"
                name="password"
                type="password"
                defaultValue="password"
              />
            </FormField>
          </Box>
          <Box align="start">
            <Button label="Log in" primary size="small" type="submit" />
          </Box>
        </Box>
      </Form>
    </Box>
  );
};
