import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { TagInput, type TagInputOption } from '..'
import { Form } from '@/components/form'
import { Button } from '@/components/button'

type PlaygroundRun = {
  value: unknown
  updateArgs: (args: Record<string, unknown>) => void
}

const frameworks: TagInputOption[] = [
  { value: 'next', label: 'Next.js' },
  { value: 'remix', label: 'Remix' },
  { value: 'astro', label: 'Astro' },
  { value: 'sveltekit', label: 'SvelteKit' },
  { value: 'nuxt', label: 'Nuxt' },
  { value: 'gatsby', label: 'Gatsby', disabled: true },
]

const isEmail = (tag: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(tag) || 'Enter a valid email address'

const meta: Meta<typeof TagInput> = {
  title: 'Components/Form/Tag Input',
  component: TagInput,
  tags: ['dev', 'category:forms-and-inputs'],
  parameters: {
    related: [
      {
        title: 'Components/Form/Combo Box',
        text: 'To pick one value from a list, use a {combo box}.',
      },
      {
        title: 'Components/Form/Input',
        text: 'For a single free text value, use an {input}.',
      },
    ],
    layout: 'centered',
    docs: {
      description: {
        component:
          'A field that collects several short values as tags. People type and press Enter, or pick from a list when `options` is set.',
      },
    },
    playground: {
      actions: {
        onChange: {
          run: ({ value, updateArgs }: PlaygroundRun) => updateArgs({ value }),
          code: {
            imports: ["import { useState } from 'react'"],
            hooks: ['const [tags, setTags] = useState({{value}})'],
            handler: 'setTags',
            bind: { value: 'tags' },
          },
        },
      },
    },
  },
  argTypes: {
    label: {
      control: 'text',
      description:
        'Floating label shown inside the field. Always required, it names the field for screen readers.',
      table: { type: { summary: 'string' } },
    },
    hideLabel: {
      control: 'boolean',
      description:
        'Keeps the label for screen readers only. Use it when a visible label already sits next to the field, and pass a placeholder so the empty field still has a hint.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    value: {
      control: 'object',
      description: 'The current tags when the field is controlled.',
      table: { type: { summary: 'string[]' } },
    },
    defaultValue: {
      control: 'object',
      description: 'The starting tags when the field is uncontrolled.',
      table: { type: { summary: 'string[]' }, defaultValue: { summary: '[]' } },
    },
    onChange: {
      description: 'Called with the full list of tags after each change.',
      table: { type: { summary: '(tags: string[]) => void' } },
    },
    onBlur: {
      description: 'Called when the text input loses focus.',
      table: { type: { summary: '() => void' } },
    },
    options: {
      control: 'object',
      description:
        'Values people can pick from. When set, typing filters a suggestion list and only listed values can be added unless `allowCustom` is on.',
      table: { type: { summary: 'TagInputOption[]' } },
    },
    allowCustom: {
      control: 'boolean',
      description:
        'Lets people add values that are not in `options`. Free typing is always allowed when there are no options.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true without options, false with options' },
      },
    },
    placeholder: {
      control: 'text',
      description: 'Hint shown in the text input while it has focus.',
      table: { type: { summary: 'string' } },
    },
    maxTags: {
      control: 'number',
      description: 'The most tags the field accepts.',
      table: { type: { summary: 'number' } },
    },
    separators: {
      control: 'object',
      description:
        'Keys that turn the typed text into a tag. Single characters also split pasted text.',
      table: {
        type: { summary: 'string[]' },
        defaultValue: { summary: "['Enter', ',']" },
      },
    },
    allowDuplicates: {
      control: 'boolean',
      description: 'Lets the same value appear more than once.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    validate: {
      control: false,
      description:
        'Checks a tag before it is added. Return `true` to accept it or a message to show below the field.',
      table: { type: { summary: '(tag: string) => true | string' } },
    },
    emptyMessage: {
      control: 'text',
      description: 'Shown in the suggestion list when nothing matches.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'No matching options' },
      },
    },
    inputSize: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the field and its tags.',
      table: {
        type: { summary: 'sm | md | lg' },
        defaultValue: { summary: 'md' },
      },
    },
    fullWidth: {
      control: 'boolean',
      description: 'Stretches the field to the width of its container.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Turns the field off. Tags stay visible but cannot change.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    readOnly: {
      control: 'boolean',
      description: 'Shows the tags without letting people change them.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    required: {
      control: 'boolean',
      description: 'Marks the field as required until it has a tag.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    hasError: {
      control: 'boolean',
      description: 'Shows the error outline, usually set by `Form.Item`.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    id: {
      control: 'text',
      description: 'Id of the text input. Generated when not set.',
      table: { type: { summary: 'string' } },
    },
    name: {
      control: 'text',
      description: 'Name of the text input.',
      table: { type: { summary: 'string' } },
    },
    className: {
      control: 'text',
      description: 'Extra classes for the root element.',
      table: { type: { summary: 'string' } },
    },
  },
  args: {
    label: 'Topics',
    placeholder: 'Type and press Enter',
    inputSize: 'md',
  },
  decorators: [
    Story => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof TagInput>

export const Default: Story = {
  render: args => {
    const [tags, setTags] = useState(['design', 'tokens'])
    return <TagInput {...args} value={tags} onChange={setTags} fullWidth />
  },
}

export const WithOptions: Story = {
  render: args => {
    const [tags, setTags] = useState(['next'])
    return (
      <TagInput
        {...args}
        label="Frameworks"
        placeholder="Search frameworks"
        options={frameworks}
        value={tags}
        onChange={setTags}
        fullWidth
      />
    )
  },
}

export const AllowCustom: Story = {
  render: args => {
    const [tags, setTags] = useState(['astro'])
    return (
      <TagInput
        {...args}
        label="Frameworks"
        placeholder="Pick or type a framework"
        options={frameworks}
        allowCustom
        value={tags}
        onChange={setTags}
        fullWidth
      />
    )
  },
}

export const Validation: Story = {
  render: args => {
    const [tags, setTags] = useState(['daniela@example.com'])
    return (
      <TagInput
        {...args}
        label="Invite by email"
        placeholder="name@example.com"
        validate={isEmail}
        value={tags}
        onChange={setTags}
        fullWidth
      />
    )
  },
}

export const MaxTags: Story = {
  render: args => {
    const [tags, setTags] = useState(['urgent', 'billing'])
    return (
      <TagInput
        {...args}
        label="Labels"
        maxTags={3}
        value={tags}
        onChange={setTags}
        fullWidth
      />
    )
  },
}

export const Sizes: Story = {
  render: args => (
    <div className="flex flex-col gap-space-md">
      {(['sm', 'md', 'lg'] as const).map(size => (
        <TagInput
          key={size}
          {...args}
          label={`Size ${size}`}
          inputSize={size}
          defaultValue={['design', 'tokens']}
          fullWidth
        />
      ))}
    </div>
  ),
}

export const States: Story = {
  render: args => (
    <div className="flex flex-col gap-space-md">
      <TagInput {...args} defaultValue={['design']} disabled fullWidth />
      <TagInput {...args} defaultValue={['design']} readOnly fullWidth />
      <TagInput {...args} defaultValue={['design']} hasError fullWidth />
    </div>
  ),
}

export const WithForm: Story = {
  render: args => (
    <Form
      className="flex flex-col gap-space-md"
      defaultValues={{ topics: ['design'] }}
      onSubmit={(data: { topics: string[] }) =>
        alert(JSON.stringify(data, null, 2))
      }
    >
      <Form.Item name="topics">
        <TagInput {...args} fullWidth />
      </Form.Item>
      <Button type="submit">Save</Button>
    </Form>
  ),
}

export const Playground: Story = {
  args: {
    value: ['design', 'tokens'],
    fullWidth: true,
  },
}
