import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs'
import { AiOutlineInfoCircle, AiFillAccountBook } from 'react-icons/ai'
import { MdDisabledByDefault } from 'react-icons/md'
import { RiCloseCircleLine, RiFlaskLine } from 'react-icons/ri'
import { Banner } from '@/components/banner'
import type {
  BannerProps,
  BannerSlot,
  BannerVariant,
} from '@/components/banner'
import { Button } from '@/components/button'

const LONG_DESCRIPTION =
  'Your workspace will move to the new billing system on 1 March. Invoices, receipts and payment methods carry over, and nothing changes for your team until then.'

const VARIANT_SAMPLES: { variant: BannerVariant; title: string }[] = [
  { variant: 'primary', title: 'Clera 2 is here' },
  { variant: 'secondary', title: 'You are viewing a demo workspace' },
  { variant: 'info', title: 'Scheduled maintenance on Sunday' },
  { variant: 'success', title: 'All systems are back to normal' },
  { variant: 'warning', title: 'Your trial ends in 3 days' },
  { variant: 'destructive', title: 'We cannot reach the server' },
  { variant: 'light', title: 'You are working offline' },
]

const BANNER_VARIANTS = VARIANT_SAMPLES.map(sample => sample.variant)

const BANNER_SLOTS: BannerSlot[] = [
  'icon',
  'main',
  'content',
  'title',
  'description',
  'action',
  'close',
]

const meta: Meta<typeof Banner> = {
  title: 'Components/Message/Banner',
  component: Banner,
  parameters: {
    related: [
      {
        title: 'Components/Message/Callout',
        text: 'For a message about one section, form or card, use a {callout}.',
      },
      {
        title: 'Components/Message/Toast',
        text: 'For a brief message that disappears on its own, use a {toast}.',
      },
      {
        title: 'Components/Dialog/Alert Dialog',
        text: 'When people must make a decision before going on, use an {alert dialog}.',
      },
    ],
    layout: 'padded',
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
      description:
        'Buttons or links that act on the message, on the right of the text.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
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
      description:
        'Corner radius of the banner. Set it when the banner does not touch the edges of the page.',
      table: {
        type: { summary: "'none' | 'sm' | 'md' | 'full'" },
        defaultValue: { summary: 'none' },
      },
    },
    align: {
      control: { type: 'inline-radio' },
      options: ['start', 'center'],
      description:
        'Horizontal position of the icon, text and action as a group. `center` suits a site wide announcement.',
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
    classNames: {
      control: 'object',
      description:
        'Extra classes for each part: `icon`, `main`, `content`, `title`, `description`, `action` and `close`. Use `ds-*` token classes so light and dark keep working.',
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
    variant: 'info',
    title: 'Scheduled maintenance on Sunday',
    description: 'Clera is read only from 02:00 to 03:00 UTC.',
    closable: true,
  },
}

export const Variants: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Each variant brings its own icon. Pass `icon` to replace it or `false` to hide it.',
      },
    },
  },
  render: args => (
    <div className="flex w-full flex-col gap-3">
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

export const Announcement: Story = {
  args: {
    variant: 'secondary',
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
    docs: {
      description: {
        story:
          'A site wide notice. `align="center"` and `layout="inline"` keep it to one centered row, and `role="region"` with `aria-label` stops screen readers from reading it out on every page.',
      },
    },
  },
}

export const WithAction: Story = {
  args: {
    variant: 'warning',
    title: 'Your trial ends in 3 days',
    description: 'Add a payment method to keep your projects.',
    action: (
      <Button size="sm" variant="light">
        Choose a plan
      </Button>
    ),
    closable: true,
  },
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
        <Button size="sm" variant="light" onClick={() => setIsOpen(false)}>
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
  render: args => <ControlledBanner {...args} />,
}

export const CustomStyle: Story = {
  args: {
    variant: 'secondary',
    title: 'Clera Conf tickets are on sale',
    description: 'Two days of talks and workshops in Jakarta.',
    action: (
      <Button size="sm" variant="light" rounded="full">
        Get a ticket
      </Button>
    ),
    closable: true,
    className: 'rounded-xl bg-ds-discovery-bold px-6 py-4 text-ds-inverse',
    classNames: {
      icon: 'text-2xl',
      title: 'text-ds-heading-sm',
      close: 'rounded-md hover:bg-ds-discovery-bold-hovered',
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          'A banner with its own color, radius and spacing, set through `className` and `classNames`.',
      },
    },
  },
}
