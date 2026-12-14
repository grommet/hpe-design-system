// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Accordion, AccordionPanel, Box, Heading, Paragraph } from 'grommet';
import { useInert } from '@shared/hooks';

export const AccordionPreview = () => {
  const ref = useInert();

  return (
    <Box ref={ref} fill="horizontal" width={{ max: 'small' }}>
      <Accordion activeIndex={0}>
        {['Panel 1', 'Panel 2'].map(label => (
          <AccordionPanel
            key={label}
            label={
              <Heading level={4} size="small" margin={{ vertical: 'xsmall' }}>
                {label}
              </Heading>
            }
          >
            <Box pad={{ bottom: 'small' }}>
              <Paragraph size="xsmall" margin="none">
                The HPE Design System was created to empower designers and
                developers.
              </Paragraph>
            </Box>
          </AccordionPanel>
        ))}
      </Accordion>
    </Box>
  );
};
