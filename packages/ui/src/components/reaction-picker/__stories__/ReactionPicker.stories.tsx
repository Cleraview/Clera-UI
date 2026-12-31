import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useRef, useState } from 'react'
import { FiThumbsUp } from 'react-icons/fi'
import TeamImage from '@clera/assets/photos/team/team-sharing.jpg'
import { Button } from '@/components/button'
import { Card } from '@/components/card'
import {
  DEFAULT_REACTIONS,
  ReactionPicker,
  type ReactionPickerOption,
  type ReactionPickerProps,
} from '..'
import { reactionPickerArgTypes } from './reactionPickerArgTypes'
import { anchorBox, postActions } from './reactionPickerSamples'

const meta: Meta<typeof ReactionPicker> = {
  title: 'Components/Reaction Picker',
  component: ReactionPicker,
  tags: ['dev', 'category:chat-and-messaging'],
  parameters: {
    related: [
      {
        title: 'Components/Bubble',
        text: 'To show the message a reaction belongs to, use a {bubble}.',
      },
      {
        title: 'Components/Popover',
        text: 'For other small panels near a trigger, use a {popover}.',
      },
      {
        title: 'Hooks/Motion/useBurst',
        text: 'To add a celebration burst of your own, use {useBurst}.',
      },
    ],
    layout: 'centered',
    playground: {
      code: {
        skip: ['anchor'],
        props: {
          trigger: {
            'like button': {
              jsx: '<Button variant="ghost" size="sm" icon={<FiThumbsUp />}>\n  Like\n</Button>',
              imports: [
                "import { Button } from '@clera/ui'",
                "import { FiThumbsUp } from 'react-icons/fi'",
              ],
            },
            'icon button': {
              jsx: '<Button variant="ghost" size="sm" aria-label="Add reaction" icon={<FiSmile />} />',
              imports: [
                "import { Button } from '@clera/ui'",
                "import { FiSmile } from 'react-icons/fi'",
              ],
            },
            'outlined button': {
              jsx: '<Button variant="outlineSecondary" size="sm">\n  React\n</Button>',
              imports: ["import { Button } from '@clera/ui'"],
            },
          },
          options: {
            default: null,
            custom: {
              jsx: "[\n  { emoji: '🔥', label: 'Fire' },\n  { emoji: '🚀', label: 'Rocket' },\n  { emoji: '👀', label: 'Eyes' },\n  { emoji: '✅', label: 'Done' },\n]",
            },
          },
          extra: {
            none: null,
            'more button': {
              jsx: '<Button variant="ghost" size="sm" aria-label="More reactions" icon={<FiPlus />} />',
              imports: [
                "import { Button } from '@clera/ui'",
                "import { FiPlus } from 'react-icons/fi'",
              ],
            },
          },
          onPick: {
            off: null,
            on: { jsx: "emoji => console.log('Picked', emoji)" },
          },
        },
      },
    },
  },
  argTypes: reactionPickerArgTypes,
  args: {
    trigger: 'like button' as never,
    anchor: 'trigger' as never,
    options: 'default' as never,
    onPick: 'on' as never,
    openOn: ['hover', 'longpress'],
    openDelay: 350,
    closeDelay: 300,
    closeOnPick: true,
    size: 'md',
    animation: 'pop',
    hoverEffect: 'lift',
    tooltip: 'off' as never,
    label: 'Reactions',
    extra: 'none' as never,
    side: 'top',
    align: 'center',
    sideOffset: 4,
    alignOffset: 0,
    collisionPadding: 8,
    portal: true,
    selected: [],
    defaultOpen: false,
    onOpenChange: 'off' as never,
    onOpenAutoFocus: 'off' as never,
    onCloseAutoFocus: 'off' as never,
    onEscapeKeyDown: 'off' as never,
    onInteractOutside: 'off' as never,
  },
}

export default meta
type Story = StoryObj<typeof ReactionPicker>

export const Default: Story = {
  render: args => (
    <div className="flex flex-col items-center gap-space-lg pt-space-2xl">
      <ReactionPicker {...args} />
      <div
        ref={node => {
          anchorBox.current = node
        }}
        className="rounded-md border border-dashed border-ds-default px-space-md py-space-xs text-ds-label-sm text-ds-subtle"
      >
        Anchor box
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Rest the mouse on the Like button, or press and hold it on a touch screen. Switch `anchor` to `box` with `openOn` set to `manual` and `open` on to place it against the box instead.',
      },
    },
  },
}

const LikePost = (args: ReactionPickerProps) => {
  const [reaction, setReaction] = useState<ReactionPickerOption | null>(null)
  const options = (args.options ?? DEFAULT_REACTIONS).map(option =>
    typeof option === 'string' ? { emoji: option } : option
  )
  const like = options[0]
  return (
    <div className="w-80">
      <Card
        thumbnail={TeamImage}
        thumbnailMeta="The team at the planning wall"
        title="Sprint planning recap"
        description="We picked the next three goals and split the work across squads."
        footer={
          <div className="flex items-center gap-space-xs border-t border-ds-default px-space-sm py-space-xs">
            <ReactionPicker
              {...args}
              anchor={undefined}
              selected={reaction ? [reaction.emoji] : []}
              onPick={(emoji, option) => {
                args.onPick?.(emoji, option)
                setReaction(current =>
                  current?.emoji === emoji ? null : option
                )
              }}
              trigger={
                <Button
                  variant="ghost"
                  size="sm"
                  aria-pressed={Boolean(reaction)}
                  className={reaction ? 'text-ds-primary' : undefined}
                  icon={
                    reaction ? (
                      <span
                        aria-hidden="true"
                        className="inline-flex size-4 items-center justify-center [&>img]:size-full"
                      >
                        {reaction.icon ?? reaction.emoji}
                      </span>
                    ) : (
                      <FiThumbsUp aria-hidden="true" />
                    )
                  }
                  onClick={() =>
                    setReaction(current => (current ? null : like))
                  }
                >
                  {reaction?.label ?? 'Like'}
                </Button>
              }
            />
            {postActions.comment}
            {postActions.share}
          </div>
        }
      />
    </div>
  )
}

export const LikeButton: Story = {
  render: args => <LikePost {...args} />,
  args: { options: 'animated' as never },
  parameters: {
    chromatic: { disableSnapshot: true },
    controls: { exclude: ['trigger', 'selected', 'anchor'] },
    docs: {
      description: {
        story:
          'The pattern from social feeds. A click on Like likes the post right away. Resting the mouse on it, or a long press on a phone, opens the picker to choose another reaction. The button shows what you picked, and picking it again takes it back.',
      },
    },
  },
}

export const Sizes: Story = {
  render: args => (
    <div className="flex flex-col items-center gap-24 pt-space-2xl">
      {(['sm', 'md', 'lg'] as const).map(size => (
        <ReactionPicker
          key={size}
          {...args}
          size={size}
          defaultOpen
          openOn="manual"
          trigger={
            <Button variant="outlineSecondary" size="sm">
              {size}
            </Button>
          }
        />
      ))}
    </div>
  ),
  parameters: {
    controls: { exclude: ['size', 'trigger', 'open', 'defaultOpen', 'openOn'] },
    docs: {
      description: {
        story:
          '`sm`, `md` and `lg` scale the emoji, the buttons and the padding together, so images and native emoji keep the same proportions.',
      },
    },
  },
}

export const AnimatedEmoji: Story = {
  args: {
    options: 'animated' as never,
    defaultOpen: true,
    openOn: ['hover', 'click'],
  },
  render: args => (
    <div className="pt-space-2xl">
      <ReactionPicker {...args} />
    </div>
  ),
  parameters: {
    chromatic: { disableSnapshot: true },
    docs: {
      description: {
        story:
          'Each option has an `icon` with an animated WebP image. Keep the images small, about two to four times the shown size. Large animated images make the browser decode every frame at full size and the picker stutters. Animated emoji from Noto Animated Emoji by Google, CC BY 4.0.',
      },
    },
  },
}

export const MixedFormats: Story = {
  args: {
    options: 'mixed' as never,
    defaultOpen: true,
    openOn: ['hover', 'click'],
    tooltip: 'on' as never,
  },
  render: args => (
    <div className="pt-space-2xl">
      <ReactionPicker {...args} />
    </div>
  ),
  parameters: {
    chromatic: { disableSnapshot: true },
    docs: {
      description: {
        story:
          'A GIF, a WebP, an SVG icon and a native emoji side by side. `icon` takes any element and the picker sizes it to fit. Hover each one to see its tooltip.',
      },
    },
  },
}

export const Tooltips: Story = {
  args: {
    defaultOpen: true,
    openOn: ['hover', 'click'],
    tooltip: 'on' as never,
  },
  render: args => (
    <div className="pt-space-3xl">
      <ReactionPicker {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Set `tooltip` to show the label of each reaction when it is hovered or focused. Pass a function to write your own, or set `tooltip` on a single option. They are off by default.',
      },
    },
  },
}

export const WithoutMotion: Story = {
  args: {
    defaultOpen: true,
    openOn: ['hover', 'click'],
    animation: 'none',
    hoverEffect: 'none',
  },
  render: args => (
    <div className="pt-space-2xl">
      <ReactionPicker {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          '`animation="none"` shows the picker at once and `hoverEffect="none"` keeps the reactions still. Use them for dense or calm interfaces. People who ask for reduced motion never see the animations.',
      },
    },
  },
}

const AnchoredPicker = (args: ReactionPickerProps) => {
  const card = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [picked, setPicked] = useState<string | null>(null)
  return (
    <div className="flex w-80 flex-col gap-space-sm pt-space-2xl">
      <Card
        ref={card}
        title="Design review moved to Thursday"
        description={picked ? `You reacted with ${picked}` : 'No reaction yet'}
      />
      <Button
        ref={toggle}
        variant="outlineSecondary"
        size="sm"
        onClick={() => setOpen(!open)}
      >
        {open ? 'Close picker' : 'Open picker on the card'}
      </Button>
      <ReactionPicker
        {...args}
        anchor={card}
        openOn="manual"
        open={open}
        onOpenChange={setOpen}
        onInteractOutside={event => {
          if (toggle.current?.contains(event.target as Node))
            event.preventDefault()
        }}
        onPick={(emoji, option) => {
          args.onPick?.(emoji, option)
          setPicked(emoji)
          setOpen(false)
        }}
      />
    </div>
  )
}

export const Anchored: Story = {
  render: args => <AnchoredPicker {...args} />,
  args: { trigger: undefined, options: 'animated' as never, align: 'start' },
  parameters: {
    chromatic: { disableSnapshot: true },
    controls: {
      exclude: [
        'trigger',
        'anchor',
        'open',
        'defaultOpen',
        'openOn',
        'onOpenChange',
        'onInteractOutside',
      ],
    },
    docs: {
      description: {
        story:
          'Without a trigger, pass `anchor` and control `open` yourself to open the picker against anything, like a card or a chat message. Bubble opens its picker this way on a long press.',
      },
    },
  },
}
