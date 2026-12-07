// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { useRef, useState } from 'react';
import type { RefObject } from 'react';
import {
  Box,
  Wizard,
  WizardContent,
  WizardFooter,
  WizardHeader,
  WizardStepHeader,
} from 'grommet';
import { CancellationLayer } from '../../../patterns/dialogs/CancellationLayer';
import { defaultFormValues, type ResourceFormValues } from './data';
import { steps } from './steps';

const wizardTitle = 'Add resource';

type AddResourceWizardProps = {
  containerRef?: RefObject<HTMLElement | null>;
};

export const AddResourceWizard = ({
  containerRef,
}: AddResourceWizardProps) => {
  // containerRef is for demonstration purposes on this site. Most
  // implementations should likely remove.
  const [open, setOpen] = useState(false);
  const [target, setTarget] = useState<HTMLElement | null>();
  // Wizard is uncontrolled; changing the key remounts it so both the form
  // values and the active step return to their defaults.
  const [wizardKey, setWizardKey] = useState(0);
  const reset = () => setWizardKey(key => key + 1);
  // Wizard's built-in scroll reset targets its own container, so the
  // composed scroll region below is reset explicitly on each step change.
  const bodyRef = useRef<HTMLDivElement>(null);

  return (
    // Wizard only paints its own background-back page surface when it
    // renders the default layout, so the custom composition supplies it here.
    <Box fill background="background-back">
      <Wizard<ResourceFormValues>
        key={wizardKey}
        id="add-resource-wizard"
        aria-label={wizardTitle}
        steps={steps}
        defaultValue={defaultFormValues}
        showProgress={false}
        messages={{ complete: 'Add resources' }}
        onCancel={() => {
          setTarget(containerRef?.current);
          setOpen(true);
        }}
        onStepChange={({ phase }) => {
          if (phase === 'navigated') bodyRef.current?.scrollTo({ top: 0 });
        }}
        onComplete={({ value }) => {
          console.log('onSubmit:', value);
          reset();
        }}
      >
        <WizardHeader title={wizardTitle} />
        {/* constrain the step to a narrow reading column while the header
            and footer span the full width */}
        <Box
          ref={bodyRef}
          flex
          overflow="auto"
          align="center"
          fill="horizontal"
        >
          <Box
            fill="horizontal"
            flex="grow"
            pad={{ horizontal: 'xlarge', top: 'xlarge', bottom: '3xlarge' }}
            width={{ max: 'xlarge' }}
          >
            <WizardStepHeader />
            {/* The theme renders step content inside a padded card
            (wizard.content). Each FormSection reuses that card styling, so
            flatten the wrapper to avoid card-in-card and the lost width */}
            <WizardContent
              pad="none"
              background="none"
              round={false}
              margin={{ top: 'medium' }}
            />
          </Box>
        </Box>
        <WizardFooter />
      </Wizard>
      {open && (
        <CancellationLayer
          target={target}
          title={wizardTitle}
          onExit={reset}
          onSetOpen={setOpen}
        />
      )}
    </Box>
  );
};
