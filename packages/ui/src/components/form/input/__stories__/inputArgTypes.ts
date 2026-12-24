import type { ArgTypes } from '@storybook/nextjs-vite'

export const validationArgTypes = {
  validation: {
    control: false,
    description:
      'Full validation setup with patterns, length and range limits, custom rules, transforms and messages. Use it when a preset is not enough.',
    table: { type: { summary: 'UseInputValidationOptions' } },
  },
  validationPreset: {
    control: 'select',
    options: [
      'email',
      'phone',
      'strongPassword',
      'username',
      'name',
      'numeric',
      'decimal',
      'alphanumeric',
      'url',
      'zipCode',
    ],
    description:
      'A built-in rule set for a common format. Ignored when `validation` is set.',
    table: {
      type: {
        summary:
          'email | phone | strongPassword | username | name | numeric | decimal | alphanumeric | url | zipCode',
      },
    },
  },
  validationMode: {
    control: 'select',
    options: ['onChange', 'onBlur', 'onSubmit', 'all'],
    description: 'When the value is checked.',
    table: {
      type: { summary: 'onChange | onBlur | onSubmit | all' },
      defaultValue: { summary: 'onBlur' },
    },
  },
  showValidationErrors: {
    control: 'boolean',
    description: 'Shows the error messages under the field.',
    table: {
      type: { summary: 'boolean' },
      defaultValue: { summary: 'true' },
    },
  },
  onValidationChange: {
    control: false,
    description:
      'Called whenever the validation result changes, with whether the value is valid and its error messages.',
    table: {
      type: { summary: '(isValid: boolean, errors: string[]) => void' },
    },
  },
} satisfies ArgTypes
