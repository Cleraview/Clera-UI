import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs'
import { AiOutlineInfoCircle, AiFillAccountBook } from 'react-icons/ai'
import { MdDisabledByDefault } from 'react-icons/md'
import { RiCloseCircleLine, RiFlaskLine } from 'react-icons/ri'
import { Banner } from '@/components/banner'
import type {
  BannerProps,
  BannerSlot,
  BannerSubtleVariant,
  BannerVariant,
} from '@/components/banner'
import { Avatar } from '@/components/avatar'
import { Button } from '@/components/button'
import { elementVariantKeys } from '@/components/_core/element-config'

const LONG_DESCRIPTION =
  'Your workspace will move to the new billing system on 1 March. Invoices, receipts and payment methods carry over, and nothing changes for your team until then.'

const VARIANT_SAMPLES: { variant: BannerVariant; title: string }[] = [
  { variant: 'primary', title: 'New workspace ready' },
  { variant: 'success', title: 'Payment received' },
  { variant: 'warning', title: 'Card expires soon' },
  { variant: 'destructive', title: 'Sync failed' },
  { variant: 'outlineInfo', title: 'Export started' },
  { variant: 'outlineSuccess', title: 'Invite accepted' },
  { variant: 'outlineWarning', title: 'Storage almost full' },
  { variant: 'outlineDestructive', title: 'Upload rejected' },
]

const SUBTLE_VARIANTS: BannerSubtleVariant[] = [
  'subtlePrimary',
  'subtleSuccess',
  'subtleInfo',
  'subtleWarning',
  'subtleDestructive',
]

const BANNER_VARIANTS = [...elementVariantKeys, ...SUBTLE_VARIANTS]

const BANNER_SLOTS: BannerSlot[] = [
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

const meta: Meta<typeof Banner> = {
  title: 'Components/Banner',
  component: Banner,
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
        classNames: { $keys: { options: BANNER_SLOTS, strict: true } },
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
            restore('Show banner again'),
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
    variant: 'primary',
    icon: 'default' as never,
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'The main text of the banner.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    description: {
      control: 'text',
      description:
        'Extra detail shown under the title, or next to it with `layout="inline"`.',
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
      options: BANNER_VARIANTS,
      description:
        'Color and meaning of the banner. It also picks the default icon and the default `role`.',
      table: {
        type: { summary: BANNER_VARIANTS.join(' | ') },
        defaultValue: { summary: 'primary' },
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
      description: 'Corner radius of the banner.',
      table: {
        type: { summary: "'none' | 'sm' | 'md' | 'full'" },
        defaultValue: { summary: 'md' },
      },
    },
    fullWidth: {
      control: 'boolean',
      description:
        'Fills the width of its container instead of keeping a minimum width of 256px.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    align: {
      control: { type: 'inline-radio' },
      options: ['start', 'center'],
      description:
        'Horizontal position of the icon, text and action as a group. `center` suits a full width announcement.',
      table: {
        type: { summary: "'start' | 'center'" },
        defaultValue: { summary: 'start' },
      },
    },
    layout: {
      control: { type: 'inline-radio' },
      options: ['stacked', 'inline'],
      description:
        'How the title and description sit. `inline` puts them on one row and wraps on narrow screens.',
      table: {
        type: { summary: "'stacked' | 'inline'" },
        defaultValue: { summary: 'stacked' },
      },
    },
    role: {
      control: { type: 'select' },
      options: ['alert', 'status', 'region', 'note'],
      description:
        'How screen readers treat the banner. By default `warning` and `destructive` banners use `alert`, which is read out at once, and every other variant uses `status`. Use `region` with `aria-label` for a notice that is always on the page.',
      table: {
        type: { summary: "'alert' | 'status' | 'region' | 'note'" },
        defaultValue: { summary: 'alert or status, by variant' },
      },
    },
    'aria-label': {
      control: 'text',
      description:
        'Names the banner. Required with `role="region"`, for example `Announcement`.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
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
        'Whether the banner is shown, when you control it yourself. Pair it with `onOpenChange`.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'undefined' },
      },
    },
    defaultOpen: {
      control: false,
      description: 'Whether the banner starts shown, when it controls itself.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    onOpenChange: {
      action: 'open changed',
      description:
        'Runs with `false` when someone closes the banner. Focus then moves to the next focusable element on the page.',
      table: {
        type: { summary: '(open: boolean) => void' },
        defaultValue: { summary: 'undefined' },
      },
    },
    collapsible: {
      control: 'boolean',
      description:
        'Shows a toggle that folds content away. With `details`, only the details fold. Without it, the description and the bottom actions fold and the title stays visible. Needs `layout="stacked"`. Pass an object to change `expandLabel`, `collapseLabel`, the `icon`, or set `tooltip` to `false`.',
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
        type: { summary: 'Partial<Record<BannerSlot, string>>' },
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

type Story = StoryObj<typeof Banner>

export const Solid: Story = {
  args: {
    title: 'This is a banner',
    description: 'Here is the description text for the banner.',
    closable: true,
  },
}

export const Success: Story = {
  args: {
    title: 'Your data has been saved.',
    variant: 'success',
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
    <Banner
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
    <Banner
      description={
        <p>
          We just updated our terms and conditions.{' '}
          <a href="#terms" className="font-semibold underline">
            Learn more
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
  },
}

export const Subtle: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'A soft tint with a colored icon, for a message inside a page, form or card.',
      },
    },
  },
  render: args => (
    <div className="flex w-full max-w-[600px] flex-col gap-space-sm">
      <Banner
        {...args}
        fullWidth
        variant="subtleInfo"
        title="Editing is restricted"
        description="You can view this page, but only owners can change it."
        actionPlacement="bottom"
        action={
          <a href="#access" className="font-semibold underline">
            Request access
          </a>
        }
      />
      <Banner
        {...args}
        fullWidth
        variant="subtleSuccess"
        title="Workspace created"
        description="Invite your team to start working together."
        closable
      />
      <Banner
        {...args}
        fullWidth
        variant="subtleWarning"
        title="Your trial ends in 3 days"
        description="Add a payment method to keep your projects."
      />
      <Banner
        {...args}
        fullWidth
        variant="subtleDestructive"
        title="Your card was declined"
        description="Check the card number or try another card."
      />
      <Banner
        {...args}
        fullWidth
        variant="subtlePrimary"
        title="Try the dashboard"
        description="See all your reports in one place."
      />
    </div>
  ),
}

export const CustomSubtle: Story = {
  args: {
    variant: 'subtleInfo',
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
          'A subtle banner with its own border, radius, spacing and hover color, set through `className` and `classNames`.',
      },
    },
  },
  render: args => (
    <div className="w-full max-w-[600px]">
      <Banner {...args} fullWidth />
    </div>
  ),
}

export const WithAction: Story = {
  args: {
    title: 'Upload paused',
    description: 'The connection dropped before the file finished.',
    variant: 'outlinePrimary',
    closable: true,
    action: (
      <Button variant="primary" size="sm">
        Retry
      </Button>
    ),
  },
}

export const DefaultIcons: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Each variant brings its own icon. Pass `icon` to replace it or `false` to hide it.',
      },
    },
  },
  render: args => (
    <div className="grid w-full max-w-[640px] grid-cols-1 gap-3 sm:grid-cols-2">
      {VARIANT_SAMPLES.map(sample => (
        <Banner
          {...args}
          key={sample.variant}
          variant={sample.variant}
          title={sample.title}
        />
      ))}
    </div>
  ),
}

export const CustomIcon: Story = {
  args: {
    variant: 'outlineSecondary',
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
      <Banner
        {...args}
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
      <Banner
        {...args}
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
      <Banner
        {...args}
        title="Your subscription renews on 12 January with the annual plan"
        description="We will charge the card ending in 4242."
        closable
      />
      <Banner
        {...args}
        truncate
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
          'Set `actionPlacement` to bottom to put actions under the description. This leaves more room for the text and fits several buttons.',
      },
    },
  },
  render: args => (
    <div className="w-full max-w-[480px]">
      <Banner {...args} />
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
      <Banner {...args} />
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
      <Banner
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
      <Banner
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
          'A short banner keeps a minimum width of 256px so it does not shrink into a pill. Set `fullWidth` to fill the container instead.',
      },
    },
  },
}

export const FullWidth: Story = {
  args: {
    title: 'Scheduled maintenance on Sunday from 02:00 to 03:00 UTC',
    fullWidth: true,
    closable: true,
    variant: 'outlinePrimary',
  },
  parameters: { layout: 'padded' },
}

export const Announcement: Story = {
  args: {
    fullWidth: true,
    variant: 'secondary',
    rounded: 'none',
    align: 'center',
    layout: 'inline',
    role: 'region',
    'aria-label': 'Announcement',
    icon: (<RiFlaskLine />) as never,
    title: 'Under development',
    description:
      'Clera is still being built. Components and APIs may change before the first stable release.',
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story:
          'A site wide notice. `align="center"` and `layout="inline"` keep it to one centered row, and `role="region"` with `aria-label` stops screen readers from reading it out on every page.',
      },
    },
  },
}

export const CustomClose: Story = {
  args: {
    variant: 'outlineWarning',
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
      <Button size="sm" variant="light">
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
      <Banner {...args} />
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
      <Button size="sm" variant="light">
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
      <Banner {...args} />
    </div>
  ),
}

const ControlledBanner = (args: BannerProps) => {
  const [isOpen, setIsOpen] = useState(true)

  if (!isOpen)
    return (
      <Button
        size="sm"
        variant="outlineSecondary"
        onClick={() => setIsOpen(true)}
      >
        Show the banner
      </Button>
    )

  return (
    <Banner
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
    variant: 'outlineInfo',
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
  render: args => <ControlledBanner {...args} />,
}

export const CustomSections: Story = {
  args: {
    variant: 'outlineSuccess',
    title: 'Backup complete',
    description:
      'All 1,204 files were copied to the archive. The next backup runs tonight at 23:00 and keeps the last 30 days.',
    closable: true,
    classNames: {
      icon: 'text-2xl',
      title: 'text-ds-heading-sm',
      description: 'text-ds-body-sm text-ds-default',
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          'Use `classNames` to style one part without touching the rest. Here the icon is larger, the title uses a heading size and the description is smaller and darker.',
      },
    },
  },
  render: args => (
    <div className="w-full max-w-[480px]">
      <Banner {...args} />
    </div>
  ),
}
