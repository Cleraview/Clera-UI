import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Button } from '@/components/button'
import {
  NavigationProgress,
  navigationProgress,
  type NavigationProgressProps,
} from '..'

const VARIANTS = [
  'primary',
  'success',
  'info',
  'warning',
  'destructive',
  'neutral',
] as const

const PAGES = ['Overview', 'Pricing', 'Customers', 'Changelog']

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

const BrowserFrame = ({
  address,
  children,
}: {
  address: string
  children: React.ReactNode
}) => (
  <div className="w-[min(36rem,90vw)] overflow-hidden rounded-md border border-ds-default bg-ds-surface">
    <div className="flex items-center gap-2 border-b border-ds-default px-3 py-2">
      <span className="size-2.5 rounded-full bg-ds-neutral" />
      <span className="size-2.5 rounded-full bg-ds-neutral" />
      <span className="size-2.5 rounded-full bg-ds-neutral" />
      <span className="ml-2 truncate text-ds-label-sm text-ds-subtle">
        {address}
      </span>
    </div>
    <div className="relative flex min-h-40 flex-col gap-4 p-4">{children}</div>
  </div>
)

const meta: Meta<typeof NavigationProgress> = {
  title: 'Components/Navigation/Progress',
  component: NavigationProgress,
  parameters: {
    related: [
      {
        title: 'Components/Progress/Progress Bar',
        text: 'For a task with measurable progress, use a {progress bar}.',
      },
      {
        title: 'Components/Skeleton',
        text: 'To hold the space for content that is still loading, use a {skeleton}.',
      },
    ],
    layout: 'centered',
    chromatic: { disableSnapshot: true },
    playground: {
      code: {
        props: {
          active: {
            automatic: null,
            active: { jsx: 'true' },
            inactive: { jsx: 'false' },
          },
        },
      },
    },
  },
  tags: ['dev', 'category:navigation'],
  argTypes: {
    active: {
      control: { type: 'inline-radio' },
      options: ['automatic', 'active', 'inactive'],
      mapping: {
        automatic: undefined,
        active: true,
        inactive: false,
      },
      description:
        'Controls the bar from your own state, like a router pending flag. Leave it out to follow link clicks, url changes and the `navigationProgress` API.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'undefined' },
      },
    },
    auto: {
      control: 'boolean',
      description:
        'Start on clicks on internal links and finish when the url changes. Turn it off to only respond to the `navigationProgress` API. Ignored when `active` is set.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    variant: {
      control: { type: 'select' },
      options: VARIANTS,
      description: 'Color of the bar.',
      table: {
        type: {
          summary:
            "'primary' | 'success' | 'info' | 'warning' | 'destructive' | 'neutral'",
        },
        defaultValue: { summary: 'primary' },
      },
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Height of the bar, 2px, 3px or 4px.',
      table: {
        type: { summary: "'sm' | 'md' | 'lg'" },
        defaultValue: { summary: 'md' },
      },
    },
    strategy: {
      control: { type: 'inline-radio' },
      options: ['fixed', 'absolute'],
      description:
        '`fixed` pins the bar to the top of the window through a portal. `absolute` places it at the top of the nearest positioned parent, which is what these examples use.',
      table: {
        type: { summary: "'fixed' | 'absolute'" },
        defaultValue: { summary: 'fixed' },
      },
    },
    placement: {
      control: { type: 'inline-radio' },
      options: ['top', 'bottom'],
      description: 'Edge the bar sits on.',
      table: {
        type: { summary: "'top' | 'bottom'" },
        defaultValue: { summary: 'top' },
      },
    },
    glow: {
      control: 'boolean',
      description:
        'Soft glow at the leading edge of the bar, in the color of `variant`.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    spinner: {
      control: 'boolean',
      description:
        'Small spinning ring in the corner while the bar runs. It is hidden from screen readers because the bar already announces loading.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    delay: {
      control: { type: 'range', min: 0, max: 1000, step: 50 },
      description:
        'Milliseconds to wait before showing the bar, so fast navigations never flash it.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '150' },
      },
    },
    minDuration: {
      control: { type: 'range', min: 0, max: 2000, step: 50 },
      description:
        'Minimum time in milliseconds the bar stays on screen once it shows.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '300' },
      },
    },
    timeout: {
      control: { type: 'range', min: 1000, max: 30000, step: 1000 },
      description:
        'Milliseconds after a link click before the bar gives up if the url never changes, like when the navigation is cancelled.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '10000' },
      },
    },
    label: {
      control: 'text',
      description: 'Accessible name of the progress bar.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Loading page' },
      },
    },
    className: {
      control: 'text',
      description: 'Additional classes for the bar.',
      table: {
        type: { summary: 'string' },
      },
    },
  },
  args: {
    active: 'automatic' as never,
    auto: true,
    variant: 'primary',
    size: 'md',
    strategy: 'absolute',
    placement: 'top',
    glow: true,
    spinner: false,
    delay: 150,
    minDuration: 300,
    timeout: 10000,
    label: 'Loading page',
  },
}

export default meta
type Story = StoryObj<typeof NavigationProgress>

const ApiDemo = (args: NavigationProgressProps) => {
  const [page, setPage] = useState(0)
  const navigate = async (ms: number) => {
    await navigationProgress.track(wait(ms))
    setPage(p => (p + 1) % PAGES.length)
  }
  return (
    <BrowserFrame address={`example.com/${PAGES[page].toLowerCase()}`}>
      <NavigationProgress {...args} />
      <p className="text-ds-body-lg font-medium text-ds-default">
        {PAGES[page]}
      </p>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => navigate(1500)}>
          Slow navigation
        </Button>
        <Button size="sm" variant="secondary" onClick={() => navigate(80)}>
          Fast navigation
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => navigationProgress.start()}
        >
          Start
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => navigationProgress.done()}
        >
          Done
        </Button>
      </div>
    </BrowserFrame>
  )
}

export const Default: Story = {
  render: args => <ApiDemo {...args} />,
  parameters: {
    docs: {
      description: {
        story:
          'A slow navigation shows the bar and a fast one finishes before the delay, so nothing flashes. Start and Done call the shared `navigationProgress` API directly.',
      },
    },
  },
}

const searchWith = (page: string, location?: Location) => {
  const params = new URLSearchParams(location?.search)
  params.set('demo-page', page)
  return `${location?.pathname ?? ''}?${params.toString()}`
}

const AutoDemo = (args: NavigationProgressProps) => {
  const [page, setPage] = useState(PAGES[0])
  const [location, setLocation] = useState<Location>()
  useEffect(() => setLocation(window.location), [])
  const follow = (event: React.MouseEvent<HTMLAnchorElement>, next: string) => {
    event.preventDefault()
    setTimeout(() => {
      window.history.pushState(
        null,
        '',
        searchWith(next.toLowerCase(), window.location)
      )
      setPage(next)
    }, 1200)
  }
  return (
    <BrowserFrame address={`example.com/${page.toLowerCase()}`}>
      <NavigationProgress {...args} />
      <p className="text-ds-body-lg font-medium text-ds-default">{page}</p>
      <nav className="flex flex-wrap gap-4 text-ds-body-md">
        {PAGES.map(name => (
          <a
            key={name}
            href={searchWith(name.toLowerCase(), location)}
            onClick={event => follow(event, name)}
            className="text-ds-primary underline-offset-4 hover:underline"
          >
            {name}
          </a>
        ))}
      </nav>
    </BrowserFrame>
  )
}

export const AutoDetect: Story = {
  render: args => <AutoDemo {...args} />,
  parameters: {
    docs: {
      description: {
        story:
          'These links act like a router that takes 1.2 seconds to load the next page. The bar starts on the click and finishes when the url changes, with no code in the links.',
      },
    },
  },
}

export const Controlled: Story = {
  args: {
    active: 'active' as never,
  },
  render: args => (
    <BrowserFrame address="example.com/reports">
      <NavigationProgress {...args} />
      <p className="text-ds-body-md text-ds-subtle">
        Switch active in the controls to start and finish the bar.
      </p>
    </BrowserFrame>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Pass `active` when your router already knows when it is loading. Automatic detection turns off and the bar follows the prop.',
      },
    },
  },
}

export const Variants: Story = {
  args: {
    active: 'active' as never,
  },
  render: args => (
    <div className="flex w-[min(36rem,90vw)] flex-col gap-3">
      {VARIANTS.map(variant => (
        <div
          key={variant}
          className="relative h-10 overflow-hidden rounded-md border border-ds-default px-3 pt-3 text-ds-label-sm text-ds-subtle"
        >
          <NavigationProgress {...args} variant={variant} />
          {variant}
        </div>
      ))}
    </div>
  ),
  argTypes: {
    variant: { control: false },
  },
}

export const Sizes: Story = {
  args: {
    active: 'active' as never,
  },
  render: args => (
    <div className="flex w-[min(36rem,90vw)] flex-col gap-3">
      {(['sm', 'md', 'lg'] as const).map(size => (
        <div
          key={size}
          className="relative h-10 overflow-hidden rounded-md border border-ds-default px-3 pt-3 text-ds-label-sm text-ds-subtle"
        >
          <NavigationProgress {...args} size={size} />
          {size}
        </div>
      ))}
    </div>
  ),
  argTypes: {
    size: { control: false },
  },
}

export const PlacementAndSpinner: Story = {
  args: {
    active: 'active' as never,
    placement: 'bottom',
    spinner: true,
  },
  render: args => (
    <BrowserFrame address="example.com/settings">
      <NavigationProgress {...args} />
      <p className="text-ds-body-md text-ds-subtle">
        Change placement, glow and spinner in the controls.
      </p>
    </BrowserFrame>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'The bar can sit on the bottom edge and show a small spinner in the corner. Both follow the placement.',
      },
    },
  },
}
