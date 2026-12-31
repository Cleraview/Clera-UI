import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import {
  FiDownload,
  FiMoreHorizontal,
  FiWifiOff,
  FiXOctagon,
} from 'react-icons/fi'
import Dashboard from '@clera/assets/images/dashboard-capture.png'
import { Button } from '@/components/button'
import { Dropdown } from '@/components/dropdown-menu'
import {
  Bubble,
  BubbleFile,
  BubbleGroup,
  BubbleLinkPreview,
  BubbleQuote,
  BubbleVideo,
  type BubbleReaction,
  type BubbleStatus,
} from '..'
import {
  cancelButton,
  detailedReactions,
  initialReactions,
  manyReactions,
  photos,
  shipIt,
  styledReactions,
  toolbar,
  urlOf,
} from './bubbleSamples'
import { bubbleArgTypes } from './bubbleArgTypes'
import { bubbleGroupArgTypes } from './bubbleGroupArgTypes'
import {
  AudioExample,
  ConversationDemo,
  ImageMessageExample,
  ReactionsDemo,
  UploadingExample,
} from './bubbleDemos'

const meta: Meta<typeof Bubble> = {
  title: 'Components/Bubble',
  component: Bubble,
  tags: ['dev', 'category:chat-and-messaging'],
  parameters: {
    related: [
      {
        title: 'Components/Attachment',
        text: 'To show files inside a message, use an {attachment}.',
      },
      {
        title: 'Components/Reaction Picker',
        text: 'To let people reply with a quick emoji, use a {reaction picker}.',
      },
      {
        title: 'Components/Avatar',
        text: 'To show who sent the message, use an {avatar}.',
      },
    ],
    layout: 'centered',
    playground: {
      code: {
        props: {
          avatar: {
            none: null,
            avatar: {
              jsx: '<Avatar name="Daniela Moore" size="sm" />',
              imports: ["import { Avatar } from '@clera/ui'"],
            },
          },
        },
      },
    },
  },
  decorators: [
    Story => (
      <div className="w-[28rem]">
        <Story />
      </div>
    ),
  ],
  argTypes: bubbleArgTypes,

  args: {
    children: 'Are we still on for the design review at 3?',
    side: 'start',
    position: 'single',
    name: 'Daniela Moore',
    time: '9:41',
    variant: 'light',
    avatar: 'avatar' as never,
    avatarAlign: 'bottom',
    timePlacement: 'bottom',
    status: 'none' as never,
    statusTime: 'none' as never,
    formatStatusTime: 'default' as never,
    statusIcons: 'default' as never,
    retryLabel: 'Retry',
    tail: false,
    truncate: 0,
    typing: false,
    typingLabel: 'Typing',
    attachments: 'none' as never,
    actions: 'none' as never,
    actionsPlacement: 'outside',
    progressVariant: 'bar',
    progressLabel: 'Uploading',
    reactionUser: 'none' as never,
    reactionsLabel: 'Reactions',
    reactionsLayout: 'chips',
    reactionsPlacement: 'bottom',
    maxReactions: 4,
    reactionsOverflowLabel: 'default' as never,
    reactionsOthersLabel: 'default' as never,
    reactionsTooltip: 'on' as never,
    renderReactionsOverflow: 'details' as never,
    reactionAnimation: 'burst',
    quickReactions: 'default' as never,
    reactionTrigger: ['hover', 'longpress'],
    doubleClickReaction: '❤️',
    reactionPickerLabel: 'Add reaction',
    reactionPickerPlacement: 'top',
    reactionPickerHighlight: true,
    reactionPickerExtra: 'none' as never,
    reactionPickerSize: 'md',
    reactionPickerAnimation: 'pop',
    reactionPickerHoverEffect: 'lift',
    reactionPickerTooltip: 'off' as never,
    reactionButton: true,
    reactionButtonIcon: 'smile' as never,
    reactionButtonPlacement: 'actions',
    reactionsVariant: 'default' as never,
    classNames: 'default' as never,
    animate: false,
    onReactionsChange: 'off' as never,
    onReactionClick: 'off' as never,
    onReact: 'off' as never,
    onReactionPickerOpenChange: 'off' as never,
    onRetry: 'off' as never,
  },
}

export default meta

type Story = StoryObj<typeof Bubble>

export const Default: Story = {
  render: args => (
    <div className="flex flex-col gap-space-md">
      <ReactionsDemo {...args} />
      <Bubble side="end" variant="primary" time="9:42" status="read">
        Yes, I booked the small room.
      </Bubble>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'A message from someone else on the `start` side and your own on the `end` side in the primary color, with its delivery status next to the time. The controls change the first message.',
      },
    },
  },
}

export const Variants: Story = {
  render: args => (
    <div className="flex flex-col gap-space-sm">
      <Bubble {...args} variant="light">
        Light, the default for messages from others.
      </Bubble>
      <Bubble {...args} side="end" variant="primary" avatar={undefined}>
        Primary, the default for your own messages.
      </Bubble>
      <Bubble {...args} variant="outline">
        Outline, for quieter messages like system notes.
      </Bubble>
      <Bubble {...args} variant="ghost">
        Ghost, plain text with no bubble, like a feed or a thread.
      </Bubble>
      <Bubble {...args} variant="success">
        <BubbleQuote author="Payments">Invoice #2041</BubbleQuote>
        Success, for confirmations like a payment received.
      </Bubble>
      <Bubble {...args} variant="info">
        <BubbleQuote author="Calendar">Design review</BubbleQuote>
        Info, for neutral notices from a bot or the system.
      </Bubble>
      <Bubble {...args} variant="warning">
        <BubbleQuote author="Storage">92% used</BubbleQuote>
        Warning, for things that need a look soon.
      </Bubble>
      <Bubble {...args} variant="destructive">
        <BubbleQuote author="Deploy">Build #318 failed</BubbleQuote>
        Destructive, for failures that need attention.
      </Bubble>
    </div>
  ),
  args: { name: undefined, time: undefined },
  parameters: {
    controls: { exclude: ['variant', 'children'] },
    docs: {
      description: {
        story:
          'Bold colors share one set of roles. The text is light, subtitles like the quoted line are a slightly dimmer light, and icons and bars follow. Only `warning` switches to dark text. A `ghost` message has no background, so its name, text, time and reactions start on the same edge as text in a regular bubble.',
      },
    },
  },
}

export const Statuses: Story = {
  render: args => (
    <div className="flex flex-col gap-space-sm">
      {(['sending', 'sent', 'delivered', 'read'] as BubbleStatus[]).map(
        status => (
          <Bubble key={status} {...args} status={status}>
            {`Status: ${status}`}
          </Bubble>
        )
      )}
      <Bubble
        {...args}
        status="error"
        errorMessage="File is over 25 MB"
        onRetry={() => undefined}
      >
        Here is the full recording.
      </Bubble>
      <Bubble
        {...args}
        status="error"
        errorMessage="No connection"
        statusIcons={{ error: <FiWifiOff /> }}
        onRetry={() => undefined}
      >
        Running a bit late.
      </Bubble>
      <Bubble
        {...args}
        status="error"
        errorMessage={false}
        statusIcons={{ error: <FiXOctagon /> }}
        onRetry={undefined}
      >
        Only the icon shows here.
      </Bubble>
    </div>
  ),
  args: {
    side: 'end',
    variant: 'primary',
    name: undefined,
    avatar: 'none' as never,
    time: '4:32 PM',
    statusTime: 'date' as never,
  },
  parameters: {
    controls: {
      exclude: ['status', 'errorMessage', 'onRetry', 'children'],
    },
    docs: {
      description: {
        story:
          'Every status, then failed messages. Hover a status icon to see when it happened. A failed message explains why with `errorMessage`, gets a retry button with `onRetry`, and `errorMessage={false}` shows only the icon. Set `classNames` and `statusIcons` to `custom` to restyle the time and ticks with design token classes and your own icons.',
      },
    },
  },
}

export const Grouped: StoryObj<typeof BubbleGroup> = {
  render: ({
    side,
    variant,
    avatar,
    avatarAlign,
    timePlacement,
    reactionsPlacement,
    reactionsVariant,
    name,
    tail,
  }) => (
    <div className="flex flex-col gap-space-md">
      <BubbleGroup
        side={side}
        variant={variant}
        avatar={avatar}
        avatarAlign={avatarAlign}
        timePlacement={timePlacement}
        reactionsPlacement={reactionsPlacement}
        reactionsVariant={reactionsVariant}
        name={name}
        tail={tail}
      >
        <Bubble>Morning!</Bubble>
        <Bubble>I pushed the new avatar sizes.</Bubble>
        <Bubble time="9:41" defaultReactions={groupReactions}>
          Can you take a look before lunch?
        </Bubble>
      </BubbleGroup>
      <BubbleGroup side="end" tail={tail} avatarAlign={avatarAlign}>
        <Bubble>Sure, looking now.</Bubble>
        <Bubble time="9:43" status="read">
          The xl size feels right.
        </Bubble>
      </BubbleGroup>
    </div>
  ),
  argTypes: bubbleGroupArgTypes,
  args: {
    side: 'start',
    variant: 'light',
    name: 'Daniela Moore',
    avatar: 'avatar' as never,
    avatarAlign: 'bottom',
    timePlacement: 'bottom',
    reactionsPlacement: 'bottom',
    tail: true,
  },
  parameters: {
    controls: { include: Object.keys(bubbleGroupArgTypes) },
    docs: {
      description: {
        story:
          'Messages in a `BubbleGroup` share the side, name and avatar. The corners tighten on the sender side, the name shows once on top, and the avatar and time show once at the bottom. `tail` points the last bubble at the sender, and `avatarAlign` moves the avatar to the middle of the bubble or the top of the run.',
      },
    },
  },
}

const groupReactions: BubbleReaction[] = [
  { emoji: '👍', count: 2, label: 'Thumbs up' },
]

const placementReactions: BubbleReaction[] = [
  { emoji: '👍', count: 3, label: 'Thumbs up' },
  { emoji: '❤️', count: 1, label: 'Heart' },
]

const TIME_PLACEMENTS = [
  'bottom',
  'bottom-left',
  'bottom-right',
  'top-left',
  'top-right',
  'name',
  'inside',
] as const

export const Placement: Story = {
  render: args => (
    <div className="flex max-w-xl flex-col gap-space-xl">
      {TIME_PLACEMENTS.map(placement => (
        <div key={placement} className="flex flex-col gap-space-sm">
          <code className="text-ds-label-xs text-ds-subtle">{placement}</code>
          <ReactionsDemo
            {...args}
            timePlacement={placement}
            defaultReactions={placementReactions}
          >
            Can you send the slides before the call?
          </ReactionsDemo>
          <ReactionsDemo
            {...args}
            side="end"
            variant="primary"
            name={undefined}
            avatar={undefined}
            time="9:38 AM"
            status="read"
            timePlacement={placement}
            defaultReactions={placementReactions}
          >
            Sending them now.
          </ReactionsDemo>
        </div>
      ))}
    </div>
  ),
  args: { name: 'Amara Okafor', time: '9:36 AM' },
  parameters: {
    controls: {
      exclude: ['timePlacement', 'children', 'defaultReactions'],
    },
    docs: {
      description: {
        story:
          'Every `timePlacement`, with reactions on each message. The status of your own message moves with the time. With `name` the time joins the sender name, and with `inside` it sits in the corner of the bubble. Change `reactionsPlacement` to move the chips to any corner, `reactionButtonPlacement` to put the add reaction button next to them and `avatarAlign` to move the avatar. Nothing ever covers the name, the time or the status.',
      },
    },
  },
}

export const Actions: Story = {
  render: args => (
    <div className="flex flex-col gap-space-xl py-space-lg">
      <Bubble {...args}>Hover me or tab in to see the actions.</Bubble>
      <Bubble
        {...args}
        actionsPlacement="inside"
        actions={
          <>
            <Button
              size="xs"
              variant="ghost"
              icon={<FiDownload />}
              aria-label="Download"
            />
            <Dropdown
              align="end"
              width={180}
              trigger={
                <Button
                  size="xs"
                  variant="ghost"
                  icon={<FiMoreHorizontal />}
                  aria-label="More actions"
                />
              }
              items={['Reply', 'Forward', { type: 'separator' }, 'Delete']}
            />
          </>
        }
      >
        Here are the signed contracts.
      </Bubble>
      <Bubble
        {...args}
        side="end"
        variant="primary"
        avatar={undefined}
        name={undefined}
        actionsPlacement="top-left"
        actions={toolbar}
      >
        A toolbar on the top left corner.
      </Bubble>
    </div>
  ),
  args: { actions: 'reply and more' as never, time: undefined },
  parameters: {
    docs: {
      description: {
        story:
          'Actions sit on the outer side of the bubble and show on hover or focus. With `actionsPlacement="inside"` they sit at the bottom of the bubble and stay visible, including a menu. A corner value floats them in a small toolbar on the bubble. Change `actionsPlacement` in the controls to move the first message.',
      },
    },
  },
}

export const Uploading: Story = {
  render: args => <UploadingExample {...args} />,
  args: {
    side: 'end',
    variant: 'primary',
    name: undefined,
    avatar: 'none' as never,
    time: undefined,
  },
  parameters: {
    chromatic: { disableSnapshot: true },
    docs: {
      description: {
        story:
          'Pass `progress` while a message uploads. Pick a thin `bar`, a `border` that traces the bubble, or a `skeleton` for media that is not ready yet. `null` shows an indeterminate loader.',
      },
    },
  },
}

export const Reactions: Story = {
  render: args => (
    <div className="flex flex-col gap-space-lg">
      <ReactionsDemo {...args}>Shipped the new avatar badge.</ReactionsDemo>
      <Bubble {...args} reactions={manyReactions} defaultReactions={undefined}>
        Design review moved to Thursday.
      </Bubble>
      <Bubble
        {...args}
        reactions={manyReactions}
        defaultReactions={undefined}
        reactionsLayout="summary"
      >
        Slides are in the shared folder.
      </Bubble>
      <Bubble {...args} reactions={[shipIt]} defaultReactions={undefined}>
        Release 2.4 is ready for review.
      </Bubble>
      <ReactionsDemo {...args} defaultReactions={styledReactions}>
        We hit 10k users this morning!
      </ReactionsDemo>
    </div>
  ),
  args: {
    name: undefined,
    defaultReactions: initialReactions,
    onReactionsChange: 'on' as never,
  },
  parameters: {
    controls: { exclude: ['children', 'reactions'] },
    docs: {
      description: {
        story:
          'The first bubble gets `defaultReactions`, so each chip is a toggle and the bubble keeps the count and plays the animations itself. Switch `reactionAnimation` to `pop` or `none`. Past `maxReactions` the rest collapse into `+N` and your own reaction keeps a slot. `reactionsLayout="summary"` shows one pill with the top emoji and the total, and a reaction can be any element, like the "Ship it" badge. The last bubble styles each reaction with `color` and `variant`, like a solid red Love chip with a white heart. Set `reactionsVariant` for every chip, and pick `colored` in `quickReactions` so reactions added from the picker get the same look.',
      },
    },
  },
}

export const ReactionDetails: Story = {
  render: args => (
    <div className="flex flex-col gap-space-xl">
      <Bubble {...args}>Design review moved to Thursday.</Bubble>
      <Bubble {...args} reactionsLayout="summary">
        Slides are in the shared folder.
      </Bubble>
    </div>
  ),
  args: { reactions: detailedReactions },
  parameters: {
    docs: {
      description: {
        story:
          'Give each reaction a `users` list to show who reacted. Click a chip to see the people behind that emoji, or the summary pill to see everyone. When `count` is higher than the people listed, the rest show as "and N others". Turn on `onReactionClick` in the panel and the chips go back to toggles, while the summary details let you toggle from each row.',
      },
    },
  },
}

export const ReactionPicker: Story = {
  render: args => (
    <div className="w-[44rem] px-60 py-24">
      <ReactionsDemo {...args} />
    </div>
  ),
  args: {
    onReactionsChange: 'on' as never,
    name: undefined,
    time: undefined,
    children: 'Turn reactionPickerOpen off and pick a reactionTrigger',
    reactionTrigger: 'manual',
    reactionPickerOpen: true,
    reactionPickerPlacement: 'top',
    defaultReactions: [
      { emoji: '❤️', count: 1, selected: true, label: 'Heart' },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          'The picker is held open here with `reactionPickerOpen` and `reactionTrigger="manual"`. Turn it off and pick triggers: `hover` opens it from the smiley button, `click` toggles it, `longpress` opens it on press and hold and `doubleclick` reacts with `doubleClickReaction`. Try `quickReactions`, `reactionPickerExtra`, `reactionButtonIcon`, `reactionPickerPlacement` and `side`. The `animated` set uses Noto Animated Emoji by Google, CC BY 4.0.',
      },
    },
  },
}

export const Conversation: Story = {
  render: args => <ConversationDemo {...args} />,
  args: { name: undefined, time: undefined },
  parameters: {
    chromatic: { disableSnapshot: true },
    controls: {
      exclude: [
        'side',
        'avatar',
        'name',
        'children',
        'time',
        'status',
        'typing',
        'typingLabel',
        'onRetry',
        'animate',
        'position',
      ],
    },
    docs: {
      description: {
        story:
          'A thread inside a `role="log"` container. Receive a message to see the typing indicator, then the message popping in with `animate`. Send one to watch it go from sending to delivered, or send one that fails and retry it.',
      },
    },
  },
}

export const ImageMessage: Story = {
  render: args => <ImageMessageExample {...args} />,
  parameters: {
    docs: {
      description: {
        story:
          '`BubbleImage` shows one photo or a grid of up to four. Past `max` the last tile counts the rest. Add a `caption` under the photos. With `onImageClick` each tile zooms and dims on hover or focus, and here it opens a `Lightbox` with every photo in the chat.',
      },
    },
  },
}

export const AudioMessage: Story = {
  render: args => <AudioExample {...args} />,
  parameters: {
    chromatic: { disableSnapshot: true },
    docs: {
      description: {
        story:
          '`BubbleAudio` plays a voice message with a waveform you can click or move through with the arrow keys, the time and a speed toggle. Pass your own `waveform` levels from 0 to 1, or one is drawn from the source.',
      },
    },
  },
}

export const VideoMessage: Story = {
  render: args => (
    <Bubble {...args}>
      <BubbleVideo
        src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
        poster={photos[2].src}
        duration={5}
        caption="Short clip from the walk."
      />
    </Bubble>
  ),
  parameters: {
    docs: {
      description: {
        story:
          '`BubbleVideo` shows the poster, a play button and the length, then plays inline. Add a `caption` under it, or pass `onPlay` to open your own player.',
      },
    },
  },
}

export const FileMessage: Story = {
  render: args => (
    <div className="flex flex-col gap-space-md">
      <Bubble {...args} attachments={undefined}>
        <BubbleFile name="quarterly-report.pdf" size={2_400_000} href="#" />
      </Bubble>
      <Bubble
        {...args}
        side="end"
        variant="primary"
        name={undefined}
        avatar={undefined}
        attachments={undefined}
        progress={64}
        actionsPlacement="inside"
        actions={cancelButton}
      >
        <BubbleFile name="brand-assets.zip" size={48_000_000} />
      </Bubble>
      <Bubble {...args} attachments={args.attachments}>
        Photos and notes from Friday.
      </Bubble>
    </div>
  ),
  args: { attachments: 'files' as never },
  parameters: {
    docs: {
      description: {
        story:
          '`BubbleFile` shows the type icon, name, size and a download link. Pair it with `progress` and an inside cancel button while it uploads. To send files with a message instead of as one, pass them to `attachments` and they show above the text.',
      },
    },
  },
}

export const LinkPreview: Story = {
  render: args => (
    <Bubble {...args}>
      Our new dashboard is live clera.dev/dashboard
      <BubbleLinkPreview
        href="#"
        siteName="Clera"
        title="Dashboard overview"
        description="Track every project, team and release in one place."
        image={urlOf(Dashboard)}
      />
    </Bubble>
  ),
  args: {
    side: 'end',
    variant: 'primary',
    name: undefined,
    avatar: 'none' as never,
  },
  parameters: {
    docs: {
      description: {
        story:
          '`BubbleLinkPreview` shows the site, title, description and image of a shared link, and opens it in a new tab.',
      },
    },
  },
}

export const Quote: Story = {
  render: args => (
    <div className="flex flex-col gap-space-md">
      <Bubble {...args}>Are we still on for the design review at 3?</Bubble>
      <Bubble
        {...args}
        side="end"
        variant="primary"
        name={undefined}
        avatar={undefined}
      >
        <BubbleQuote author="Daniela Moore" onClick={() => undefined}>
          Are we still on for the design review at 3?
        </BubbleQuote>
        Yes, I booked the small room.
      </Bubble>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          '`BubbleQuote` shows the message being replied to above the reply. Add `onClick` to jump to the original.',
      },
    },
  },
}

export const Playground: Story = {
  render: args => <ReactionsDemo {...args} />,
}
