// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Stepper } from 'grommet';
import { useInert } from '@shared/hooks';

const steps = [
  { id: 'details', title: 'Details', status: 'completed' },
  { id: 'review', title: 'Review' },
  { id: 'finish', title: 'Finish' },
];

export const WizardPreview = () => {
  const ref = useInert();

  return (
    <Box ref={ref} width={{ width: 'xsmall', max: '100%' }}>
      <Stepper steps={steps} currentStep="review" clickableSteps={false} />
    </Box>
  );
};
