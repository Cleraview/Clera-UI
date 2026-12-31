import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import AlertDialog from '..'
import { Button } from '@/components/button'
import { elementVariantKeys } from '@/components/_core/element-config'

const meta: Meta<typeof AlertDialog> = {
  title: 'Components/Dialog/Alert Dialog',
  component: AlertDialog,
  tags: ['dev', 'category:overlays'],
  parameters: {
    related: [
      {
        title: 'Components/Dialog',
        text: 'For any content that is not a decision, use a {dialog}.',
      },
      {
        title: 'Components/Message/Toast',
        text: 'To report the result afterwards, use a {toast}.',
      },
    ],
    layout: 'centered',
    playground: {
      code: {
        imports: ["import { Button } from '@clera/ui'"],
        hooks: [
          'const deleteProject = async () => {',
          "  await fetch('/api/projects/42', { method: 'DELETE' })",
          '}',
        ],
        bind: {
          trigger:
            '<Button variant="destructive" size="sm">Delete project</Button>',
          onOk: 'deleteProject',
        },
      },
    },
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'Alert dialog title text',
      table: {
        type: { summary: 'string' },
      },
    },
    message: {
      control: 'text',
      description: 'Message content displayed in the alert dialog body',
      table: {
        type: { summary: 'string' },
        defaultValue: {
          summary: 'Are you sure you want to delete this project?',
        },
      },
    },
    okText: {
      control: 'text',
      description: 'Label for the confirm button',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Confirm' },
      },
    },
    okButtonVariant: {
      control: 'select',
      options: elementVariantKeys,
      description: 'Variant style for the confirm button',
      table: {
        type: { summary: 'VariantType' },
        defaultValue: { summary: 'destructive' },
      },
    },
    cancelButtonVariant: {
      control: 'select',
      options: elementVariantKeys,
      description: 'Variant style for the cancel button',
      table: {
        type: { summary: 'VariantType' },
        defaultValue: { summary: 'ghost' },
      },
    },
    cancelText: {
      control: 'text',
      description: 'Label for the cancel button',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Cancel' },
      },
    },
    blur: {
      control: 'boolean',
      description:
        'Blurs the page behind the alert dialog overlay. Turn it off for a plain tinted overlay.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
  },
  args: {
    title: 'Delete Project',
    message:
      'Are you sure you want to delete this project? This action cannot be undone.',
    okText: 'Delete',
    cancelText: 'Cancel',
    blur: true,
  },
}

export default meta
type Story = StoryObj<typeof AlertDialog>

export const Default: Story = {
  tags: [],
  args: {
    trigger: (
      <Button variant="destructive" size="sm">
        Delete Project(s)
      </Button>
    ),
  },
  render: args => (
    <AlertDialog
      {...args}
      onOk={() =>
        new Promise<void>(resolve => {
          setTimeout(resolve, 1000)
        })
      }
    />
  ),
}

export const WithTriggerButton: Story = {
  tags: ['hidden'],
  args: {
    trigger: <Button variant="outlineSecondary">Delete Message</Button>,
  },
  render: args => (
    <AlertDialog
      {...args}
      trigger={args.trigger}
      onOk={() =>
        new Promise<void>(resolve => {
          setTimeout(resolve, 1000)
        })
      }
    />
  ),
}

export const WithLoadingState: Story = {
  tags: ['hidden'],
  render: args => (
    <AlertDialog
      {...args}
      title="Deleting Project"
      message="This process may take a few seconds. The dialog will be locked during the operation."
      onOk={() =>
        new Promise<void>(resolve => {
          setTimeout(resolve, 3000)
        })
      }
    />
  ),
}

export const PreventCloseDuringLoading: Story = {
  tags: ['hidden'],
  render: args => (
    <AlertDialog
      {...args}
      title="Processing Request"
      message="You cannot close this dialog while the request is being processed."
      onOk={() =>
        new Promise<void>(resolve => {
          setTimeout(resolve, 4000)
        })
      }
    />
  ),
}

export const CustomText: Story = {
  tags: ['hidden'],
  render: args => (
    <AlertDialog
      {...args}
      title="Archive Project"
      message="Archiving will remove this project from active view. You can restore it later."
      okText="Archive"
      cancelText="Back"
      trigger={<Button variant="secondary">Open Custom Alert</Button>}
      onOk={() =>
        new Promise<void>(resolve => {
          setTimeout(resolve, 1500)
        })
      }
    />
  ),
}
