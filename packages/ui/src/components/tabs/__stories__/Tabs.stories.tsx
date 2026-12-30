import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { FiActivity, FiGrid, FiList, FiSettings } from 'react-icons/fi'
import { Tabs } from '..'
import type { TabsProps } from '..'

type PlaygroundRun = {
  value: unknown
  updateArgs: (args: Record<string, unknown>) => void
}

const SECTIONS = [
  {
    value: 'overview',
    label: 'Overview',
    icon: <FiGrid />,
    body: 'Three tasks are due this week and the launch review is on Friday.',
  },
  {
    value: 'activity',
    label: 'Activity',
    icon: <FiActivity />,
    body: 'Mia closed two issues and Ken opened a pull request an hour ago.',
  },
  {
    value: 'settings',
    label: 'Settings',
    icon: <FiSettings />,
    body: 'Only admins can rename the project or change who can see it.',
  },
]

const ProjectTabs = ({
  withIcons = false,
  disabledValue,
  ...props
}: TabsProps & { withIcons?: boolean; disabledValue?: string }) => (
  <div className="w-[440px] max-w-full">
    <Tabs {...props}>
      <Tabs.List aria-label="Project">
        {SECTIONS.map(section => (
          <Tabs.Tab
            key={section.value}
            value={section.value}
            icon={withIcons ? section.icon : undefined}
            disabled={section.value === disabledValue}
          >
            {section.label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {SECTIONS.map(section => (
        <Tabs.Panel
          key={section.value}
          value={section.value}
          className="text-ds-body-md text-ds-default"
        >
          {section.body}
        </Tabs.Panel>
      ))}
    </Tabs>
  </div>
)

const meta: Meta<typeof Tabs> = {
  title: 'Components/Navigation/Tabs',
  component: Tabs,
  tags: ['dev', 'category:navigation'],
  parameters: {
    related: [
      {
        title: 'Components/Form/Radio/Radio Group',
        text: 'For a choice that is saved with a form, use a {radio group}.',
      },
      {
        title: 'Components/Navigation/Breadcrumb',
        text: 'To show where a page sits in the site, use a {breadcrumb}.',
      },
    ],
    layout: 'centered',
    playground: {
      code: {
        children: [
          '<Tabs.List aria-label="Project">',
          '  <Tabs.Tab value="overview">Overview</Tabs.Tab>',
          '  <Tabs.Tab value="activity">Activity</Tabs.Tab>',
          '  <Tabs.Tab value="settings">Settings</Tabs.Tab>',
          '</Tabs.List>',
          '<Tabs.Panel value="overview">Three tasks are due this week.</Tabs.Panel>',
          '<Tabs.Panel value="activity">Mia closed two issues.</Tabs.Panel>',
          '<Tabs.Panel value="settings">Only admins can rename the project.</Tabs.Panel>',
        ],
      },
      actions: {
        onValueChange: {
          run: ({ value, updateArgs }: PlaygroundRun) => updateArgs({ value }),
          code: {
            imports: ["import { useState } from 'react'"],
            hooks: ['const [value, setValue] = useState({{value}})'],
            handler: 'setValue',
            bind: { value: 'value' },
          },
        },
      },
    },
  },
  argTypes: {
    value: {
      control: 'text',
      description:
        'The selected tab when you control the tabs yourself. Pair it with `onValueChange`.',
      table: { type: { summary: 'string' } },
    },
    defaultValue: {
      control: 'text',
      description:
        'The tab selected on first render when the tabs manage their own state.',
      table: { type: { summary: 'string' }, defaultValue: { summary: "''" } },
    },
    onValueChange: {
      action: 'valueChanged',
      description: 'Called with the `value` of the tab that was selected.',
      table: { type: { summary: '(value: string) => void' } },
    },
    variant: {
      control: { type: 'inline-radio' },
      options: ['underline', 'segmented'],
      description:
        '`underline` marks the selected tab with a bar under it. `segmented` puts the tabs on a track and raises the selected one. `Tabs.List` can override it.',
      table: {
        type: { summary: "'underline' | 'segmented'" },
        defaultValue: { summary: 'underline' },
      },
    },
    size: {
      control: { type: 'inline-radio' },
      options: ['sm', 'md'],
      description:
        'Text size and height of the tabs. Segmented tabs are 28px tall at `sm` and 32px at `md`.',
      table: {
        type: { summary: "'sm' | 'md'" },
        defaultValue: { summary: 'md' },
      },
    },
    fullWidth: {
      control: 'boolean',
      description:
        'Stretch the list to its container and share the width between the tabs.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    activationMode: {
      control: { type: 'inline-radio' },
      options: ['automatic', 'manual'],
      description:
        '`automatic` selects a tab as soon as it gets focus. `manual` waits for Enter or Space, which suits panels that are slow to render.',
      table: {
        type: { summary: "'automatic' | 'manual'" },
        defaultValue: { summary: 'automatic' },
      },
    },
    dir: {
      control: { type: 'inline-radio' },
      options: ['ltr', 'rtl'],
      description:
        'Reading direction. In `rtl` the arrow keys follow the visual order.',
      table: { type: { summary: "'ltr' | 'rtl'" } },
    },
    className: {
      control: 'text',
      description: 'Additional className applied to the root element.',
      table: { type: { summary: 'string' } },
    },
    children: { table: { disable: true } },
  },
  args: {
    defaultValue: 'overview',
    variant: 'underline',
    size: 'md',
    fullWidth: false,
  },
  render: args => <ProjectTabs {...args} />,
}

export default meta
type Story = StoryObj<typeof Tabs>

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Tabs with a panel for each tab. The arrow keys move between tabs and Tab moves into the panel.',
      },
    },
  },
}

export const Segmented: Story = {
  args: { variant: 'segmented' },
  parameters: {
    docs: {
      description: {
        story: 'The segmented look, with the selected tab raised on a track.',
      },
    },
  },
}

export const ListOnly: Story = {
  render: () => {
    const [theme, setTheme] = useState('system')
    return (
      <div className="flex flex-col items-center gap-space-sm">
        <Tabs.List
          aria-label="Color theme"
          variant="segmented"
          value={theme}
          onValueChange={setTheme}
        >
          <Tabs.Tab value="light">Light</Tabs.Tab>
          <Tabs.Tab value="dark">Dark</Tabs.Tab>
          <Tabs.Tab value="system">System</Tabs.Tab>
        </Tabs.List>
        <p className="text-ds-body-sm text-ds-subtle">Theme: {theme}</p>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story:
          'A list that owns its value picks one option without panels. Screen readers announce it as a group of options.',
      },
    },
  },
}

export const WithIcons: Story = {
  render: args => <ProjectTabs {...args} withIcons />,
  parameters: {
    docs: {
      description: {
        story:
          'An icon before each label. Icons are hidden from screen readers.',
      },
    },
  },
}

export const IconOnly: Story = {
  render: () => {
    const [layout, setLayout] = useState('grid')
    return (
      <Tabs.List
        aria-label="Layout"
        variant="segmented"
        value={layout}
        onValueChange={setLayout}
      >
        <Tabs.Tab value="grid" icon={<FiGrid />} aria-label="Grid" />
        <Tabs.Tab value="list" icon={<FiList />} aria-label="List" />
      </Tabs.List>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Icon only tabs. Each one needs an `aria-label`.',
      },
    },
  },
}

export const Sizes: Story = {
  render: args => (
    <div className="flex flex-col gap-space-xl">
      <ProjectTabs {...args} size="sm" />
      <ProjectTabs {...args} size="md" />
    </div>
  ),
  args: { variant: 'segmented' },
  parameters: {
    docs: {
      description: { story: 'The `sm` and `md` sizes. `md` is the default.' },
    },
  },
}

export const FullWidth: Story = {
  args: { fullWidth: true, variant: 'segmented' },
  parameters: {
    docs: {
      description: {
        story: 'The list fills its container and the tabs share the width.',
      },
    },
  },
}

export const Disabled: Story = {
  render: args => <ProjectTabs {...args} disabledValue="settings" />,
  parameters: {
    docs: {
      description: {
        story:
          'A disabled tab stays visible but cannot be selected, and the arrow keys skip it.',
      },
    },
  },
}

export const Playground: Story = {
  args: { value: 'overview', defaultValue: undefined },
}
