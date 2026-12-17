import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Drawer from '..'
import { Button } from '@/components/button'
import { Switch } from '@/components/form'

const meta: Meta<typeof Drawer> = {
  title: 'UI/Drawer',
  component: Drawer,
  tags: ['dev'],
  parameters: {
    layout: 'centered',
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
        defaultValue: { summary: '600' },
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
    title: {
      control: 'text',
      description: 'The title of the drawer',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
      },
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
              dangerouslySetInnerHTML={{ __html: args.children }}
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
            onChange={(checked: typeof position) =>
              setPosition(checked ? 'left' : 'right')
            }
            checkedChildren="Left"
            unCheckedChildren="Right"
          />

          <p className="text-ds-default text-body-md">Change Position</p>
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
              dangerouslySetInnerHTML={{ __html: args.children }}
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
              dangerouslySetInnerHTML={{ __html: args.children }}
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
