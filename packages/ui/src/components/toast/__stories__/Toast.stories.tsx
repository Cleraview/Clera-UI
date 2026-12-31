import { createElement, useState } from 'react'
import { AiOutlineInfoCircle } from 'react-icons/ai'
import { MdCheckCircle, MdErrorOutline } from 'react-icons/md'
import { Toaster as SonnerRawToaster, toast as sonnerRawToast } from 'sonner'
import { action } from 'storybook/actions'
import { elementVariantKeys } from '@/components/_core/element-config'
import { Button } from '@/components/button'
import {
  customToast as toast,
  SonnerToaster,
  Toast,
  type ToastPosition,
  type ToastSlot,
} from '@/components/toast'
import type { Meta, StoryObj } from '@storybook/nextjs'

const TOAST_SLOTS: ToastSlot[] = [
  'icon',
  'content',
  'title',
  'description',
  'action',
  'close',
]

const positionOptions: ToastPosition[] = [
  'top-left',
  'top-center',
  'top-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
]

type ToastStoryArgs = React.ComponentProps<typeof Toast> & {
  position?: ToastPosition
}

const meta: Meta<ToastStoryArgs> = {
  title: 'Components/Message/Toast',
  component: Toast,
  parameters: {
    related: [
      {
        title: 'Components/Message/Callout',
        text: 'For a message that stays on the page, use a {callout}.',
      },
      {
        title: 'Components/Dialog/Alert Dialog',
        text: 'When people must decide before going on, use an {alert dialog}.',
      },
    ],
    layout: 'centered',
  },
  tags: ['category:feedback-and-status'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: elementVariantKeys,
      description:
        'Visual style of the toast, reflecting different semantic purposes (e.g., primary for default, success for confirmations, destructive for errors).',
      table: {
        type: { summary: elementVariantKeys.join(' | ') },
        defaultValue: { summary: 'primary' },
      },
    },
    rounded: {
      control: { type: 'radio' },
      options: ['none', 'sm', 'md', 'full'],
      description:
        'Controls the border radius of the toast for square, subtle rounding, or fully pill-shaped containers.',
      table: {
        type: { summary: "'none' | 'sm' | 'md' | 'full'" },
        defaultValue: { summary: 'md' },
      },
    },
    title: {
      control: 'text',
      description: 'Primary heading text of the toast.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: '-' },
      },
    },
    description: {
      control: 'text',
      description: 'Secondary message rendered below the title.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: '-' },
      },
    },
    icon: {
      control: { type: 'select' },
      options: ['none', 'info', 'success', 'error'],
      mapping: {
        none: null,
        info: <AiOutlineInfoCircle />,
        success: <MdCheckCircle />,
        error: <MdErrorOutline />,
      },
      labels: {
        none: 'None',
        info: 'Info Icon',
        success: 'Success Icon',
        error: 'Error Icon',
      },
      description: 'Optional icon displayed at the start of the toast.',
      table: {
        type: { summary: 'ReactNode | null' },
        defaultValue: { summary: 'null' },
      },
    },
    action: {
      control: false,
      description:
        'Optional action element (typically a button) rendered below the description.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: '-' },
      },
    },
    closable: {
      control: 'boolean',
      description:
        'Shows a close button. Pass `true` for the default "Close" label, or `{ label, icon }` to name it for its context and swap the icon.',
      table: {
        type: { summary: 'boolean | { label?: string; icon?: ReactNode }' },
        defaultValue: { summary: 'false' },
      },
    },
    button: {
      control: false,
      description:
        'A secondary button rendered next to `action`. It runs `onClick` and, inside `customToast`, closes the toast.',
      table: {
        type: { summary: '{ label: string; onClick?: () => void }' },
        defaultValue: { summary: 'undefined' },
      },
    },
    actionPlacement: {
      control: { type: 'radio' },
      options: ['bottom', 'left', 'right'],
      description: 'Where the action and button sit relative to the message.',
      table: {
        type: { summary: "'bottom' | 'left' | 'right'" },
        defaultValue: { summary: 'bottom' },
      },
    },
    classNames: {
      control: 'object',
      description:
        'Extra classes for each part: `icon`, `content`, `title`, `description`, `action` and `close`. Use `ds-*` token classes so light and dark keep working.',
      table: {
        type: { summary: 'Partial<Record<ToastSlot, string>>' },
        defaultValue: { summary: '{}' },
      },
    },
    onClose: {
      action: 'closed',
      description: 'Event handler triggered when the close button is clicked.',
      table: {
        type: { summary: '(e: MouseEvent) => void' },
      },
    },
    afterClose: {
      action: 'afterClose',
      description: 'Callback invoked after the toast close transition ends.',
      table: {
        type: { summary: '() => void' },
      },
    },
    className: {
      control: 'text',
      description: 'Custom class name applied to the toast root element.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '-' },
      },
    },
    position: {
      control: { type: 'select' },
      options: positionOptions,
      description:
        'Screen placement of the toast (top/bottom × left/center/right).',
      table: {
        type: { summary: positionOptions.join(' | ') },
        defaultValue: { summary: 'bottom-right' },
      },
    },
  },
  args: {
    variant: 'primary',
    rounded: 'md',
    title: 'Notification',
    description: 'Something just happened. Check it out.',
    closable: false,
    position: 'bottom-right',
    onClose: action('Toast closed'),
  },
}

export default meta

type Story = StoryObj<ToastStoryArgs>

export const Default: Story = {
  render: args => (
    <div className="space-y-4">
      <Button
        variant="outlineLight"
        onClick={() =>
          toast('Something just happened. Check it out', {
            duration: 5000,
            position: args.position,
            variant: args.variant,
            closable: args.closable,
          })
        }
      >
        Show Notification
      </Button>
      <SonnerToaster position={args.position} />
    </div>
  ),
}

export const Success: Story = {
  render: args => (
    <div className="space-y-4">
      <Button
        variant="outlineLight"
        onClick={() =>
          toast('Saved', {
            description: 'Your changes have been saved.',
            variant: 'success',
            position: args.position,
            closable: false,
          })
        }
      >
        Show Success
      </Button>
      <SonnerToaster position={args.position} />
    </div>
  ),
}

export const Destructive: Story = {
  render: args => (
    <div className="space-y-4">
      <Button
        variant="outlineLight"
        onClick={() =>
          toast('Failed', {
            description: 'We could not save your changes.',
            variant: 'destructive',
            position: args.position,
          })
        }
      >
        Show Error
      </Button>
      <SonnerToaster position={args.position} />
    </div>
  ),
}

export const WithIcon: Story = {
  render: args => (
    <div className="space-y-4">
      <Button
        variant="outlineLight"
        onClick={() =>
          toast('Heads up', {
            description: 'This message includes an icon.',
            icon: <AiOutlineInfoCircle />,
            position: args.position,
          })
        }
      >
        Show With Icon
      </Button>
      <SonnerToaster position={args.position} />
    </div>
  ),
}

export const WithAction: Story = {
  render: args => (
    <div className="space-y-4">
      <Button
        variant="outlineLight"
        onClick={() =>
          toast('New update available', {
            description: 'Restart the app to get the latest features.',
            position: args.position,
            action: {
              label: 'Restart',
              variant: 'primary',
              onClick: () => console.log('Restart'),
            },
          })
        }
      >
        Show With Action
      </Button>
      <SonnerToaster position={args.position} />
    </div>
  ),
}

export const MultipleActions: Story = {
  render: args => (
    <div className="space-y-4">
      <Button
        variant="outlineLight"
        onClick={() =>
          toast('Unsaved changes', {
            description: 'You have edits that have not been saved yet.',
            position: args.position,
            action: [
              {
                label: 'Save',
                variant: 'light',
                onClick: () => console.log('Save'),
              },
              {
                label: 'Discard',
                variant: 'secondary',
                onClick: () => console.log('Discard'),
              },
            ],
          })
        }
      >
        Show Multiple Actions
      </Button>
      <SonnerToaster position={args.position} />
    </div>
  ),
}

export const ActionPlacement: Story = {
  render: args => (
    <div className="flex flex-wrap gap-space-sm">
      <Button
        variant="outlineLight"
        onClick={() =>
          toast('Saved', {
            description:
              'Default placement, with the action below the content.',
            position: args.position,
            actionPlacement: 'bottom',
            action: { label: 'Undo', variant: 'primary' },
          })
        }
      >
        Bottom (default)
      </Button>
      <Button
        variant="outlineLight"
        onClick={() =>
          toast('Connection lost', {
            description: 'Action sits on the left with a divider.',
            position: args.position,
            actionPlacement: 'left',
            action: { label: 'Retry', variant: 'primary' },
          })
        }
      >
        Left placement
      </Button>
      <Button
        variant="outlineLight"
        onClick={() =>
          toast('New message', {
            description: 'Action sits on the right with a divider.',
            position: args.position,
            actionPlacement: 'right',
            action: [{ label: 'Open', variant: 'primary' }, { label: 'Mute' }],
          })
        }
      >
        Right placement
      </Button>
      <SonnerToaster position={args.position} />
    </div>
  ),
}

const AsyncActionDemo: React.FC<{ position?: ToastPosition }> = ({
  position,
}) => {
  const [savingLoading, setSavingLoading] = useState(false)
  const [publishLoading, setPublishLoading] = useState(false)

  const triggerSave = () =>
    toast('Save changes?', {
      description: 'Click "Save" to persist your edits.',
      position,
      action: {
        label: 'Save',
        onClick: async () => {
          setSavingLoading(true)
          try {
            await new Promise(resolve => setTimeout(resolve, 1500))
          } finally {
            setSavingLoading(false)
          }
        },
        loading: {
          title: 'Saving…',
          description: 'Hang tight while we sync your changes.',
        },
        success: {
          title: 'Saved',
          description: 'Your changes have been saved.',
        },
        error: {
          title: 'Save failed',
          description: 'We could not save your changes.',
        },
      },
    })

  const triggerPublish = () =>
    toast('Publish post?', {
      description: 'This will push your draft live.',
      position,
      action: {
        label: 'Publish',
        onClick: async () => {
          setPublishLoading(true)
          try {
            await new Promise((_, reject) =>
              setTimeout(() => reject(new Error('Network error')), 1500)
            )
          } finally {
            setPublishLoading(false)
          }
        },
        loading: {
          title: 'Publishing…',
          description: 'Pushing your draft to production.',
        },
        success: {
          title: 'Published',
          description: 'Your post is now live.',
        },
        error: (err: unknown) => ({
          title: 'Publish failed',
          description:
            err instanceof Error ? err.message : 'Something went wrong.',
        }),
      },
    })

  return (
    <div className="flex gap-space-sm">
      <Button variant="secondary" loading={savingLoading} onClick={triggerSave}>
        Async Action (resolves)
      </Button>
      <Button
        variant="outlineLight"
        loading={publishLoading}
        onClick={triggerPublish}
      >
        Async Action (rejects)
      </Button>
      <SonnerToaster position={position} />
    </div>
  )
}

export const WithAsyncAction: Story = {
  render: args => <AsyncActionDemo position={args.position} />,
}

export const Stacked: Story = {
  render: args => (
    <div className="flex flex-col gap-space-sm">
      <Button
        variant="outlineLight"
        onClick={() => {
          toast('Upload started', {
            description: 'We are preparing your files.',
            position: args.position,
          })
          setTimeout(
            () =>
              toast('Upload complete', {
                description: 'All files are synced.',
                position: args.position,
              }),
            1000
          )
        }}
      >
        Trigger Upload Flow
      </Button>
      <SonnerToaster position={args.position} />
    </div>
  ),
}

export const SonnerDemo: Story = {
  render: () => (
    <div className="space-y-4">
      <Button
        variant="outlineLight"
        onClick={() =>
          sonnerRawToast('Event has been created', {
            description: 'Sunday, December 03, 2023 at 9:00 AM',
            action: {
              label: 'Undo',
              onClick: () => console.log('Undo'),
            },
          })
        }
      >
        Show Toast
      </Button>

      {createElement(SonnerRawToaster, { richColors: false })}
    </div>
  ),
}

const TOAST_ICONS: Record<string, [string, string]> = {
  info: ['AiOutlineInfoCircle', 'react-icons/ai'],
  success: ['MdCheckCircle', 'react-icons/md'],
  error: ['MdErrorOutline', 'react-icons/md'],
}

const toastCode = (args: Record<string, unknown>) => {
  const icon = TOAST_ICONS[String(args.icon)]
  const title = String(args.title || 'Notification')
  const options = [
    args.description && `description: ${JSON.stringify(args.description)},`,
    icon && `icon: <${icon[0]} />,`,
    args.variant &&
      args.variant !== 'primary' &&
      `variant: '${String(args.variant)}',`,
    args.closable && 'closable: true,',
  ].filter(Boolean)
  const position = String(args.position ?? 'bottom-right')
  const call = options.length
    ? [
        `customToast(${JSON.stringify(title)}, {`,
        ...options.map(line => `  ${line}`),
        '})',
      ]
    : [`customToast(${JSON.stringify(title)})`]
  return [
    "import type { FC } from 'react'",
    "import { Button, SonnerToaster, customToast } from '@clera/ui'",
    ...(icon ? [`import { ${icon[0]} } from '${icon[1]}'`] : []),
    '',
    'export const ToastExample: FC = () => {',
    '  const notify = () =>',
    ...call.map(line => `    ${line}`),
    '',
    '  return (',
    '    <>',
    '      <Button onClick={notify}>Show notification</Button>',
    `      <SonnerToaster position="${position}" />`,
    '    </>',
    '  )',
    '}',
    '',
  ].join('\n')
}

export const CustomParts: Story = {
  render: args => (
    <div className="space-y-4">
      <Button
        variant="outlineLight"
        onClick={() =>
          toast('Draft saved', {
            description: 'Your changes are stored on this device.',
            icon: <MdCheckCircle aria-hidden />,
            variant: 'success',
            position: args.position,
            button: { label: 'View draft' },
            closable: { label: 'Dismiss draft message' },
            classNames: {
              title: 'text-ds-heading-sm',
              description: 'text-ds-body-sm',
            },
          })
        }
      >
        Show customized toast
      </Button>
      <SonnerToaster position={args.position} />
    </div>
  ),
}

export const Playground: Story = {
  parameters: {
    playground: {
      code: { template: toastCode },
      fields: {
        classNames: { $keys: { options: TOAST_SLOTS, strict: true } },
      },
    },
  },
  argTypes: {
    rounded: { table: { disable: true } },
    action: { table: { disable: true } },
    button: { table: { disable: true } },
    actionPlacement: { table: { disable: true } },
    onClose: { table: { disable: true } },
    afterClose: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  args: { icon: 'none' as never },
  render: args => (
    <div className="space-y-4">
      <Button
        variant="outlineLight"
        onClick={() =>
          toast(args.title || 'Notification', {
            description: args.description,
            icon: args.icon,
            variant: args.variant,
            closable: args.closable,
            classNames: args.classNames,
            actionPlacement: args.actionPlacement,
            position: args.position,
            duration: 5000,
          })
        }
      >
        Show notification
      </Button>
      <SonnerToaster position={args.position} />
    </div>
  ),
}
