import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { Radio } from '../Radio'
import PromoVipIcon from '@clera/assets/images/promo-vip.svg'

const meta: Meta<typeof Radio> = {
  title: 'Components/Form/Radio',
  component: Radio,
  tags: ['dev', 'category:forms-and-inputs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Label to display next to the radio.',
    },
    value: { control: 'text', description: 'Value of the radio input.' },
    checked: {
      control: 'boolean',
      description: 'Checked state (for controlled examples).',
    },
    inputSize: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
      description:
        'Size of the circle, the dot and the label text. Inside a `RadioGroup` it falls back to the size of the group.',
      table: {
        type: { summary: "'sm' | 'md' | 'lg'" },
        defaultValue: { summary: 'md' },
      },
    },
  },
  parameters: {
    related: [
      {
        title: 'Components/Form/Radio/Radio Group',
        text: 'To group radios under one label, use a {radio group}.',
      },
      {
        title: 'Components/Form/Checkbox',
        text: 'For an option that stands on its own, use a {checkbox}.',
      },
    ],
    layout: 'centered',
  },
}
export default meta

type Story = StoryObj<typeof Radio>

export const Default: Story = {
  render: () => {
    const [checkedValue, setCheckedValue] = useState<string | undefined>('one')

    return (
      <div className="flex flex-col gap-space-md">
        <Radio
          label="Option One"
          value="one"
          checked={checkedValue === 'one'}
          onChange={() => setCheckedValue('one')}
        />
        <Radio
          label="Option Two"
          value="two"
          checked={checkedValue === 'two'}
          onChange={() => setCheckedValue('two')}
        />
      </div>
    )
  },
}

export const Uncontrolled: Story = {
  render: () => <Radio label="Standalone Radio" value="standalone" />,
}

export const CustomLabelContent: Story = {
  render: () => {
    const [checkedValue, setCheckedValue] = useState<string | undefined>('vip')

    return (
      <div className="flex flex-col gap-space-md">
        <Radio
          label={
            <div className="flex items-center gap-space-sm">
              <PromoVipIcon aria-label="VIP" className="w-8 h-8" />
              <div>
                <div className="font-semibold">VIP</div>
                <div className="opacity-80">
                  Early access and member-only deals
                </div>
              </div>
            </div>
          }
          value="vip"
          checked={checkedValue === 'vip'}
          onChange={() => setCheckedValue('vip')}
        />
        <Radio
          label="No promotion"
          value="none"
          checked={checkedValue === 'none'}
          onChange={() => setCheckedValue('none')}
        />
      </div>
    )
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-space-md">
      {(['sm', 'md', 'lg'] as const).map(size => (
        <Radio
          key={size}
          inputSize={size}
          name={`size-${size}`}
          value={size}
          defaultChecked
          label={`Monthly billing (${size})`}
        />
      ))}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'The circle, dot and label grow together. Each size uses the same label text as the field of the same size.',
      },
    },
  },
}

export const Playground: Story = {
  args: { label: 'Option One', value: 'one', checked: true },
}
