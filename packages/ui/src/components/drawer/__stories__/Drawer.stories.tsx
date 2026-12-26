import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useArgs } from 'storybook/preview-api'
import Drawer from '..'
import { Button } from '@/components/button'
import { Switch } from '@/components/form'

const meta: Meta<typeof Drawer> = {
  title: 'Components/Drawer',
  component: Drawer,
  tags: ['dev', 'category:overlays'],
  parameters: {
    related: [
      {
        title: 'Components/Dialog',
        text: 'For a centered panel that takes full focus, use a {dialog}.',
      },
      {
        title: 'Components/Popover',
        text: 'For a small panel next to its trigger, use a {popover}.',
      },
    ],
    layout: 'centered',
    playground: {
      code: {
        imports: ["import { Button } from '@clera/ui'"],
        skip: ['children'],
        children: [
          '<Drawer.Content>',
          '  <p>Drawer content</p>',
          '</Drawer.Content>',
        ],
        wrap: {
          before: [
            '<>',
            '  <Button onClick={() => setOpen(true)}>Open drawer</Button>',
          ],
          after: ['</>'],
        },
      },
      actions: {
        onClose: {
          code: {
            imports: ["import { useState } from 'react'"],
            hooks: ['const [open, setOpen] = useState(false)'],
            handler: '() => setOpen(false)',
            bind: { open: 'open' },
          },
        },
      },
      fields: {
        easing: { $self: { editor: 'cubicBezier' } },
      },
    },
  },
  argTypes: {
    open: {
      control: 'boolean',
      description: 'Controls whether the drawer is open or closed',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    position: {
      control: { type: 'select' },
      options: ['left', 'right', 'top', 'bottom'],
      description: 'The position of the drawer on the screen',
      table: {
        type: { summary: 'left | right | top | bottom' },
        defaultValue: { summary: 'bottom' },
      },
    },
    fullScreen: {
      control: 'boolean',
      description: 'Determines if the drawer should take up the full screen',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    duration: {
      control: 'number',
      description: 'The duration of the drawer animation in milliseconds',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '300' },
      },
    },
    easing: {
      control: 'text',
      description:
        'CSS timing function for the slide, such as a cubic-bezier curve.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'cubic-bezier(0.32, 0.72, 0, 1)' },
      },
    },
    overlayOpacity: {
      control: { type: 'range', min: 0, max: 1, step: 0.1 },
      description: 'Strength of the tint over the page, from 0 to 1.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '0.5' },
      },
    },
    blur: {
      control: 'boolean',
      description:
        'Blurs the page behind the drawer overlay. Turn it off for a plain tinted overlay.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    modal: {
      control: 'boolean',
      description:
        'When false, the drawer opens without an overlay and leaves the page scrollable and clickable, so people can keep working next to it. Escape still closes it.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    offset: {
      control: 'number',
      description:
        'Distance from the top of the viewport where the drawer and its overlay start. Set it to your header height to keep a sticky header visible and usable while the drawer is open.',
      table: {
        type: { summary: 'number | string' },
        defaultValue: { summary: '0' },
      },
    },
    title: {
      control: 'text',
      description:
        'Heading at the top of the drawer. It also names the drawer for screen readers.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
      },
    },
    'aria-label': {
      control: 'text',
      description:
        'Name for a drawer without a `title`, so screen readers can announce it.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
      },
    },
    'aria-labelledby': {
      control: false,
      description:
        'Id of an element that names the drawer, like a heading you render yourself inside it. Wins over `title`.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
      },
    },
    onClose: {
      action: 'closed',
      description:
        'Called when the drawer asks to close, from the overlay, the close button or Escape.',
      table: { type: { summary: '() => void' } },
    },
    children: {
      control: 'text',
      description: 'Content to be rendered inside the drawer',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'Drawer Content' },
      },
    },
  },
  args: {
    open: false,
    position: 'bottom',
    fullScreen: false,
    duration: 600,
    overlayOpacity: 0.5,
    blur: true,
    title: 'Menu',
    children: '<h1>Drawer Content</h1>',
  },
}

export default meta

type Story = StoryObj<typeof Drawer>

export const Default: Story = {
  parameters: {
    layout: 'centered',
  },
  render: args => {
    const [open, setOpen] = useState(args.open)

    return (
      <div className="flex justify-center items-center">
        <Button onClick={() => setOpen(true)}>Open Drawer</Button>

        <Drawer
          {...args}
          open={open}
          onClose={() => {
            setOpen(false)
          }}
        >
          <Drawer.Content>
            <div
              className="[&>*]:text-ds-default"
              dangerouslySetInnerHTML={{ __html: String(args.children ?? '') }}
            />
          </Drawer.Content>
        </Drawer>
      </div>
    )
  },
}

export const LeftPosition: Story = {
  render: args => {
    const [open, setOpen] = useState(args.open)
    const [position, setPosition] = useState<'left' | 'right'>('left')

    return (
      <div className="flex flex-col gap-space-sm [&>*]:self-start">
        <div className="flex items-center gap-space-sm">
          <Switch
            checked={position === 'left'}
            onChange={(checked: boolean) =>
              setPosition(checked ? 'left' : 'right')
            }
            checkedChildren="Left"
            unCheckedChildren="Right"
            label="Open from the left"
          />
        </div>

        <Button onClick={() => setOpen(true)}>Open Drawer</Button>

        <Drawer
          {...args}
          position={position}
          open={open}
          onClose={() => {
            setOpen(false)
          }}
        >
          <Drawer.Content>
            <div
              className="[&>*]:text-ds-default"
              dangerouslySetInnerHTML={{ __html: String(args.children ?? '') }}
            />
          </Drawer.Content>
        </Drawer>
      </div>
    )
  },
}

export const FullScreen: Story = {
  render: args => {
    const [open, setOpen] = useState(args.open)

    return (
      <div>
        <Button onClick={() => setOpen(true)}>Open Drawer</Button>
        <Drawer
          {...args}
          fullScreen
          open={open}
          onClose={() => {
            setOpen(false)
          }}
        >
          <Drawer.Content>
            <div
              className="[&>*]:text-ds-default"
              dangerouslySetInnerHTML={{ __html: String(args.children ?? '') }}
            />
          </Drawer.Content>
        </Drawer>
      </div>
    )
  },
}

export const WithoutOverlay: Story = {
  args: {
    position: 'right',
    modal: false,
    title: 'Filters',
  },
  render: args => {
    const [open, setOpen] = useState(args.open)
    const [count, setCount] = useState(0)

    return (
      <div className="flex items-center gap-space-sm">
        <Button onClick={() => setOpen(true)}>Open Drawer</Button>
        <Button variant="outlinePrimary" onClick={() => setCount(count + 1)}>
          Clicked {count} times
        </Button>

        <Drawer {...args} open={open} onClose={() => setOpen(false)}>
          <Drawer.Content position="right">
            <p className="text-ds-default">
              The page behind stays usable while this drawer is open.
            </p>
          </Drawer.Content>
        </Drawer>
      </div>
    )
  },
}

export const Playground: Story = {
  argTypes: {
    children: { control: false },
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    return (
      <>
        <Button onClick={() => updateArgs({ open: true })}>Open drawer</Button>
        <Drawer
          {...args}
          onClose={() => {
            updateArgs({ open: false })
            args.onClose?.()
          }}
        >
          <Drawer.Content>
            <p className="text-ds-default">Drawer content</p>
          </Drawer.Content>
        </Drawer>
      </>
    )
  },
}
