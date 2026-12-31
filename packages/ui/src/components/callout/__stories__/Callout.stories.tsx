import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs'
import { AiOutlineInfoCircle, AiFillAccountBook } from 'react-icons/ai'
import { MdDisabledByDefault } from 'react-icons/md'
import { RiCloseCircleLine } from 'react-icons/ri'
import { Callout } from '@/components/callout'
import type {
  CalloutProps,
  CalloutSlot,
  CalloutVariant,
} from '@/components/callout'
import { Avatar } from '@/components/avatar'
import { Button } from '@/components/button'

const LONG_DESCRIPTION =
  'Your workspace will move to the new billing system on 1 March. Invoices, receipts and payment methods carry over, and nothing changes for your team until then.'

const OUTLINE_SAMPLES: { variant: CalloutVariant; title: string }[] = [
  { variant: 'outlineInfo', title: 'Export started' },
  { variant: 'outlineSuccess', title: 'Invite accepted' },
  { variant: 'outlineWarning', title: 'Storage almost full' },
  { variant: 'outlineDestructive', title: 'Upload rejected' },
  { variant: 'outlinePrimary', title: 'New workspace ready' },
  { variant: 'outlineLight', title: 'Read only copy' },
]

const CALLOUT_VARIANTS: CalloutVariant[] = [
  'info',
  'success',
  'warning',
  'destructive',
  'primary',
  'light',
  'outlineInfo',
  'outlineSuccess',
  'outlineWarning',
  'outlineDestructive',
  'outlinePrimary',
  'outlineLight',
]

const CALLOUT_SLOTS: CalloutSlot[] = [
  'icon',
  'main',
  'content',
  'title',
  'description',
  'action',
  'details',
  'toggle',
  'close',
]

const meta: Meta<typeof Callout> = {
  title: 'Components/Message/Callout',
  component: Callout,
  parameters: {
    related: [
      {
        title: 'Components/Message/Banner',
        text: 'For a message about the whole app, use a {banner}.',
      },
      {
        title: 'Components/Message/Status Hint',
        text: 'For a short status with detail on demand, use a {status hint}.',
      },
      {
        title: 'Components/Message/Toast',
        text: 'For a brief message that disappears on its own, use a {toast}.',
      },
    ],
    layout: 'centered',
    canvas: {
      options: [
        {
          title: 'Content',
          items: [
            {
              key: 'longText',
              label: 'Long text',
              type: 'switch',
              default: false,
              args: (isOn: boolean) =>
                isOn ? { description: LONG_DESCRIPTION } : {},
            },
            {
              key: 'showIcon',
              label: 'Show icon',
              type: 'switch',
              default: (args: Record<string, unknown>) => args.icon !== 'none',
              args: (isOn: boolean) => ({ icon: isOn ? 'default' : 'none' }),
            },
          ],
        },
        {
          title: 'Behavior',
          items: [
            {
              key: 'closable',
              label: 'Closable',
              type: 'switch',
              default: (args: Record<string, unknown>) =>
                Boolean(args.closable),
              args: (isOn: boolean) => ({ closable: isOn }),
            },
            {
              key: 'collapsible',
              label: 'Collapsible',
              type: 'switch',
              default: (args: Record<string, unknown>) =>
                Boolean(args.collapsible),
              args: (isOn: boolean) => ({ collapsible: isOn }),
            },
          ],
        },
      ],
    },
    playground: {
      fields: {
        classNames: { $keys: { options: CALLOUT_SLOTS, strict: true } },
      },
      code: {
        props: {
          icon: {
            default: null,
            none: { jsx: 'false' },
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
        onOpenChange: {
          run: ({ restore }: { restore: (label: string) => void }) =>
            restore('Show callout again'),
          code: {
            imports: ["import { useState } from 'react'"],
            hooks: ['const [open, setOpen] = useState(true)'],
            handler: 'setOpen',
            bind: { open: 'open' },
          },
        },
      },
    },
  },
  tags: ['dev', 'category:feedback-and-status'],
  args: {
    variant: 'info',
    icon: 'default' as never,
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'The main text of the callout.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    description: {
      control: 'text',
      description: 'Extra detail shown under the title.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    details: {
      control: false,
      description:
        'More content under the description, like a list. With `collapsible`, only this part folds and the description stays visible.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    variant: {
      control: { type: 'select' },
      options: CALLOUT_VARIANTS,
      description:
        'Color and meaning of the callout. It also picks the default icon. Outline variants have a border instead of a tint.',
      table: {
        type: { summary: CALLOUT_VARIANTS.join(' | ') },
        defaultValue: { summary: 'info' },
      },
    },
    icon: {
      control: { type: 'select' },
      options: ['default', 'none', 'info', 'account', 'disabled'],
      description:
        'Content on the left, like an icon, an avatar or an image. Leave it out to get the icon for the `variant`, or pass `false` to show none.',
      mapping: {
        default: undefined,
        none: false,
        info: <AiOutlineInfoCircle />,
        account: <AiFillAccountBook />,
        disabled: <MdDisabledByDefault />,
      },
      labels: {
        default: 'Variant icon',
        none: 'None',
        info: 'Info icon',
        account: 'Account icon',
        disabled: 'Disabled icon',
      },
      table: {
        type: { summary: 'ReactNode | false' },
        defaultValue: { summary: 'icon for the variant' },
      },
    },
    iconLabel: {
      control: 'text',
      description:
        'Names the icon for screen readers. Set it when the icon says something the text does not, for example `Warning`. Without it the icon is hidden from screen readers.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
    action: {
      control: false,
      description: 'Buttons or links that act on the message.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    actionPlacement: {
      control: { type: 'inline-radio' },
      options: ['side', 'bottom'],
      description:
        'Where the action sits. `side` puts it on the right and `bottom` puts it under the description, lined up with the text.',
      table: {
        type: { summary: "'side' | 'bottom'" },
        defaultValue: { summary: 'side' },
      },
    },
    actionDirection: {
      control: { type: 'inline-radio' },
      options: ['horizontal', 'vertical'],
      description:
        'How several actions are laid out. `vertical` stacks them in a column, on the side or under the description.',
      table: {
        type: { summary: "'horizontal' | 'vertical'" },
        defaultValue: { summary: 'horizontal' },
      },
    },
    truncate: {
      control: 'boolean',
      description:
        'Cuts the title to one line with an ellipsis. A string title shows its full text on hover. Keep it for short labels, because the hidden text cannot be reached by keyboard or touch.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    rounded: {
      control: { type: 'select' },
      options: ['none', 'sm', 'md', 'full'],
      description: 'Corner radius of the callout.',
      table: {
        type: { summary: "'none' | 'sm' | 'md' | 'full'" },
        defaultValue: { summary: 'md' },
      },
    },
    fullWidth: {
      control: 'boolean',
      description:
        'Fills the width of its container. Without it the callout is as wide as its text, never narrower than 256px and never wider than the container.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    role: {
      control: { type: 'select' },
      options: ['note', 'alert', 'status', 'region'],
      description:
        'How screen readers treat the callout. `note` is quiet, for a message that is there when the page loads. Use `alert` for an error that appears later, and `status` for good news that appears later.',
      table: {
        type: { summary: "'note' | 'alert' | 'status' | 'region'" },
        defaultValue: { summary: 'note' },
      },
    },
    closable: {
      control: 'boolean',
      description:
        'Shows a close button. Pass an object to change its accessible `label`, its `icon` or its `tooltip`. The tooltip shows the label by default, and `false` hides it.',
      table: {
        type: {
          summary:
            'boolean | { label?: string, icon?: ReactNode, tooltip?: ReactNode | false }',
        },
        defaultValue: { summary: 'false' },
      },
    },
    open: {
      control: 'boolean',
      description:
        'Whether the callout is shown, when you control it yourself. Pair it with `onOpenChange`.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'undefined' },
      },
    },
    defaultOpen: {
      control: false,
      description: 'Whether the callout starts shown, when it controls itself.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    onOpenChange: {
      action: 'open changed',
      description:
        'Runs with `false` when someone closes the callout. Focus then moves to the next focusable element on the page.',
      table: {
        type: { summary: '(open: boolean) => void' },
        defaultValue: { summary: 'undefined' },
      },
    },
    collapsible: {
      control: 'boolean',
      description:
        'Shows a toggle that folds content away. With `details`, only the details fold. Without it, the description and the bottom actions fold and the title stays visible. Pass an object to change `expandLabel`, `collapseLabel`, the `icon`, or set `tooltip` to `false`.',
      table: {
        type: {
          summary:
            'boolean | { expandLabel?: string, collapseLabel?: string, icon?: ReactNode, tooltip?: boolean }',
        },
        defaultValue: { summary: 'false' },
      },
    },
    expanded: {
      control: 'boolean',
      description:
        'Whether the details are shown, when you control it yourself. Pair it with `onExpandedChange`.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'undefined' },
      },
    },
    defaultExpanded: {
      control: 'boolean',
      description: 'Whether the details start shown, when it controls itself.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    onExpandedChange: {
      action: 'expanded changed',
      description: 'Runs with the new state when someone uses the toggle.',
      table: {
        type: { summary: '(expanded: boolean) => void' },
        defaultValue: { summary: 'undefined' },
      },
    },
    classNames: {
      control: 'object',
      description:
        'Extra classes for each part: `icon`, `main`, `content`, `title`, `details`, `description`, `action`, `toggle` and `close`. Use `ds-*` token classes so light and dark keep working.',
      table: {
        type: { summary: 'Partial<Record<CalloutSlot, string>>' },
        defaultValue: { summary: '{}' },
      },
    },
    className: {
      control: 'text',
      description: 'Extra classes for the root element.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
  },
}
export default meta

type Story = StoryObj<typeof Callout>

export const Default: Story = {
  args: {
    title: 'Editing is restricted',
    description: 'You can view this page, but only owners can change it.',
  },
}

export const Variants: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'A soft tint with a colored icon. Pick the variant by what the message means.',
      },
    },
  },
  render: args => (
    <div className="flex w-full max-w-[600px] flex-col gap-space-sm">
      <Callout
        {...args}
        fullWidth
        variant="info"
        title="Editing is restricted"
        description="You can view this page, but only owners can change it."
        actionPlacement="bottom"
        action={
          <a href="#access" className="font-semibold underline">
            Request access
          </a>
        }
      />
      <Callout
        {...args}
        fullWidth
        variant="success"
        title="Workspace created"
        description="Invite your team to start working together."
        closable
      />
      <Callout
        {...args}
        fullWidth
        variant="warning"
        title="Your trial ends in 3 days"
        description="Add a payment method to keep your projects."
      />
      <Callout
        {...args}
        fullWidth
        variant="destructive"
        title="Your card was declined"
        description="Check the card number or try another card."
      />
      <Callout
        {...args}
        fullWidth
        variant="primary"
        title="Try the dashboard"
        description="See all your reports in one place."
      />
      <Callout
        {...args}
        fullWidth
        variant="light"
        title="This project is archived"
        description="Restore it to make changes again."
      />
    </div>
  ),
}

export const Outline: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'A border instead of a tint, for a page that already has a lot of color.',
      },
    },
  },
  render: args => (
    <div className="grid w-full max-w-[640px] grid-cols-1 gap-3 sm:grid-cols-2">
      {OUTLINE_SAMPLES.map(sample => (
        <Callout
          {...args}
          key={sample.variant}
          fullWidth
          variant={sample.variant}
          title={sample.title}
        />
      ))}
    </div>
  ),
}

export const Width: Story = {
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story:
          'A callout is as wide as its text, but never narrower than 256px. Set `fullWidth` to fill the container.',
      },
    },
  },
  render: args => (
    <div className="flex w-full max-w-[600px] flex-col gap-3">
      <Callout {...args} variant="success" title="Saved" />
      <Callout {...args} fullWidth variant="success" title="Saved" />
    </div>
  ),
}

export const WithAction: Story = {
  args: {
    title: 'Upload paused',
    description: 'The connection dropped before the file finished.',
    variant: 'warning',
    closable: true,
    action: (
      <Button variant="outlineSecondary" size="sm">
        Retry
      </Button>
    ),
  },
}

export const ActionBottom: Story = {
  args: {
    variant: 'info',
    title: 'A new version is available',
    description: 'Restart to get the latest fixes and features.',
    actionPlacement: 'bottom',
    closable: true,
    action: (
      <>
        <Button size="sm" variant="info">
          Restart now
        </Button>
        <Button size="sm" variant="outlineSecondary">
          Later
        </Button>
      </>
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          'Set `actionPlacement` to bottom to put actions under the description. This leaves more room for the text and fits several buttons.',
      },
    },
  },
  render: args => (
    <div className="w-full max-w-[480px]">
      <Callout {...args} />
    </div>
  ),
}

export const WithManyActions: Story = {
  args: {
    variant: 'outlineWarning',
    title: 'Storage almost full',
    description: 'You have used 95% of your plan.',
    closable: true,
    action: (
      <>
        <Button size="sm" variant="warning">
          Upgrade
        </Button>
        <Button size="sm" variant="outlineWarning">
          Manage files
        </Button>
        <Button size="sm" variant="outlineWarning">
          View usage
        </Button>
      </>
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          'When the text and the side `action` do not fit on one line, the action moves below the text and its buttons wrap. Keep it to one or two buttons when you can.',
      },
    },
  },
  render: args => (
    <div className="w-full max-w-[560px]">
      <Callout {...args} />
    </div>
  ),
}

export const ActionVertical: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Set `actionDirection` to vertical to stack actions in a column. It works on the side and with `actionPlacement` set to bottom.',
      },
    },
  },
  render: args => (
    <div className="flex w-full max-w-[480px] flex-col gap-3">
      <Callout
        {...args}
        fullWidth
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
      <Callout
        {...args}
        fullWidth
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

export const CustomIcon: Story = {
  args: {
    variant: 'outlineLight',
  },
  parameters: {
    docs: {
      description: {
        story:
          'The icon slot takes any element, like an avatar or an image. It keeps its own size.',
      },
    },
  },
  render: args => (
    <div className="flex w-full max-w-[480px] flex-col gap-3">
      <Callout
        {...args}
        fullWidth
        icon={<Avatar name="Maya Chen" size="sm" />}
        title="Maya Chen mentioned you"
        description="Can you review the pricing copy before Friday?"
        action={
          <Button size="sm" variant="secondary">
            Reply
          </Button>
        }
        closable
      />
      <Callout
        {...args}
        fullWidth
        icon={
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
          'Titles wrap by default. Set `truncate` to cut a short label to one line. The description always wraps.',
      },
    },
  },
  render: args => (
    <div className="flex w-full max-w-[360px] flex-col gap-3">
      <Callout
        {...args}
        title="Your subscription renews on 12 January with the annual plan"
        description="We will charge the card ending in 4242."
        closable
      />
      <Callout
        {...args}
        truncate
        title="Your subscription renews on 12 January with the annual plan"
        closable
      />
    </div>
  ),
}

export const CustomClose: Story = {
  args: {
    variant: 'warning',
    title: 'Storage almost full',
    description: 'You have used 95% of your space.',
    closable: {
      label: 'Dismiss storage warning',
      icon: <RiCloseCircleLine aria-hidden />,
      tooltip: 'Hide until tomorrow',
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          'Pass an object to `closable` to give the close button a label that says what it closes, a different icon or its own tooltip. The tooltip shows the label unless you set `tooltip`, and `tooltip: false` hides it.',
      },
    },
  },
}

export const Collapsible: Story = {
  args: {
    variant: 'destructive',
    title: '3 files failed to upload',
    description:
      'report-q3.pdf is larger than 25 MB. team-photo.heic is not a supported format. notes.txt was removed before the upload finished.',
    action: (
      <Button size="sm" variant="outlineSecondary">
        Try again
      </Button>
    ),
    actionPlacement: 'bottom',
    collapsible: true,
    defaultExpanded: false,
    closable: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Set `collapsible` to fold long details away. The title stays visible and the toggle folds the description and the bottom actions. Use `defaultExpanded` to start folded, or `expanded` and `onExpandedChange` to control it.',
      },
    },
  },
  render: args => (
    <div className="w-full max-w-[480px]">
      <Callout {...args} />
    </div>
  ),
}

export const CollapsibleDetails: Story = {
  args: {
    variant: 'warning',
    title: 'Configuration changes detected',
    description: 'Review the changes before they take effect.',
    details: (
      <ul className="list-disc ps-5">
        <li>Authentication method updated</li>
        <li>Rate limits modified</li>
      </ul>
    ),
    action: (
      <Button size="sm" variant="outlineSecondary">
        Review
      </Button>
    ),
    actionPlacement: 'bottom',
    collapsible: {
      expandLabel: 'Show changed settings',
      collapseLabel: 'Hide changed settings',
    },
    closable: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Pass `details` to keep the description on screen and fold only the extra content, like a list of what changed. The bottom actions stay visible too.',
      },
    },
  },
  render: args => (
    <div className="w-full max-w-[480px]">
      <Callout {...args} />
    </div>
  ),
}

const ControlledCallout = (args: CalloutProps) => {
  const [isOpen, setIsOpen] = useState(true)

  if (!isOpen)
    return (
      <Button
        size="sm"
        variant="outlineSecondary"
        onClick={() => setIsOpen(true)}
      >
        Show the callout
      </Button>
    )

  return (
    <Callout
      {...args}
      open={isOpen}
      onOpenChange={setIsOpen}
      action={
        <Button
          size="sm"
          variant="outlineInfo"
          onClick={() => setIsOpen(false)}
        >
          Got it
        </Button>
      }
    />
  )
}

export const Controlled: Story = {
  args: {
    variant: 'info',
    title: 'Shortcuts are here',
    description: 'Press ? to see every keyboard shortcut.',
    closable: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Control it with `open` and `onOpenChange` to close it from your own button, or to remember that someone dismissed it.',
      },
    },
  },
  render: args => <ControlledCallout {...args} />,
}

const SaveWithError = (args: CalloutProps) => {
  const [hasError, setHasError] = useState(false)
  return (
    <div className="flex w-full max-w-[480px] flex-col items-start gap-3">
      <Button size="sm" onClick={() => setHasError(true)}>
        Save changes
      </Button>
      {hasError && (
        <Callout
          {...args}
          fullWidth
          role="alert"
          variant="destructive"
          title="Changes not saved"
          description="The connection dropped. Check your network and save again."
          closable
          onOpenChange={setHasError}
        />
      )}
    </div>
  )
}

export const AnnouncedError: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Set `role="alert"` on an error that appears after someone does something, so screen readers read it out at once.',
      },
    },
  },
  render: args => <SaveWithError {...args} />,
}

export const CustomStyle: Story = {
  args: {
    variant: 'info',
    title: 'Two people are editing',
    description: 'Changes are saved every few seconds.',
    details: 'Maya Chen and Sam Ortiz joined in the last hour.',
    action: (
      <Button size="sm" variant="outlineInfo">
        See who
      </Button>
    ),
    collapsible: true,
    closable: true,
    className: 'rounded-xl border border-ds-info p-5',
    classNames: {
      icon: 'text-2xl',
      main: 'gap-x-6',
      title: 'text-ds-heading-sm',
      description: 'text-ds-subtle',
      details: 'pt-4 text-ds-subtle',
      close: 'rounded-md hover:bg-ds-info-hovered',
      toggle: 'rounded-md hover:bg-ds-info-hovered',
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          'A callout with its own border, radius, spacing and hover color, set through `className` and `classNames`.',
      },
    },
  },
  render: args => (
    <div className="w-full max-w-[600px]">
      <Callout {...args} fullWidth />
    </div>
  ),
}
