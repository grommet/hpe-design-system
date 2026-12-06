// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { useContext } from 'react';
import type { ComponentProps } from 'react';
import { ResponsiveContext } from 'grommet';
import {
  AddResourceWizard as SharedAddResourceWizard,
} from
  '@shared/aries-core/src/js/examples/wizard/add-resource/AddResourceWizard';

export const AddResourceWizard = (
  props: ComponentProps<typeof SharedAddResourceWizard>,
) => {
  const size = useContext(ResponsiveContext);
  return <SharedAddResourceWizard {...props} responsiveSize={size} />;
};
