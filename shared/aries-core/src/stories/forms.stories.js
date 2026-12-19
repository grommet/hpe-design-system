// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { ChangePasswordExample } from 'apps/docs/src/examples/templates/forms/ChangePasswordExample';
import { CharacterCounterExample } from 'apps/docs/src/examples/templates/forms/CharacterCounterExample';
import { CustomizeExample } from 'apps/docs/src/examples/templates/forms/CustomizeExample';
import { RequiredFieldsExample } from 'apps/docs/src/examples/templates/forms/RequiredFieldsExample';
import { PayExample } from 'apps/docs/src/examples/templates/forms/PayExample';
import { SettingsExample } from 'apps/docs/src/examples/templates/forms/SettingsExample';
import { ShippingExample } from 'apps/docs/src/examples/templates/forms/ShippingExample';
import { SignInExample } from 'apps/docs/src/examples/templates/forms/SignInExample';
import { SignUpExample } from 'apps/docs/src/examples/templates/forms/SignUpExample';
import { SimpleSignUpExample } from 'apps/docs/src/examples/templates/forms/SimpleSignUpExample';
import { SingleFormFieldExample } from 'apps/docs/src/examples/templates/forms/SingleFormFieldExample';
import { SortExample } from 'apps/docs/src/examples/templates/forms/SortExample';
import ChangePasswordExampleSource from 'apps/docs/src/examples/templates/forms/ChangePasswordExample.js?raw';
import CharacterCounterExampleSource from 'apps/docs/src/examples/templates/forms/CharacterCounterExample.js?raw';
import CustomizeExampleSource from 'apps/docs/src/examples/templates/forms/CustomizeExample.js?raw';
import RequiredFieldsExampleSource from 'apps/docs/src/examples/templates/forms/RequiredFieldsExample.js?raw';
import PayExampleSource from 'apps/docs/src/examples/templates/forms/PayExample.js?raw';
import SettingsExampleSource from 'apps/docs/src/examples/templates/forms/SettingsExample.js?raw';
import ShippingExampleSource from 'apps/docs/src/examples/templates/forms/ShippingExample.js?raw';
import SignInExampleSource from 'apps/docs/src/examples/templates/forms/SignInExample.js?raw';
import SignUpExampleSource from 'apps/docs/src/examples/templates/forms/SignUpExample.js?raw';
import SimpleSignUpExampleSource from 'apps/docs/src/examples/templates/forms/SimpleSignUpExample.js?raw';
import SingleFormFieldExampleSource from 'apps/docs/src/examples/templates/forms/SingleFormFieldExample.js?raw';
import SortExampleSource from 'apps/docs/src/examples/templates/forms/SortExample.js?raw';

const meta = {
  title: 'Patterns/Forms',
  parameters: {
    controls: { disable: true },
  },
};

export default meta;

export const ChangePassword = {
  render: () => <ChangePasswordExample />,
  parameters: {
    background: 'background-surface-base',
    docs: {
      source: {
        code: ChangePasswordExampleSource,
        language: 'jsx',
        type: 'code',
      },
      canvas: {
        sourceState: 'shown',
      },
    },
  },
};

export const CharacterCounter = {
  render: () => <CharacterCounterExample />,
  parameters: {
    docs: {
      source: {
        code: CharacterCounterExampleSource,
        language: 'jsx',
        type: 'code',
      },
      canvas: {
        sourceState: 'shown',
      },
    },
  },
};

export const Customize = {
  render: () => <CustomizeExample />,
  parameters: {
    background: 'background-surface-base',
    docs: {
      source: {
        code: CustomizeExampleSource,
        language: 'jsx',
        type: 'code',
      },
      canvas: {
        sourceState: 'shown',
      },
    },
  },
};

export const RequiredFields = {
  render: () => <RequiredFieldsExample />,
  parameters: {
    background: 'background-surface-base',
    docs: {
      source: {
        code: RequiredFieldsExampleSource,
        language: 'jsx',
        type: 'code',
      },
      canvas: {
        sourceState: 'shown',
      },
    },
  },
};

export const Pay = {
  render: () => <PayExample />,
  parameters: {
    background: 'background-surface-base',
    docs: {
      source: {
        code: PayExampleSource,
        language: 'jsx',
        type: 'code',
      },
      canvas: {
        sourceState: 'shown',
      },
    },
  },
};

export const Settings = {
  render: () => <SettingsExample />,
  parameters: {
    background: 'background-surface-base',
    docs: {
      source: {
        code: SettingsExampleSource,
        language: 'jsx',
        type: 'code',
      },
      canvas: {
        sourceState: 'shown',
      },
    },
  },
};

export const Shipping = {
  render: () => <ShippingExample />,
  parameters: {
    background: 'background-surface-base',
    docs: {
      source: {
        code: ShippingExampleSource,
        language: 'jsx',
        type: 'code',
      },
      canvas: {
        sourceState: 'shown',
      },
    },
  },
};

export const SignIn = {
  render: () => <SignInExample />,
  parameters: {
    background: 'background-surface-base',
    docs: {
      source: {
        code: SignInExampleSource,
        language: 'jsx',
        type: 'code',
      },
      canvas: {
        sourceState: 'shown',
      },
    },
  },
};

export const SignUp = {
  render: () => <SignUpExample />,
  parameters: {
    background: 'background-surface-base',
    docs: {
      source: {
        code: SignUpExampleSource,
        language: 'jsx',
        type: 'code',
      },
      canvas: {
        sourceState: 'shown',
      },
    },
  },
};

export const SimpleSignUp = {
  render: () => <SimpleSignUpExample />,
  parameters: {
    background: 'background-surface-base',
    docs: {
      source: {
        code: SimpleSignUpExampleSource,
        language: 'jsx',
        type: 'code',
      },
      canvas: {
        sourceState: 'shown',
      },
    },
  },
};

export const SingleFormField = {
  render: () => <SingleFormFieldExample />,
  parameters: {
    background: 'background-surface-base',
    docs: {
      source: {
        code: SingleFormFieldExampleSource,
        language: 'jsx',
        type: 'code',
      },
      canvas: {
        sourceState: 'shown',
      },
    },
  },
};

export const Sort = {
  render: () => <SortExample />,
  parameters: {
    background: 'background-surface-base',
    docs: {
      source: {
        code: SortExampleSource,
        language: 'jsx',
        type: 'code',
      },
      canvas: {
        sourceState: 'shown',
      },
    },
  },
};
