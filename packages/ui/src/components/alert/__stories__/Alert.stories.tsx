import type { Meta, StoryObj } from '@storybook/nextjs'
import { Alert } from '../Alert'
import { AiOutlineInfoCircle, AiFillAccountBook } from 'react-icons/ai'
import { MdDisabledByDefault } from 'react-icons/md'
import { Avatar } from '@/components/avatar'
import { Button } from '@/components/button'
import { elementVariantKeys } from '@/components/_core/element-config'

const meta: Meta<typeof Alert> = {
  title: 'Components/Alert',
  component: Alert,
  parameters: {
    related: [
      {
        title: 'Components/Toast',
        text: 'For a brief message that disappears on its own, use a {toast}.',
      },
      {
        title: 'Components/Dialog/Alert Dialog',
        text: 'When people must make a decision before going on, use an {alert dialog}.',
      },
      {
        title: 'Components/Badge',
        text: 'To show a short status label, use a {badge}.',
      },
    ],
    layout: 'centered',
    playground: {
      code: {
        props: {
          icon: {
            none: null,
            info: {
              jsx: '<AiOutlineInfoCircle />',
              imports: ["import { AiOutlineInfoCircle } from 'react-icons/ai'"],
            },
            account: {
              jsx: '<AiFillAccountBook />',
              imports: ["import { AiFillAccountBook } from 'react-icons/ai'"],
            },
            disabled: {
              jsx: '<MdDisabledByDefault />',
              imports: ["import { MdDisabledByDefault } from 'react-icons/md'"],
            },
          },
        },
      },
      actions: {
        onClose: {
          run: ({ restore }: { restore: (label: string) => void }) =>
            restore('Show alert again'),
          code: {
            imports: ["import { useState } from 'react'"],
            hooks: ['const [open, setOpen] = useState(true)'],
            guard: 'if (!open) return null',
            handler: '() => setOpen(false)',
          },
        },
      },
    },
  },
  tags: ['dev', 'category:feedback-and-status'],
  args: {
    variant: 'primary',
    icon: 'info',
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'The main title text of the alert.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
      },
    },
    description: {
      control: 'text',
      description:
        'Additional descriptive text providing more details about the alert.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
      },
    },
    banner: {
      control: 'boolean',
      description:
        'When true, styles the alert as a banner that spans the full width of its container.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    align: {
      control: { type: 'inline-radio' },
      options: ['start', 'center'],
      description:
        'Horizontal position of the icon, text and action as a group. <code>center</code> suits a full width banner like a site announcement.',
      table: {
        type: { summary: "'start' | 'center'" },
        defaultValue: { summary: 'start' },
      },
    },
    layout: {
      control: { type: 'inline-radio' },
      options: ['stacked', 'inline'],
      description:
        'How the title and description sit. <code>inline</code> puts them on one row and wraps on narrow screens.',
      table: {
        type: { summary: "'stacked' | 'inline'" },
        defaultValue: { summary: 'stacked' },
      },
    },
    role: {
      control: { type: 'inline-radio' },
      options: ['alert', 'status', 'region', 'note'],
      description:
        'How screen readers treat the alert. <code>alert</code> is read out at once, so keep it for urgent messages. Use <code>status</code> for quiet updates, and <code>region</code> with <code>aria-label</code> for a notice that is always on the page.',
      table: {
        type: { summary: "'alert' | 'status' | 'region' | 'note'" },
        defaultValue: { summary: 'alert' },
      },
    },
    'aria-label': {
      control: 'text',
      description:
        'Names the alert. Required with <code>role="region"</code>, for example <code>Announcement</code>.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
    closable: {
      control: 'boolean',
      description:
        'When true, displays a close button allowing users to dismiss the alert.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    action: {
      control: 'object',
      description:
        'A React node (e.g., a button) to display as an action within the alert.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'null' },
      },
    },
    onClose: {
      action: 'closed',
      description: 'Callback function triggered when the alert is dismissed.',
      table: {
        type: { summary: '() => void' },
        defaultValue: { summary: '() => {}' },
      },
    },
    afterClose: {
      action: 'after closed',
      description:
        'Callback function triggered after the close animation completes.',
      table: {
        type: { summary: '() => void' },
        defaultValue: { summary: '() => {}' },
      },
    },
    variant: {
      control: { type: 'select' },
      options: elementVariantKeys,
      description:
        'Visual style of the alert, reflecting different semantic purposes (e.g., primary for main actions, destructive for dangerous actions).',
      table: {
        type: { summary: elementVariantKeys.join(' | ') },
        defaultValue: { summary: 'primary' },
      },
    },
    icon: {
      control: { type: 'select' },
      options: ['none', 'info', 'account', 'disabled'],
      description: 'Use <code>react-icons</code> as a based lib',
      mapping: {
        none: null,
        info: <AiOutlineInfoCircle />,
        account: <AiFillAccountBook />,
        disabled: <MdDisabledByDefault />,
      },
      labels: {
        none: 'None',
        info: 'Info Icon',
        account: 'Account Icon',
        disabled: 'Disabled Icon',
      },
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    leading: {
      control: false,
      description:
        'Free content for the left side, like an avatar, image or spinner. It keeps its own size and replaces <code>icon</code> when both are set.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    leadingAlign: {
      control: { type: 'inline-radio' },
      options: ['auto', 'start', 'center', 'end'],
      description:
        'Vertical position of the icon or leading content. <code>auto</code> aligns to the top when the alert has more than one row, and centers it otherwise.',
      table: {
        type: { summary: "'auto' | 'start' | 'center' | 'end'" },
        defaultValue: { summary: 'auto' },
      },
    },
    actionAlign: {
      control: { type: 'inline-radio' },
      options: ['auto', 'start', 'center', 'end'],
      description:
        'Vertical position of the action and close button. <code>auto</code> follows the same rule as <code>leadingAlign</code>.',
      table: {
        type: { summary: "'auto' | 'start' | 'center' | 'end'" },
        defaultValue: { summary: 'auto' },
      },
    },
    actionPlacement: {
      control: { type: 'inline-radio' },
      options: ['side', 'bottom'],
      description:
        'Where the action sits. <code>side</code> puts it on the right and <code>bottom</code> puts it under the description, lined up with the text.',
      table: {
        type: { summary: "'side' | 'bottom'" },
        defaultValue: { summary: 'side' },
      },
    },
    actionDirection: {
      control: { type: 'inline-radio' },
      options: ['horizontal', 'vertical'],
      description:
        'How several actions are laid out. <code>vertical</code> stacks them in a column, on the side or under the description.',
      table: {
        type: { summary: "'horizontal' | 'vertical'" },
        defaultValue: { summary: 'horizontal' },
      },
    },
    truncate: {
      control: 'boolean',
      description:
        'Cuts the title to one line with an ellipsis at the width of the text area. A string title also shows its full text on hover. The description always wraps.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
  },
}
export default meta

type Story = StoryObj<typeof Alert>

export const Solid: Story = {
  args: {
    title: 'This is an alert',
    description: 'Here is the description text for the alert.',
    closable: true,
  },
}

export const Success: Story = {
  args: {
    title: 'Your data has been successfully saved.',
    variant: 'success',
    icon: 'account' as never,
    closable: true,
  },
}

export const Warning: Story = {
  args: {
    title: 'Account under review',
    variant: 'warning',
    closable: true,
  },
  render: args => (
    <Alert
      description={
        <p>
          Your account is being reviewed by our{' '}
          <strong className="font-bold underline">Technical Support.</strong>
        </p>
      }
      {...args}
    />
  ),
}

export const Info: Story = {
  args: {
    variant: 'info',
    closable: true,
  },
  render: args => (
    <Alert
      description={
        <p>
          We just updated our terms and condition,{' '}
          <a href="javascript:void(0);" className="underline font-semibold">
            learn more
          </a>
        </p>
      }
      {...args}
    />
  ),
}

export const Destructive: Story = {
  args: {
    title: 'Your account has been disabled',
    variant: 'destructive',
    icon: 'disabled' as never,
  },
}

export const WithAction: Story = {
  args: {
    title: 'Action Alert',
    description: 'This alert includes an action button.',
    variant: 'outlinePrimary',
    closable: true,
    action: (
      <Button variant="primary" size="sm">
        Retry
      </Button>
    ),
  },
}

export const Banner: Story = {
  args: {
    title: 'Banner Alert',
    banner: true,
    closable: true,
    variant: 'outlinePrimary',
  },
}

export const Announcement: Story = {
  args: {
    banner: true,
    variant: 'secondary',
    rounded: 'none',
    align: 'center',
    layout: 'inline',
    role: 'region',
    'aria-label': 'Announcement',
    icon: 'info' as never,
    title: 'Under development',
    description:
      'Clera is still being built. Components and APIs may change before the first stable release.',
  },
  parameters: {
    docs: {
      description: {
        story:
          'A site wide notice. <code>align="center"</code> and <code>layout="inline"</code> keep it to one centered row, and <code>role="region"</code> with <code>aria-label</code> stops screen readers from reading it out on every page.',
      },
    },
  },
}

export const Alignment: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'With only a title or only a description, the icon, text, action and close button are centered. With both, they line up with the first line.',
      },
    },
  },
  render: args => (
    <div className="flex w-[480px] flex-col gap-3">
      <Alert
        {...args}
        variant="outlineSuccess"
        title="Your changes were saved"
        action={
          <Button size="sm" variant="success">
            Undo
          </Button>
        }
        closable
      />
      <Alert
        {...args}
        variant="outlineInfo"
        description="We will email you when the export is ready."
        action={
          <Button size="sm" variant="outlineInfo">
            View
          </Button>
        }
        closable
      />
      <Alert
        {...args}
        variant="outlineWarning"
        title="Storage almost full"
        description="You have used 95% of your space. Free some up or upgrade your plan."
        action={
          <Button size="sm" variant="warning">
            Upgrade
          </Button>
        }
        closable
      />
      <Alert
        {...args}
        variant="outlineWarning"
        title="Storage almost full"
        description="You have used 95% of your space. Free some up or upgrade your plan."
        leadingAlign="center"
        actionAlign="center"
        action={
          <Button size="sm" variant="warning">
            Upgrade
          </Button>
        }
        closable
      />
    </div>
  ),
}

export const CustomLeading: Story = {
  args: {
    variant: 'outlineSecondary',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Pass any element to <code>leading</code>, like an avatar or an image. It keeps its own size and follows <code>leadingAlign</code>.',
      },
    },
  },
  render: args => (
    <div className="flex w-[480px] flex-col gap-3">
      <Alert
        {...args}
        leading={<Avatar name="Maya Chen" size="sm" />}
        title="Maya Chen mentioned you"
        description="Can you review the pricing copy before Friday?"
        action={
          <Button size="sm" variant="secondary">
            Reply
          </Button>
        }
        closable
      />
      <Alert
        {...args}
        leading={
          <img
            alt=""
            src="/assets/color-illustration.jpg"
            className="size-10 rounded-md object-cover"
          />
        }
        title="New color guide is live"
        description="See how to pick colors for status, surfaces and charts."
        action={
          <Button size="sm" variant="outlineSecondary">
            Read
          </Button>
        }
      />
    </div>
  ),
}

export const Truncation: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The title stays on one line and ends with an ellipsis at the width of its container. Hover it to read the full text. The description wraps. Set <code>truncate</code> to false to let the title wrap too.',
      },
    },
  },
  render: args => (
    <div className="flex w-[360px] flex-col gap-3">
      <Alert
        {...args}
        title="Your subscription renews on 12 January with the annual plan"
        description="We will charge the card ending in 4242. Update it in billing settings if needed."
        closable
      />
      <Alert
        {...args}
        truncate={false}
        title="Your subscription renews on 12 January with the annual plan"
        closable
      />
    </div>
  ),
}

export const ActionBottom: Story = {
  args: {
    variant: 'outlineInfo',
    title: 'A new version is available',
    description: 'Restart to get the latest fixes and features.',
    actionPlacement: 'bottom',
    closable: true,
    action: (
      <>
        <Button size="sm" variant="info">
          Restart now
        </Button>
        <Button size="sm" variant="outlineInfo">
          Later
        </Button>
      </>
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          'Set <code>actionPlacement</code> to bottom to put actions under the description. This leaves more room for the text and fits several buttons.',
      },
    },
  },
  render: args => (
    <div className="w-[480px]">
      <Alert {...args} />
    </div>
  ),
}

export const ActionVertical: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Set <code>actionDirection</code> to vertical to stack actions in a column. It works on the side and with <code>actionPlacement</code> set to bottom.',
      },
    },
  },
  render: args => (
    <div className="flex w-[480px] flex-col gap-3">
      <Alert
        {...args}
        variant="outlineDestructive"
        title="Payment failed"
        description="Your card was declined. Update it to keep your plan active."
        actionDirection="vertical"
        action={
          <>
            <Button size="sm" variant="destructive">
              Update card
            </Button>
            <Button size="sm" variant="outlineDestructive">
              Remind me later
            </Button>
          </>
        }
      />
      <Alert
        {...args}
        variant="outlinePrimary"
        title="Invite your team"
        description="Projects move faster when everyone is in the same place."
        actionPlacement="bottom"
        actionDirection="vertical"
        action={
          <>
            <Button size="sm" variant="primary">
              Send invites
            </Button>
            <Button size="sm" variant="outlinePrimary">
              Copy invite link
            </Button>
          </>
        }
        closable
      />
    </div>
  ),
}

export const MinWidth: Story = {
  args: {
    title: 'Saved',
    variant: 'success',
    closable: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          'A short alert keeps a minimum width of 256px so it does not shrink into a pill. Banners skip it and fill their container.',
      },
    },
  },
}
