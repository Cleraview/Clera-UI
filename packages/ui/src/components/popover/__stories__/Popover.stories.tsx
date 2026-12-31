import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useRef, useState } from 'react'
import { action } from 'storybook/actions'
import { FiFilter, FiInfo, FiShare2 } from 'react-icons/fi'
import Sarah from '@clera/assets/photos/people/sarah-corneli.jpg'
import { Avatar } from '@/components/avatar'
import { Button } from '@/components/button'
import { Input } from '@/components/form'
import { Popover, POPOVER_SIDES } from '..'
import { anchorBox, popoverArgTypes } from './popoverArgTypes'

const triggers = {
  button: <Button variant="outlinePrimary">Open popover</Button>,
  'icon button': (
    <Button variant="ghost" icon={<FiInfo />} aria-label="More info" />
  ),
  text: (
    <button
      type="button"
      className="cursor-pointer text-ds-label-md text-ds-link underline underline-offset-2"
    >
      What is this?
    </button>
  ),
}

const contents = {
  text: (
    <p className="max-w-60 text-ds-body-sm text-ds-subtle">
      Popovers hold short, related content next to the element that opened it.
      Click outside or press Escape to close.
    </p>
  ),
  form: (
    <form
      className="flex w-64 flex-col gap-space-sm"
      onSubmit={event => {
        event.preventDefault()
        action('share')()
      }}
    >
      <Input label="Email" type="email" fullWidth inputSize="sm" />
      <Button size="sm" type="submit">
        Send invite
      </Button>
    </form>
  ),
  list: (
    <ul className="flex w-48 flex-col text-ds-body-sm">
      {['Newest first', 'Oldest first', 'Most liked'].map(item => (
        <li key={item}>
          <button
            type="button"
            className="w-full cursor-pointer rounded-md px-space-xs py-1 text-start hover:bg-ds-neutral-subtle-hovered"
            onClick={action(item)}
          >
            {item}
          </button>
        </li>
      ))}
    </ul>
  ),
}

const meta: Meta<typeof Popover> = {
  title: 'Components/Popover',
  component: Popover,
  tags: ['dev', 'category:overlays'],
  parameters: {
    related: [
      {
        title: 'Components/Tooltip',
        text: 'For a short text hint with nothing to click, use a {tooltip}.',
      },
      {
        title: 'Components/Dialog',
        text: "When the content needs the user's full focus, use a {dialog}.",
      },
      {
        title: 'Components/Dropdown Menu',
        text: 'To show a list of actions from a button, use a {dropdown menu}.',
      },
    ],
    layout: 'centered',
    playground: {
      code: {
        skip: ['anchor'],
        props: {
          trigger: {
            button: {
              jsx: '<Button variant="outlinePrimary">Open popover</Button>',
              imports: ["import { Button } from '@clera/ui'"],
            },
            'icon button': {
              jsx: '<Button variant="ghost" icon={<FiInfo />} aria-label="More info" />',
              imports: [
                "import { Button } from '@clera/ui'",
                "import { FiInfo } from 'react-icons/fi'",
              ],
            },
            text: { jsx: '<button type="button">What is this?</button>' },
          },
          children: {
            text: {
              jsx: '<p>Popovers hold short, related content next to the element that opened it.</p>',
            },
            form: {
              jsx: '<form>\n  <Input label="Email" type="email" fullWidth inputSize="sm" />\n  <Button size="sm" type="submit">\n    Send invite\n  </Button>\n</form>',
              imports: ["import { Button, Input } from '@clera/ui'"],
            },
            list: {
              jsx: '<ul>\n  <li>Newest first</li>\n  <li>Oldest first</li>\n  <li>Most liked</li>\n</ul>',
            },
          },
          onOpenChange: {
            off: null,
            on: { jsx: "open => console.log('Open', open)" },
          },
          onOpenAutoFocus: {
            off: null,
            log: { jsx: 'event => console.log(event.type)' },
            prevent: { jsx: 'event => event.preventDefault()' },
          },
          onCloseAutoFocus: {
            off: null,
            log: { jsx: 'event => console.log(event.type)' },
            prevent: { jsx: 'event => event.preventDefault()' },
          },
          onEscapeKeyDown: {
            off: null,
            log: { jsx: 'event => console.log(event.type)' },
            prevent: { jsx: 'event => event.preventDefault()' },
          },
          onInteractOutside: {
            off: null,
            log: { jsx: 'event => console.log(event.type)' },
            prevent: { jsx: 'event => event.preventDefault()' },
          },
        },
      },
    },
  },
  argTypes: {
    ...popoverArgTypes,
    trigger: { ...popoverArgTypes.trigger, mapping: triggers },
    children: { ...popoverArgTypes.children, mapping: contents },
  },
  args: {
    trigger: 'button' as never,
    children: 'text' as never,
    title: 'About popovers',
    side: 'bottom',
    align: 'center',
    sideOffset: 6,
    alignOffset: 0,
    avoidCollisions: true,
    collisionPadding: 8,
    hideWhenDetached: false,
    arrow: false,
    padding: 'md',
    radius: 'lg',
    modal: false,
    portal: true,
    openOn: 'click',
    openDelay: 200,
    closeDelay: 300,
    anchor: 'trigger' as never,
    defaultOpen: false,
    onOpenChange: 'on' as never,
    onOpenAutoFocus: 'off' as never,
    onCloseAutoFocus: 'off' as never,
    onEscapeKeyDown: 'off' as never,
    onInteractOutside: 'off' as never,
  },
}

export default meta
type Story = StoryObj<typeof Popover>

export const Default: Story = {
  render: args => (
    <div className="flex min-h-64 items-center gap-space-2xl">
      <Popover {...args} />
      <div
        ref={element => {
          anchorBox.current = element
        }}
        className="flex h-16 w-32 items-center justify-center rounded-md border border-dashed border-ds-default text-ds-label-sm text-ds-subtle"
      >
        Anchor box
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Click the trigger to open. Pick `box` in `anchor` to place the popover against the dashed box while the trigger still opens it.',
      },
    },
  },
}

export const Sides: Story = {
  render: args => (
    <div className="grid grid-cols-2 gap-space-md p-space-3xl">
      {POPOVER_SIDES.map(side => (
        <Popover
          key={side}
          {...args}
          side={side}
          trigger={<Button variant="outlinePrimary">{side}</Button>}
        >
          {`Opens on the ${side}`}
        </Popover>
      ))}
    </div>
  ),
  args: { title: undefined, arrow: true, anchor: undefined },
  parameters: {
    controls: { exclude: ['side', 'trigger', 'children', 'title', 'anchor'] },
    docs: {
      description: {
        story:
          'Each button opens on its own side with an arrow. Near the edge of the screen the popover flips to stay visible.',
      },
    },
  },
}

export const WithForm: Story = {
  args: {
    trigger: (
      <Button variant="outlinePrimary" icon={<FiShare2 />}>
        Share
      </Button>
    ) as never,
    children: 'form' as never,
    title: 'Invite people',
    align: 'start',
  },
  parameters: {
    controls: { exclude: ['trigger'] },
    docs: {
      description: {
        story:
          'Focus moves to the first field when it opens and returns to the trigger when it closes, so a quick form works with the keyboard alone.',
      },
    },
  },
}

export const Menu: Story = {
  args: {
    trigger: (
      <Button variant="ghost" icon={<FiFilter />}>
        Sort
      </Button>
    ) as never,
    children: 'list' as never,
    title: undefined,
    'aria-label': 'Sort messages',
    padding: 'sm',
    align: 'end',
  },
  parameters: {
    controls: { exclude: ['trigger'] },
    docs: {
      description: {
        story:
          'Without a `title`, name the popover with `aria-label`. Use `padding="sm"` for lists that bring their own spacing.',
      },
    },
  },
}

const people = ['Daniela Moore', 'James Carter', 'Sarah Corneli']

const AnchoredList = (args: React.ComponentProps<typeof Popover>) => {
  const anchor = useRef<HTMLElement | null>(null)
  const [person, setPerson] = useState<string | null>(null)
  return (
    <ul className="flex w-56 flex-col gap-1">
      {people.map(name => (
        <li key={name}>
          <button
            type="button"
            className="w-full cursor-pointer rounded-md px-space-sm py-space-xs text-start text-ds-label-md text-ds-default hover:bg-ds-neutral-subtle-hovered"
            onClick={event => {
              anchor.current = event.currentTarget
              setPerson(current => (current === name ? null : name))
            }}
          >
            {name}
          </button>
        </li>
      ))}
      <Popover
        {...args}
        anchor={anchor}
        open={person !== null}
        onOpenChange={open => {
          args.onOpenChange?.(open)
          if (!open) setPerson(null)
        }}
        onInteractOutside={event => {
          if (
            event.target instanceof Node &&
            anchor.current?.contains(event.target)
          )
            event.preventDefault()
        }}
        title={person}
      >
        <p className="text-ds-body-sm text-ds-subtle">Product designer</p>
      </Popover>
    </ul>
  )
}

export const Anchored: Story = {
  render: args => <AnchoredList {...args} />,
  args: { side: 'right', align: 'start', arrow: true },
  parameters: {
    controls: {
      exclude: [
        'trigger',
        'anchor',
        'children',
        'title',
        'open',
        'defaultOpen',
        'onInteractOutside',
      ],
    },
    docs: {
      description: {
        story:
          'One controlled popover moves between rows by pointing `anchor` at the clicked row, so there is no trigger per row.',
      },
    },
  },
}

const sarahSrc =
  typeof Sarah === 'string' ? Sarah : (Sarah as { src: string }).src

export const Hover: Story = {
  args: {
    openOn: 'hover',
    trigger: (
      <button
        type="button"
        className="cursor-pointer text-ds-label-md font-semibold text-ds-link hover:underline"
      >
        @sarah
      </button>
    ) as never,
    children: (
      <div className="flex w-56 items-center gap-space-sm">
        <Avatar size="md" src={sarahSrc} name="Sarah Corneli" />
        <div className="flex min-w-0 flex-col">
          <span className="text-ds-label-md font-semibold text-ds-default">
            Sarah Corneli
          </span>
          <span className="text-ds-body-sm text-ds-subtle">Design lead</span>
        </div>
      </div>
    ) as never,
    title: undefined,
    'aria-label': 'Sarah Corneli',
    align: 'start',
  },
  parameters: {
    controls: { exclude: ['trigger', 'children'] },
    docs: {
      description: {
        story:
          'Rest the mouse on the name to open a profile card. It stays open while you move into it and closes shortly after you leave. Keyboard and touch users open it with a click.',
      },
    },
  },
}

export const Toolbar: Story = {
  args: {
    trigger: 'icon button' as never,
    children: (
      <div className="flex gap-0.5 p-1">
        {['👍', '❤️', '😂', '😮'].map(emoji => (
          <button
            key={emoji}
            type="button"
            aria-label={emoji}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-ds-heading-lg hover:bg-ds-neutral-subtle-hovered"
            onClick={action(emoji)}
          >
            {emoji}
          </button>
        ))}
      </div>
    ) as never,
    title: undefined,
    'aria-label': 'Reactions',
    padding: 'none',
    radius: 'full',
    side: 'top',
  },
  parameters: {
    controls: { exclude: ['children'] },
    docs: {
      description: {
        story:
          '`padding="none"` and `radius="full"` make a pill for a single row of buttons, like the reaction picker of Bubble.',
      },
    },
  },
}
