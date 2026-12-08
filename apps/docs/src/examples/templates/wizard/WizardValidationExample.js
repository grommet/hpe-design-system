// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { ThemeContext } from 'styled-components';
import {
  Box,
  CheckBoxGroup,
  FormField,
  Grid,
  List,
  RadioButtonGroup,
  ResponsiveContext,
  Select,
  Text,
  TextArea,
  TextInput,
} from 'grommet';
import { Checkmark } from '@hpe-design/icons-grommet';
import { CancellationLayer } from '@shared/aries-core';
import {
  Error,
  StepFooter,
  StepContent,
  WizardContext,
  WizardHeader,
} from './components';
import { getWidth } from './utils';

export const defaultFormValues = {
  'firstname-validation': '',
  'lastname-validation': '',
  'text-input-validation': '',
  'radio-button-group-validation': '',
  select: '',
  checkboxgroup: '',
  'text-area': '',
};

const stepOneInputs = [
  setValid => (
    <>
      <FormField
        label="First name"
        htmlFor="firstname-validation"
        name="firstname-validation"
        required
      >
        <TextInput
          placeholder="Jane"
          id="firstname-validation"
          name="firstname-validation"
          onChange={() => setValid(true)}
        />
      </FormField>
      <FormField
        label="Last name"
        htmlFor="lastname-validation"
        name="lastname-validation"
      >
        <TextInput
          placeholder="Smith"
          id="lastname-validation"
          name="lastname-validation"
        />
      </FormField>
      <FormField
        label="Email"
        htmlFor="text-input-validation"
        name="text-input-validation"
        validate={{
          regexp: new RegExp(
            '(^$)|([^@ \\t\\r\\n]+@[^@ \\t\\r\\n]+\\.[^@ \\t\\r\\n]+)',
          ),
          message: 'Invalid email address',
          status: 'error',
        }}
      >
        <TextInput
          placeholder="jane.smith@hpe.com"
          id="text-input-validation"
          name="text-input-validation"
          onChange={() => setValid(true)}
        />
      </FormField>
    </>
  ),
  () => (
    <FormField
      htmlFor="radio-button-group-validation"
      label="RadioButtonGroup"
      name="radio-button-group-validation"
    >
      <RadioButtonGroup
        id="radio-button-group-validation"
        name="radio-button-group-validation"
        options={['Radio button 1', 'Radio button 2']}
      />
    </FormField>
  ),
];

export const StepOne = () => {
  const { valid, setValid } = useContext(WizardContext);
  const size = useContext(ResponsiveContext);

  return (
    <>
      <Grid
        columns={
          !['xsmall', 'small'].includes(size)
            ? { count: 'fit', size: 'medium' }
            : '100%'
        }
        gap={!['xsmall', 'small'].includes(size) ? 'xlarge' : undefined}
        margin={{ bottom: 'medium' }}
      >
        {stepOneInputs.map((input, index) => (
          <Box width={{ max: 'medium' }} key={index}>
            {input(setValid)}
          </Box>
        ))}
      </Grid>
      {!valid && <Error>There is an error with one or more inputs.</Error>}
    </>
  );
};

const StepTwo = () => (
  <Box margin={{ bottom: 'medium' }} width="medium">
    <FormField label="Select" htmlFor="select" name="select">
      <Select
        placeholder="Select item"
        id="select"
        name="select"
        options={['Option 1', 'Option 2']}
      />
    </FormField>
    <FormField htmlFor="checkboxgroup" label="Label" name="checkboxgroup">
      <CheckBoxGroup
        id="checkboxgroup"
        name="checkboxgroup"
        options={['CheckBox 1', 'CheckBox 2']}
      />
    </FormField>
    <FormField
      help="Description of how to use this field"
      htmlFor="text-area"
      label="Label"
      name="text-area"
    >
      <TextArea
        id="text-area"
        name="text-area"
        options={['CheckBox 1', 'CheckBox 2']}
        placeholder="Placeholder text"
        resize="vertical"
      />
    </FormField>
  </Box>
);

const data = [
  'Summary value of step 1',
  'More summary value of step 1',
  'Summary value of step 2',
  'More summary values from step 2',
];

const StepThree = () => (
  <Box gap="xsmall">
    <List data={data} pad={{ horizontal: 'none', vertical: 'xsmall' }}>
      {(datum, index) => (
        <Box key={index} direction="row" gap="xsmall" align="center">
          <Checkmark color="text-strong" size="small" />
          <Text color="text-strong" weight={500}>
            {datum}
          </Text>
        </Box>
      )}
    </List>
    <Text color="text-strong">
      Include guidance to what will occur when “Finish wizard" is clicked.
    </Text>
  </Box>
);

export const steps = [
  {
    description: `Step one description. Keep each step simple and in chunks 
    easy enough to fit on a single page.`,
    inputs: <StepOne />,
    title: 'Step 1 title',
  },
  {
    description: `Step 2 description. Even though this step is single-column, 
    the width of the footer should be consistent across all steps.`,
    inputs: <StepTwo />,
    title: 'Step 2 title',
  },
  {
    description: 'Review your configuration details.',
    inputs: <StepThree />,
    title: 'Review & create',
  },
];

export const WizardValidationExample = ({ containerRef }) => {
  // containerRef is for demonstration purposes on this site. Most
  // implementations should likely remove.
  const size = useContext(ResponsiveContext);
  const theme = useContext(ThemeContext);
  const [activeIndex, setActiveIndex] = useState(0);
  // for readability, this is used to display numeric value of step on screen,
  // such as step 1 of 3. it will always be one more than the active array index
  const [activeStep, setActiveStep] = useState(activeIndex + 1);

  // store form values in state so they persist
  // when user goes back a step
  const [formValues, setFormValues] = useState(defaultFormValues);

  // controls state of cancel layer
  const [open, setOpen] = useState(false);

  // tracks validation results for the current step
  const [valid, setValid] = useState(true);

  // ref allows us to access the wizard container and ensure scroll position
  // is at the top as user advances between steps. useEffect is triggered
  // when the active step changes.
  const wizardRef = useRef();

  useEffect(() => {
    setActiveStep(activeIndex + 1);
  }, [activeIndex]);

  const id = 'simple-wizard';
  // scroll to top of step when step changes
  React.useEffect(() => {
    const container = wizardRef.current;
    const header = document.querySelector(`#${id}`);
    container.scrollTop = -header.getBoundingClientRect().bottom;
  }, [activeIndex, open]);

  const numberColumns = 2;
  const width = getWidth(numberColumns, theme, size);

  const contextValue = useMemo(
    () => ({
      activeIndex,
      id,
      defaultFormValues,
      setActiveIndex,
      activeStep,
      setActiveStep,
      valid,
      ref: wizardRef,
      setValid,
      steps,
      formValues,
      setFormValues,
      wizardTitle: 'Wizard Title',
      width,
    }),
    [activeIndex, activeStep, formValues, valid, width],
  );

  return (
    <WizardContext.Provider value={contextValue}>
      <Box fill>
        <WizardHeader setOpen={setOpen} />
        <StepContent
          onSubmit={({ value }) => console.log('onSubmit:', value)}
        />
        <StepFooter />
      </Box>
      {open && (
        <CancellationLayer
          target={containerRef && containerRef.current}
          title="Wizard Title"
          onSetOpen={setOpen}
          full={['xsmall', 'small'].includes(size)}
          onClickOutside={() => setOpen(false)}
          onExit={() => setFormValues(defaultFormValues)}
        />
      )}
    </WizardContext.Provider>
  );
};

WizardValidationExample.propTypes = {
  containerRef: PropTypes.oneOfType([PropTypes.func, PropTypes.object]),
};
