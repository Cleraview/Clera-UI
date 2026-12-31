import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useArgs } from 'storybook/preview-api'
import Dialog from '..'
import { Button } from '@/components/button'
import { Switch } from '@/components/form'

const meta: Meta<typeof Dialog> = {
  title: 'Components/Dialog',
  component: Dialog,
  tags: ['dev', 'category:overlays'],
  parameters: {
    related: [
      {
        title: 'Components/Dialog/Alert Dialog',
        text: 'To ask people to confirm or cancel, use an {alert dialog}.',
      },
      {
        title: 'Components/Drawer',
        text: 'For a panel that slides in from the edge, use a {drawer}.',
      },
      {
        title: 'Components/Popover',
        text: 'For a small panel that keeps the page usable, use a {popover}.',
      },
    ],
    layout: 'centered',
    playground: {
      code: {
        imports: ["import { Button } from '@clera/ui'"],
        skip: ['children'],
        children: [
          '<Dialog.Content>',
          '  <p>This is a sample dialog content body.</p>',
          '</Dialog.Content>',
        ],
        wrap: {
          before: [
            '<>',
            '  <Button onClick={() => setOpen(true)}>Open dialog</Button>',
          ],
          after: ['</>'],
        },
      },
      actions: {
        onOpenChange: {
          code: {
            imports: ["import { useState } from 'react'"],
            hooks: ['const [open, setOpen] = useState(false)'],
            handler: 'setOpen',
            bind: { open: 'open' },
          },
        },
      },
    },
  },
  argTypes: {
    open: {
      control: 'boolean',
      description: 'Controls whether the dialog is open or closed',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg', 'xl', 'full'],
      description:
        'Sets the dialog width. `full` fills the whole screen with no corners, for viewers like `Lightbox`.',
      table: {
        type: { summary: 'sm | md | lg | xl | full' },
        defaultValue: { summary: 'md' },
      },
    },
    position: {
      control: { type: 'select' },
      options: ['center', 'top', 'bottom'],
      description: 'Sets the position of the dialog on screen',
      table: {
        type: { summary: 'center | top | bottom' },
        defaultValue: { summary: 'center' },
      },
    },
    title: {
      control: 'text',
      description: 'Title text displayed at the top of the dialog',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
      },
    },
    description: {
      control: 'text',
      description:
        'Description under the title. Pass a node to mark up parts of it, like a type in `code`.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: '' },
      },
    },
    showCloseButton: {
      control: 'boolean',
      description: 'Whether to show the close button in the dialog header',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    blur: {
      control: 'boolean',
      description:
        'Blurs the page behind the dialog overlay. Turn it off for a plain tinted overlay.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    hideTitle: {
      control: 'boolean',
      description:
        'Keeps the `title` as the accessible name for screen readers but hides it from view. Use it when the content explains itself, like a photo viewer.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    className: {
      control: 'text',
      description: 'Additional classes for the dialog panel.',
      table: { type: { summary: 'string' } },
    },
    overlayClassName: {
      control: 'text',
      description:
        'Additional classes for the overlay behind the dialog, like a darker token background.',
      table: { type: { summary: 'string' } },
    },
    onKeyDown: {
      control: false,
      description:
        'Called for key presses anywhere inside the dialog, for shortcuts like arrow keys.',
      table: {
        type: { summary: '(event: KeyboardEvent<HTMLDivElement>) => void' },
      },
    },
    onOpenChange: {
      action: 'openChanged',
      description:
        'Called with the next open state when the dialog opens or closes, including Escape and outside clicks.',
      table: { type: { summary: '(open: boolean) => void' } },
    },
    children: {
      control: 'text',
      description: 'Content rendered inside the dialog',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'Dialog content goes here' },
      },
    },
  },
  args: {
    open: false,
    title: 'Dialog Title',
    description: 'This is an example dialog description.',
    size: 'lg',
    position: 'center',
    showCloseButton: true,
    blur: true,
    hideTitle: false,
    className: '',
    overlayClassName: '',
    children: '<p>This is a sample dialog content body.</p>',
  },
}

export default meta

type Story = StoryObj<typeof Dialog>

export const Default: Story = {
  render: args => {
    const [open, setOpen] = useState(args.open)

    return (
      <div>
        <Button onClick={() => setOpen(true)}>Open Dialog</Button>
        <Dialog {...args} open={open} onOpenChange={setOpen}>
          <Dialog.Content>
            <div
              className="[&>*]:text-ds-default"
              dangerouslySetInnerHTML={{ __html: String(args.children ?? '') }}
            />
          </Dialog.Content>
        </Dialog>
      </div>
    )
  },
}

export const PositionVariants: Story = {
  render: args => {
    const [open, setOpen] = useState(args.open)
    const [position, setPosition] = useState<'center' | 'top' | 'bottom'>(
      'center'
    )

    return (
      <div className="flex flex-col gap-space-sm">
        <div className="flex items-center gap-space-sm">
          <Switch
            checked={position === 'top'}
            onChange={(checked: boolean) =>
              setPosition(checked ? 'top' : 'bottom')
            }
            checkedChildren="Top"
            unCheckedChildren="Bottom"
            label="Show at the top"
          />
        </div>

        <Button onClick={() => setOpen(true)}>Open Dialog</Button>

        <Dialog
          {...args}
          position={position}
          open={open}
          onOpenChange={setOpen}
        >
          <Dialog.Content>
            <div
              className="[&>*]:text-ds-default"
              dangerouslySetInnerHTML={{ __html: String(args.children ?? '') }}
            />
          </Dialog.Content>
        </Dialog>
      </div>
    )
  },
}

export const LargeDialog: Story = {
  render: args => {
    const [open, setOpen] = useState(args.open)

    return (
      <div>
        <Button onClick={() => setOpen(true)}>Open Large Dialog</Button>

        <Dialog {...args} size="lg" open={open} onOpenChange={setOpen}>
          <Dialog.Content>
            <div
              className="[&>*]:text-ds-default"
              dangerouslySetInnerHTML={{ __html: String(args.children ?? '') }}
            />
          </Dialog.Content>
        </Dialog>
      </div>
    )
  },
}

export const WithFooter: Story = {
  render: args => {
    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)

    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Dialog</Button>

        <Dialog {...args} open={open} onOpenChange={setOpen} loading={loading}>
          <Dialog.Content>
            <p className="text-ds-body-lg text-ds-default">
              This dialog includes a footer with two action buttons.
            </p>
          </Dialog.Content>

          <Dialog.Footer>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              loading={loading}
              onClick={() => {
                setLoading(true)
                setTimeout(() => {
                  setLoading(false)
                  setOpen(false)
                }, 3000)
              }}
            >
              Confirm
            </Button>
          </Dialog.Footer>
        </Dialog>
      </>
    )
  },
}

export const FullScreen: Story = {
  render: args => {
    const [open, setOpen] = useState(false)
    const [lastKey, setLastKey] = useState('none yet')

    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Full Screen</Button>

        <Dialog
          {...args}
          open={open}
          onOpenChange={setOpen}
          size="full"
          hideTitle
          title="Release notes"
          description={undefined}
          className="flex flex-col"
          overlayClassName="bg-ds-scrim-bold"
          onKeyDown={event => setLastKey(event.key)}
        >
          <Dialog.Content className="flex flex-1 flex-col items-center justify-center gap-space-sm">
            <p className="text-ds-heading-md text-ds-default">
              Release notes for 2.4
            </p>
            <p className="text-ds-body-md text-ds-subtle">
              Last key pressed: {lastKey}
            </p>
          </Dialog.Content>
        </Dialog>
      </>
    )
  },
  args: { size: 'full', hideTitle: true },
  parameters: {
    docs: {
      description: {
        story:
          'A full screen dialog with a hidden title. The title still names the dialog for screen readers. Press any key to see `onKeyDown`, and Escape to close.',
      },
    },
  },
}

export const Playground: Story = {
  argTypes: {
    children: { control: false },
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    const setOpen = (open: boolean) => {
      updateArgs({ open })
      args.onOpenChange?.(open)
    }
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open dialog</Button>
        <Dialog {...args} onOpenChange={setOpen}>
          <Dialog.Content>
            <p className="text-ds-default">
              This is a sample dialog content body.
            </p>
          </Dialog.Content>
        </Dialog>
      </>
    )
  },
}
