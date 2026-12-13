import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { action } from 'storybook/actions'
import {
  FiCornerUpLeft,
  FiDownload,
  FiMoreHorizontal,
  FiSmile,
  FiWifiOff,
  FiXOctagon,
} from 'react-icons/fi'
import TeamImage from '@/assets/images/team-sharing.jpg'
import Dashboard from '@/assets/images/dashboard-capture.png'
import { AttachmentGroup } from '@/components/attachment'
import { Button } from '@/components/button'
import { Dropdown } from '@/components/dropdown-menu'
import {
  Bubble,
  BubbleFile,
  BubbleGroup,
  BubbleImage,
  BubbleLinkPreview,
  BubbleQuote,
  BubbleVideo,
  type BubbleReaction,
  type BubbleStatus,
} from '..'
import {
  cancelButton,
  danielaAvatar,
  detailedReactions,
  initialReactions,
  manyReactions,
  photos,
  shipIt,
  toolbar,
  urlOf,
} from './bubbleSamples'
import { bubbleArgTypes } from './bubbleArgTypes'
import {
  AudioExample,
  ConversationDemo,
  CustomIconsExample,
  LiveMessagesDemo,
  ReactionsDemo,
  UploadingExample,
} from './bubbleDemos'

const meta: Meta<typeof Bubble> = {
  title: 'UI/Bubble',
  component: Bubble,
  tags: ['dev'],
  parameters: {
    layout: 'centered',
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
    avatar: 'avatar' as never,
    status: 'none' as never,
    typing: false,
  },
}

export default meta

type Story = StoryObj<typeof Bubble>

export const Default: Story = {
  render: args => <ReactionsDemo {...args} />,
}

export const Sent: Story = {
  args: {
    side: 'end',
    children: 'Yes, I booked the small room.',
    name: undefined,
    avatar: 'none' as never,
    status: 'read' as never,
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
        Warning keeps dark text so it stays readable on orange.
      </Bubble>
      <Bubble {...args} variant="destructive">
        <BubbleQuote author="Deploy">Build #318 failed</BubbleQuote>
        Destructive, for failures that need attention.
      </Bubble>
    </div>
  ),
  args: { name: undefined, time: undefined },
  parameters: {
    docs: {
      description: {
        story:
          'Bold colors share one set of roles. The text is light, subtitles like the quoted line are a slightly dimmer light, and icons and bars follow. Only `warning` switches to dark text.',
      },
    },
  },
}

export const Statuses: Story = {
  render: args => (
    <div className="flex flex-col gap-space-sm">
      {(
        ['sending', 'sent', 'delivered', 'read', 'error'] as BubbleStatus[]
      ).map(status => (
        <Bubble
          key={status}
          {...args}
          status={status}
          onRetry={status === 'error' ? () => undefined : undefined}
        >
          {status === 'error'
            ? 'This one did not go through.'
            : `Status: ${status}`}
        </Bubble>
      ))}
    </div>
  ),
  args: {
    side: 'end',
    name: undefined,
    avatar: 'none' as never,
  },
}

export const Grouped: StoryObj<typeof BubbleGroup> = {
  render: () => (
    <div className="flex flex-col gap-space-md">
      <BubbleGroup name="Daniela Moore" avatar={danielaAvatar}>
        <Bubble>Morning!</Bubble>
        <Bubble>I pushed the new avatar sizes.</Bubble>
        <Bubble time="9:41">Can you take a look before lunch?</Bubble>
      </BubbleGroup>
      <BubbleGroup side="end">
        <Bubble>Sure, looking now.</Bubble>
        <Bubble time="9:43" status="read">
          The xl size feels right.
        </Bubble>
      </BubbleGroup>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Messages in a `BubbleGroup` share the side, name and avatar. The corners tighten on the sender side, the name shows once on top, and the avatar and time show once at the bottom.',
      },
    },
  },
}

export const Tail: Story = {
  render: args => (
    <div className="flex flex-col gap-space-md">
      <BubbleGroup name="Daniela Moore" avatar={danielaAvatar} tail>
        <Bubble>Morning!</Bubble>
        <Bubble time="9:41">Can you take a look before lunch?</Bubble>
      </BubbleGroup>
      <BubbleGroup side="end" tail>
        <Bubble>Sure, looking now.</Bubble>
        <Bubble time="9:43" status="read">
          The xl size feels right.
        </Bubble>
      </BubbleGroup>
      <Bubble {...args} variant="outline" name={undefined} tail>
        Outline keeps its border around the tail.
      </Bubble>
    </div>
  ),
  args: { time: undefined },
  parameters: {
    docs: {
      description: {
        story:
          'Set `tail` on a message or a `BubbleGroup` to point the bubble at the sender. Only a single message or the last one in a run gets the tail, so a run reads as one speech bubble.',
      },
    },
  },
}

export const Ghost: Story = {
  render: args => (
    <div className="flex max-w-xl flex-col gap-space-md">
      <BubbleGroup
        name="Amara Okafor"
        avatar={danielaAvatar}
        variant="ghost"
        timePlacement={args.timePlacement ?? 'bottom-left'}
        avatarAlign={args.avatarAlign}
      >
        <Bubble>The new onboarding flow is live.</Bubble>
        <Bubble
          time="9:36 AM"
          defaultReactions={[{ emoji: '🎉', count: 3, label: 'Party' }]}
        >
          Let me know if anything looks off.
        </Bubble>
      </BubbleGroup>
      <Bubble
        name="Daniela Moore"
        avatar={danielaAvatar}
        time="9:41 AM"
        timePlacement={args.timePlacement ?? 'bottom-left'}
        avatarAlign={args.avatarAlign}
      >
        A light bubble for comparison.
      </Bubble>
    </div>
  ),
  args: { timePlacement: undefined, avatarAlign: undefined },
  parameters: {
    controls: { include: ['timePlacement', 'avatarAlign'] },
    docs: {
      description: {
        story:
          'A `ghost` message has no background, so the name, text, time and reactions all start on the same edge. Its text starts where text in a regular bubble does, so both kinds line up in one conversation.',
      },
    },
  },
}

const REACTIONS_PLACEMENTS = [
  'bottom',
  'bottom-left',
  'bottom-right',
  'top-left',
  'top-right',
] as const

const placementReactions: BubbleReaction[] = [
  { emoji: '👍', count: 3, label: 'Thumbs up' },
  { emoji: '❤️', count: 1, label: 'Heart' },
]

export const ReactionsPlacement: Story = {
  render: args => (
    <div className="flex max-w-xl flex-col gap-space-xl">
      {REACTIONS_PLACEMENTS.map(placement => (
        <div key={placement} className="flex flex-col gap-space-sm">
          <code className="text-label-xs text-ds-subtle">{placement}</code>
          <Bubble
            name="Amara Okafor"
            avatar={danielaAvatar}
            time="9:36 AM"
            timePlacement={args.timePlacement ?? 'name'}
            reactionsPlacement={args.reactionsPlacement ?? placement}
            defaultReactions={placementReactions}
          >
            Can you send the slides before the call?
          </Bubble>
          <Bubble
            side="end"
            time="9:38 AM"
            status="read"
            timePlacement={args.timePlacement}
            reactionsPlacement={args.reactionsPlacement ?? placement}
            defaultReactions={placementReactions}
          >
            Sending them now.
          </Bubble>
        </div>
      ))}
    </div>
  ),
  args: { reactionsPlacement: undefined, timePlacement: undefined },
  parameters: {
    controls: { include: ['reactionsPlacement', 'timePlacement'] },
    docs: {
      description: {
        story:
          'Every `reactionsPlacement` next to a name and a time. Change `timePlacement` to see that the chips never cover the name, the time or the status.',
      },
    },
  },
}

const TIME_PLACEMENTS = [
  'bottom',
  'bottom-left',
  'bottom-right',
  'top-left',
  'top-right',
  'name',
  'inside',
] as const

export const TimePlacement: Story = {
  render: args => (
    <div className="flex max-w-xl flex-col gap-space-xl">
      {TIME_PLACEMENTS.map(placement => (
        <div key={placement} className="flex flex-col gap-space-sm">
          <code className="text-label-xs text-ds-subtle">{placement}</code>
          <Bubble
            name="Amara Okafor"
            avatar={danielaAvatar}
            time="9:36 AM"
            timePlacement={args.timePlacement ?? placement}
          >
            Can you send the slides before the call?
          </Bubble>
          <Bubble
            side="end"
            time="9:38 AM"
            status="read"
            timePlacement={args.timePlacement ?? placement}
          >
            Sending them now.
          </Bubble>
        </div>
      ))}
    </div>
  ),
  args: { timePlacement: undefined },
  parameters: {
    controls: { include: ['timePlacement'] },
    docs: {
      description: {
        story:
          'Every `timePlacement`. The status of your own message moves with the time. With `name` the time joins the sender name, and with `inside` it sits in the corner of the bubble like most mobile chats.',
      },
    },
  },
}

export const AvatarAlign: Story = {
  render: args => (
    <div className="flex flex-col gap-space-xl">
      {(['bottom', 'bubble', 'top'] as const).map(align => (
        <BubbleGroup
          key={align}
          name={`avatarAlign="${align}"`}
          avatar={danielaAvatar}
          avatarAlign={args.avatarAlign ?? align}
          tail={args.tail}
        >
          <Bubble>Morning!</Bubble>
          <Bubble
            time="9:41"
            defaultReactions={[{ emoji: '👍', count: 2, label: 'Thumbs up' }]}
          >
            Can you take a look before lunch?
          </Bubble>
        </BubbleGroup>
      ))}
    </div>
  ),
  args: { tail: true, avatarAlign: undefined },
  parameters: {
    controls: { include: ['avatarAlign', 'tail'] },
    docs: {
      description: {
        story:
          'Set `avatarAlign` to choose where the avatar sits. `bottom` keeps it under the time and reactions. `bubble` centers it on the bubble with the tail pointing at it from the middle. `top` moves the avatar and the tail to the top of the first message.',
      },
    },
  },
}

export const WithAttachments: Story = {
  render: args => (
    <Bubble
      {...args}
      attachments={
        <AttachmentGroup
          layout="card"
          size="sm"
          items={[
            {
              id: 'photo',
              name: 'team-offsite.jpg',
              type: 'image/jpeg',
              fileSize: 512_000,
              previewUrl: urlOf(TeamImage),
            },
            { id: 'notes', name: 'review-notes.pdf', fileSize: 180_000 },
          ]}
        />
      }
    >
      Photos and notes from Friday.
    </Bubble>
  ),
}

export const WithActions: Story = {
  render: args => (
    <Bubble
      {...args}
      actions={
        <>
          <Button
            size="xs"
            variant="ghost"
            icon={<FiCornerUpLeft />}
            aria-label="Reply"
          />
          <Button
            size="xs"
            variant="ghost"
            icon={<FiSmile />}
            aria-label="React"
          />
        </>
      }
    />
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Hover the message or tab into it to see the actions. They sit on the outer side of the bubble.',
      },
    },
  },
}

export const Reactions: Story = {
  render: args => (
    <div className="flex flex-col gap-space-lg">
      <Bubble {...args} reactions={[{ emoji: '❤️', label: 'Heart' }]}>
        See you at 3.
      </Bubble>
      <Bubble
        {...args}
        side="end"
        name={undefined}
        avatar={undefined}
        defaultReactions={initialReactions}
        onReactionsChange={action('onReactionsChange')}
      >
        Shipped the new avatar badge.
      </Bubble>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'A single reaction or several. The second bubble is given `defaultReactions`, so each chip is a toggle and the bubble keeps the count itself. Click them to add or remove your own.',
      },
    },
  },
}

export const ReactionAnimation: Story = {
  render: args => (
    <div className="pt-space-lg">
      <ReactionsDemo {...args} />
    </div>
  ),
  args: {
    onReactionsChange: 'on' as never,
    name: undefined,
    time: undefined,
    children: 'Click a reaction to toggle it',
    reactionAnimation: 'burst',
    defaultReactions: [
      { emoji: '❤️', count: 12, label: 'Heart' },
      { emoji: '😂', count: 3, label: 'Laugh' },
    ],
  },
  parameters: {
    chromatic: { disableSnapshot: true },
    docs: {
      description: {
        story:
          'The bubble only gets `defaultReactions` and `onReactionsChange`, and it keeps the reactions and plays every animation itself. Click a reaction to toggle it. Turning it on pops the emoji and, with `burst`, sends out a ring and confetti dots. Turning it off shrinks it. The count rolls up or down, and a new reaction scales in while one that drops to zero scales out. Switch `reactionAnimation` to `pop` or `none` in the controls.',
      },
    },
  },
}

export const ReactionPicker: Story = {
  render: args => (
    <div className="pt-space-2xl">
      <ReactionsDemo {...args} />
    </div>
  ),
  args: {
    onReactionsChange: 'on' as never,
    name: undefined,
    time: undefined,
    children: 'Hover the smiley button, or change reactionTrigger',
    reactionTrigger: ['hover', 'longpress'],
    defaultReactions: [{ emoji: '👍', count: 2, label: 'Thumbs up' }],
  },
  parameters: {
    chromatic: { disableSnapshot: true },
    docs: {
      description: {
        story:
          'Pick the triggers in `reactionTrigger`. With `hover` the picker opens when the mouse rests on the smiley button beside the bubble, with `click` a click toggles it, with `longpress` press and hold the bubble and with `doubleclick` a double click reacts with `doubleClickReaction`. A click on the smiley button always opens the picker, and it is how keyboard users react. Use the arrow keys to move through the emoji and Escape to close.',
      },
    },
  },
}

export const ReactionPickerCustom: Story = {
  render: args => (
    <div className="pt-space-2xl">
      <ReactionsDemo {...args} />
    </div>
  ),
  args: {
    onReactionsChange: 'on' as never,
    name: undefined,
    time: undefined,
    children: 'Release notes are up.',
    reactionPickerOpen: true,
    reactionTrigger: 'manual',
    quickReactions: 'custom' as never,
    reactionButtonIcon: 'plus' as never,
    reactionPickerExtra: 'more button' as never,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Your own emoji with `quickReactions`, an extra button at the end with `reactionPickerExtra` and a custom icon for the reaction button. The picker is held open with `reactionPickerOpen` and `reactionTrigger="manual"`. Turn `reactionPickerOpen` off in the controls to close it.',
      },
    },
  },
}

export const AnimatedEmoji: Story = {
  render: args => (
    <div className="pt-space-2xl">
      <ReactionsDemo {...args} />
    </div>
  ),
  args: {
    onReactionsChange: 'on' as never,
    name: undefined,
    time: undefined,
    children: 'Hover the smiley button or double click the message',
    quickReactions: 'animated' as never,
    reactionPickerTooltip: 'on' as never,
    reactionTrigger: ['hover', 'longpress', 'doubleclick'],
    defaultReactions: [
      { emoji: '❤️', count: 5, label: 'Love' },
      { emoji: '😂', count: 2, label: 'Haha' },
    ],
  },
  parameters: {
    chromatic: { disableSnapshot: true },
    docs: {
      description: {
        story:
          'Each quick reaction has an `icon` with an animated image and `reactionPickerTooltip` shows its name, so the picker, the chips, the details popover and the double click heart all animate. The reactions themselves are plain `{ emoji, count }` data. Animated emoji from Noto Animated Emoji by Google, CC BY 4.0.',
      },
    },
  },
}

export const ReactionPickerPlacement: Story = {
  render: args => (
    <div className="w-[44rem] px-60 py-24">
      <ReactionsDemo {...args} />
    </div>
  ),
  args: {
    onReactionsChange: 'on' as never,
    name: undefined,
    time: undefined,
    children: 'Change the placement in the controls',
    reactionTrigger: 'manual',
    reactionPickerOpen: true,
    reactionButton: false,
    reactionPickerPlacement: 'top',
    reactionPickerHighlight: true,
    defaultReactions: [
      { emoji: '❤️', count: 1, selected: true, label: 'Heart' },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          'Switch `reactionPickerPlacement` and `side` in the controls to move the picker around the bubble. ❤️ is already your reaction, so it is highlighted. Turn `reactionPickerHighlight` off to remove that.',
      },
    },
  },
}

export const LiveMessages: Story = {
  render: args => <LiveMessagesDemo {...args} />,
  args: { name: undefined, time: undefined },
  parameters: {
    chromatic: { disableSnapshot: true },
    controls: { exclude: ['side', 'avatar', 'children', 'animate'] },
    docs: {
      description: {
        story:
          'New messages pop in from the side of their sender with `animate`. The first message loaded with the page stays still.',
      },
    },
  },
}

export const ManyReactions: Story = {
  render: args => (
    <Bubble {...args} reactions={manyReactions}>
      Design review moved to Thursday.
    </Bubble>
  ),
  args: { maxReactions: 4 },
  parameters: {
    docs: {
      description: {
        story:
          'Past `maxReactions` the rest collapse into `+N`. Your own reaction, 👀 here, keeps a visible slot. Open `+N` to see the rest in the details popover.',
      },
    },
  },
}

export const ReactionsSummary: Story = {
  render: args => (
    <Bubble {...args} reactions={manyReactions} reactionsLayout="summary">
      Design review moved to Thursday.
    </Bubble>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'One pill with the three most used emoji and the total, for busy group chats. Open it to see every reaction in the details popover.',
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

export const CustomReaction: Story = {
  render: args => <Bubble {...args}>Release 2.4 is ready for review.</Bubble>,
  args: { reactions: [shipIt] },
  parameters: {
    docs: {
      description: {
        story:
          'A reaction can be any element, like this team "Ship it" badge. Hover it to see who reacted in a tooltip, and click it to open the details popover with every person and when they reacted.',
      },
    },
  },
}

export const StatusTime: Story = {
  render: args => (
    <div className="flex flex-col gap-space-sm">
      {(['sent', 'delivered', 'read'] as BubbleStatus[]).map(status => (
        <Bubble key={status} {...args} status={status}>
          {`Status: ${status}`}
        </Bubble>
      ))}
    </div>
  ),
  args: {
    side: 'end',
    name: undefined,
    avatar: 'none' as never,
    time: '4:32 PM',
    statusTime: 'date' as never,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Hover a status icon to see when it happened. Pick `text` in `statusTime` to show your own words, or `time only` in `formatStatusTime` for a shorter sentence.',
      },
    },
  },
}

export const ErrorMessages: Story = {
  render: args => (
    <div className="flex flex-col gap-space-sm">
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
      >
        Only the icon shows here.
      </Bubble>
    </div>
  ),
  args: {
    side: 'end',
    name: undefined,
    avatar: 'none' as never,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Explain why a message failed with `errorMessage`, swap the icon with `statusIcons`, or pass `errorMessage={false}` to show only the icon.',
      },
    },
  },
}

export const Uploading: Story = {
  render: args => <UploadingExample {...args} />,
  args: {
    side: 'end',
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

export const InsideActions: Story = {
  render: args => (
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
  ),
  parameters: {
    docs: {
      description: {
        story:
          'With `actionsPlacement="inside"` the actions sit at the bottom of the bubble and stay visible. Use one icon button or several, including a menu.',
      },
    },
  },
}

export const CornerActions: Story = {
  render: args => (
    <div className="flex flex-col gap-space-xl py-space-lg">
      <Bubble {...args} actionsPlacement="top-right" actions={toolbar}>
        Toolbar on the top right corner.
      </Bubble>
      <Bubble
        {...args}
        side="end"
        avatar={undefined}
        name={undefined}
        actionsPlacement="top-left"
        actions={toolbar}
      >
        Top left suits your own messages.
      </Bubble>
      <Bubble {...args} actionsPlacement="bottom-right" actions={toolbar}>
        Or along the bottom edge.
      </Bubble>
    </div>
  ),
  args: { time: undefined },
  parameters: {
    docs: {
      description: {
        story:
          'Set `actionsPlacement` to a corner to float the actions in a small toolbar on the bubble. It shows on hover and when focus is inside the message.',
      },
    },
  },
}

export const ImageMessage: Story = {
  render: args => (
    <div className="flex flex-col gap-space-md">
      <Bubble {...args}>
        <BubbleImage
          images={photos.slice(0, 1)}
          caption="From the offsite on Friday."
        />
      </Bubble>
      <Bubble {...args} side="end" name={undefined} avatar={undefined}>
        <BubbleImage images={photos} onImageClick={() => undefined} />
      </Bubble>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          '`BubbleImage` shows one photo or a grid of up to four. Past `max` the last tile counts the rest. Add a `caption` under the photos, and use `onImageClick` to open a viewer.',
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
      <Bubble {...args}>
        <BubbleFile name="quarterly-report.pdf" size={2_400_000} href="#" />
      </Bubble>
      <Bubble
        {...args}
        side="end"
        name={undefined}
        avatar={undefined}
        progress={64}
        actionsPlacement="inside"
        actions={cancelButton}
      >
        <BubbleFile name="brand-assets.zip" size={48_000_000} />
      </Bubble>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          '`BubbleFile` shows the type icon, name, size and a download link. Pair it with `progress` and an inside cancel button while it uploads.',
      },
    },
  },
}

export const LinkPreview: Story = {
  render: args => (
    <Bubble {...args} side="end" name={undefined} avatar={undefined}>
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
      <Bubble {...args} side="end" name={undefined} avatar={undefined}>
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

export const CustomIcons: Story = {
  render: args => <CustomIconsExample {...args} />,
  args: { side: 'end', name: undefined, avatar: 'none' as never },
  parameters: {
    chromatic: { disableSnapshot: true },
    docs: {
      description: {
        story:
          'Every built in icon can be swapped. Parts take an `icons` object, like `{ play, pause, stop }` on `BubbleAudio`, `{ play }` on `BubbleVideo` and `{ file, download }` on `BubbleFile`. `BubbleQuote` and `BubbleLinkPreview` take an `icon`, and `Bubble` takes `statusIcons`.',
      },
    },
  },
}

export const Typing: Story = {
  args: {
    typing: true,
    typingLabel: 'Daniela is typing',
    children: undefined,
    time: undefined,
  },
  parameters: {
    chromatic: { disableSnapshot: true },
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
      ],
    },
    docs: {
      description: {
        story:
          'A small thread inside a `role="log"` container. Send a message to see it go from sending to not sent, then retry it.',
      },
    },
  },
}
