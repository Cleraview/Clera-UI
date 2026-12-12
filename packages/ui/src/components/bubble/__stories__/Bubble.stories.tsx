import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useEffect, useMemo, useState } from 'react'
import {
  FiArrowDownCircle,
  FiCode,
  FiCornerUpLeft,
  FiEye,
  FiDownload,
  FiMoreHorizontal,
  FiSmile,
  FiWifiOff,
  FiX,
  FiXOctagon,
} from 'react-icons/fi'
import { MdPause, MdPlayArrow, MdStop } from 'react-icons/md'
import Daniela from '@/assets/images/leaders/daniela-moore.jpg'
import TeamImage from '@/assets/images/team-sharing.jpg'
import Collaboration from '@/assets/images/collaboration.jpg'
import CatchUp from '@/assets/images/catch-up-outside.jpg'
import Regrouping from '@/assets/images/regrouping.jpg'
import Dedicated from '@/assets/images/dedicated.jpg'
import Agile from '@/assets/images/agile-methodology.jpg'
import Dashboard from '@/assets/images/dashboard-capture.png'
import { AttachmentGroup } from '@/components/attachment'
import { Avatar } from '@/components/avatar'
import { Button } from '@/components/button'
import { Dropdown } from '@/components/dropdown-menu'
import {
  Bubble,
  BubbleAudio,
  BubbleFile,
  BubbleGroup,
  BubbleImage,
  BubbleLinkPreview,
  BubbleQuote,
  BubbleVideo,
  type BubbleReaction,
  type BubbleStatus,
} from '..'

const urlOf = (image: unknown) =>
  typeof image === 'string' ? image : (image as { src: string }).src

const danielaAvatar = (
  <Avatar name="Daniela Moore" src={urlOf(Daniela)} size="sm" />
)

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
  argTypes: {
    children: {
      control: 'text',
      description: 'The message. Line breaks are kept.',
      table: { type: { summary: 'ReactNode' } },
    },
    side: {
      control: { type: 'inline-radio' },
      options: ['start', 'end'],
      description:
        '`start` for messages from others, `end` for your own. Inside a `BubbleGroup`, the group side is the default.',
      table: {
        type: { summary: "'start' | 'end'" },
        defaultValue: { summary: 'start' },
      },
    },
    variant: {
      control: { type: 'inline-radio' },
      options: [
        'primary',
        'light',
        'outline',
        'success',
        'info',
        'warning',
        'destructive',
      ],
      description:
        'Color of the bubble. Defaults to `primary` on the `end` side and `light` on the `start` side. Bold colors use light text with a slightly dimmer subtitle, and `warning` uses dark text so it stays readable.',
      table: {
        type: {
          summary:
            "'primary' | 'light' | 'outline' | 'success' | 'info' | 'warning' | 'destructive'",
        },
        defaultValue: { summary: 'from side' },
      },
    },
    position: {
      control: { type: 'inline-radio' },
      options: ['single', 'first', 'middle', 'last'],
      description:
        'Place in a run of messages from the same sender. Tightens the corners on the sender side, shows the name on the first and the avatar and time on the last. `BubbleGroup` sets it for you.',
      table: {
        type: { summary: "'single' | 'first' | 'middle' | 'last'" },
        defaultValue: { summary: 'single' },
      },
    },
    avatar: {
      control: { type: 'inline-radio' },
      options: ['none', 'avatar'],
      mapping: { none: undefined, avatar: danielaAvatar },
      description:
        'Avatar beside the message. In a run it shows on the last message and keeps its space on the others so the bubbles line up.',
      table: { type: { summary: 'ReactNode' } },
    },
    name: {
      control: 'text',
      description: 'Sender name above the first message of a run.',
      table: { type: { summary: 'ReactNode' } },
    },
    time: {
      control: 'text',
      description: 'Time under the last message of a run.',
      table: { type: { summary: 'ReactNode' } },
    },
    status: {
      control: { type: 'select' },
      options: ['none', 'sending', 'sent', 'delivered', 'read', 'error'],
      mapping: { none: undefined },
      description:
        'Delivery state of your own message, shown as an icon next to the time. `error` shows "Not sent" and a retry button when `onRetry` is set.',
      table: {
        type: {
          summary: "'sending' | 'sent' | 'delivered' | 'read' | 'error'",
        },
      },
    },
    statusLabels: {
      control: 'object',
      description:
        'Words for each status, read by screen readers and shown for `error`. Defaults to Sending, Sent, Delivered, Read and Not sent.',
      table: { type: { summary: 'Partial<Record<BubbleStatus, string>>' } },
    },
    tail: {
      control: 'boolean',
      description:
        'Adds a tail on the sender side that points at the avatar. It shows on a single message or the last one in a run.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    typing: {
      control: 'boolean',
      description:
        'Shows three animated dots in place of the message. The dots stay still for people who reduce motion.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    typingLabel: {
      control: 'text',
      description: 'Accessible name of the typing indicator.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Typing' },
      },
    },
    attachments: {
      control: false,
      description:
        'Files or media above the message, for example an `AttachmentGroup`.',
      table: { type: { summary: 'ReactNode' } },
    },
    actions: {
      control: false,
      description:
        'Buttons beside the bubble, like reply or react. They show on hover and when focus is inside the message.',
      table: { type: { summary: 'ReactNode' } },
    },
    actionsPlacement: {
      control: { type: 'inline-radio' },
      options: [
        'outside',
        'inside',
        'top-left',
        'top-right',
        'bottom-left',
        'bottom-right',
      ],
      description:
        '`outside` puts `actions` beside the bubble and shows them on hover or focus. `inside` lines them up with the content and keeps them visible, for things like download, cancel or a more menu. A corner floats them in a small toolbar on that corner of the bubble on hover or focus.',
      table: {
        type: {
          summary:
            "'outside' | 'inside' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'",
        },
        defaultValue: { summary: "'outside'" },
      },
    },
    progress: {
      control: { type: 'range', min: 0, max: 100 },
      description:
        'Upload progress from 0 to 100. `null` shows an indeterminate loader. Leave it out when nothing is uploading.',
      table: { type: { summary: 'number | null' } },
    },
    progressVariant: {
      control: { type: 'inline-radio' },
      options: ['bar', 'border', 'skeleton'],
      description:
        '`bar` is a thin bar at the bottom of the bubble. `border` traces the outline of the bubble. `skeleton` covers it with a shimmer and the percent, for media that is not ready yet.',
      table: {
        type: { summary: "'bar' | 'border' | 'skeleton'" },
        defaultValue: { summary: "'bar'" },
      },
    },
    progressLabel: {
      control: 'text',
      description: 'Accessible name of the progress bar.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Uploading' },
      },
    },
    reactions: {
      control: 'object',
      description:
        'Emoji reactions pinned under the bubble. Pass one for a single reaction or several. Each has an `emoji` (text or any element), an optional `count`, `selected` for your own reaction and a `label` for screen readers.',
      table: { type: { summary: 'BubbleReaction[]' } },
    },
    reactionsLabel: {
      control: 'text',
      description: 'Accessible name of the reactions group.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Reactions' },
      },
    },
    reactionsLayout: {
      control: { type: 'inline-radio' },
      options: ['chips', 'summary'],
      description:
        '`chips` shows one chip per emoji up to `maxReactions`, then `+N`. `summary` shows a single pill with the top three emoji and the total, for busy chats.',
      table: {
        type: { summary: "'chips' | 'summary'" },
        defaultValue: { summary: "'chips'" },
      },
    },
    maxReactions: {
      control: { type: 'number', min: 1 },
      description:
        'How many chips show before the rest collapse into `+N`. Your own reactions always stay visible.',
      table: { type: { summary: 'number' }, defaultValue: { summary: '4' } },
    },
    reactionsOverflowLabel: {
      control: false,
      description: 'Accessible name of the `+N` chip.',
      table: {
        type: { summary: '(count: number) => string' },
        defaultValue: { summary: '"N more reactions"' },
      },
    },
    renderReactionsOverflow: {
      control: false,
      description:
        'Replaces the built in dropdown menu of the `+N` chip and the summary pill, for example with your own popover or dialog. Receives the trigger button and `{ hidden, reactions }`.',
      table: {
        type: {
          summary:
            '(trigger: ReactElement, context: { hidden: BubbleReaction[], reactions: BubbleReaction[] }) => ReactNode',
        },
      },
    },
    onReactionClick: {
      control: false,
      description:
        'Makes each reaction a toggle button. Called with the reaction and its index.',
      table: {
        type: { summary: '(reaction: BubbleReaction, index: number) => void' },
      },
    },
    errorMessage: {
      control: 'text',
      description:
        'Text shown when `status` is `error`, in place of `Not sent`. Pass `false` to show only the icon, and screen readers still hear the default label.',
      table: {
        type: { summary: 'ReactNode | false' },
        defaultValue: { summary: 'Not sent' },
      },
    },
    statusIcons: {
      control: false,
      description:
        'Your own icons for any status, for example `{ read: <CheckCheck />, error: <WifiOff /> }`. Statuses you leave out keep the default icon.',
      table: {
        type: { summary: 'Partial<Record<BubbleStatus, ReactNode>>' },
      },
    },
    onRetry: {
      control: false,
      description: 'Shows a retry button when `status` is `error`.',
      table: { type: { summary: '() => void' } },
    },
    retryLabel: {
      control: 'text',
      description: 'Text of the retry button.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Retry' },
      },
    },
    className: {
      control: 'text',
      description: 'Additional classes for the root element.',
      table: { type: { summary: 'string' } },
    },
  },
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

export const Default: Story = {}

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

const initialReactions: BubbleReaction[] = [
  { emoji: '👍', count: 3, label: 'Thumbs up' },
  { emoji: '🎉', count: 1, selected: true, label: 'Party' },
  { emoji: '❤️', count: 2, label: 'Heart' },
]

const ToggleReactions = (args: React.ComponentProps<typeof Bubble>) => {
  const [reactions, setReactions] = useState(initialReactions)
  return (
    <Bubble
      {...args}
      reactions={reactions}
      onReactionClick={(_, index) =>
        setReactions(current =>
          current.map((reaction, i) =>
            i === index
              ? {
                  ...reaction,
                  selected: !reaction.selected,
                  count: (reaction.count ?? 1) + (reaction.selected ? -1 : 1),
                }
              : reaction
          )
        )
      }
    >
      Shipped the new avatar badge.
    </Bubble>
  )
}

export const Reactions: Story = {
  render: args => (
    <div className="flex flex-col gap-space-lg">
      <Bubble {...args} reactions={[{ emoji: '❤️', label: 'Heart' }]}>
        See you at 3.
      </Bubble>
      <ToggleReactions
        {...args}
        side="end"
        name={undefined}
        avatar={undefined}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'A single reaction or several. With `onReactionClick` each one becomes a toggle button, so click them to add or remove your own.',
      },
    },
  },
}

const manyReactions: BubbleReaction[] = [
  { emoji: '👍', count: 24, label: 'Thumbs up' },
  { emoji: '❤️', count: 18, label: 'Heart' },
  { emoji: '😂', count: 9, label: 'Laugh' },
  { emoji: '🎉', count: 6, label: 'Party' },
  { emoji: '🔥', count: 4, label: 'Fire' },
  { emoji: '🙌', count: 3, label: 'Raised hands' },
  { emoji: '👀', count: 1, selected: true, label: 'Eyes' },
  { emoji: '🚀', count: 1, label: 'Rocket' },
]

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
          'Past `maxReactions` the rest collapse into `+N`. Your own reaction, 👀 here, keeps a visible slot. Open `+N` to see the rest in a dropdown menu.',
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
          'One pill with the three most used emoji and the total, for busy group chats. Open it to see every reaction in a dropdown menu.',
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

const useUploadProgress = () => {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const timer = setInterval(
      () => setProgress(value => (value >= 100 ? 0 : value + 4)),
      200
    )
    return () => clearInterval(timer)
  }, [])
  return progress
}

const cancelButton = (
  <Button size="xs" variant="ghost" icon={<FiX />} aria-label="Cancel upload" />
)

const UploadingExample = (args: React.ComponentProps<typeof Bubble>) => {
  const progress = useUploadProgress()
  return (
    <div className="flex flex-col gap-space-md">
      <Bubble
        {...args}
        progress={progress}
        progressVariant="bar"
        actions={cancelButton}
        actionsPlacement="inside"
      >
        quarterly-report.pdf
      </Bubble>
      <Bubble {...args} progress={progress} progressVariant="border">
        Sending the recording now.
      </Bubble>
      <Bubble {...args} progress={progress} progressVariant="skeleton">
        <span className="block h-32 w-48" />
      </Bubble>
      <Bubble {...args} variant="light" progress={null}>
        Preparing the upload.
      </Bubble>
    </div>
  )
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

const toolbar = (
  <>
    <Button size="xs" variant="ghost" icon={<FiSmile />} aria-label="React" />
    <Button
      size="xs"
      variant="ghost"
      icon={<FiCornerUpLeft />}
      aria-label="Reply"
    />
    <Button
      size="xs"
      variant="ghost"
      icon={<FiMoreHorizontal />}
      aria-label="More actions"
    />
  </>
)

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

const photos = [
  { src: urlOf(TeamImage), alt: 'Team sharing ideas' },
  { src: urlOf(Collaboration), alt: 'Collaboration at the desk' },
  { src: urlOf(CatchUp), alt: 'Catch up outside' },
  { src: urlOf(Regrouping), alt: 'Regrouping after lunch' },
  { src: urlOf(Dedicated), alt: 'Focused work' },
  { src: urlOf(Agile), alt: 'Sticky notes on the wall' },
]

const toneUrl = (seconds: number) => {
  const rate = 8000
  const samples = rate * seconds
  const buffer = new ArrayBuffer(44 + samples * 2)
  const view = new DataView(buffer)
  const write = (offset: number, text: string) =>
    [...text].forEach((char, i) =>
      view.setUint8(offset + i, char.charCodeAt(0))
    )
  write(0, 'RIFF')
  view.setUint32(4, 36 + samples * 2, true)
  write(8, 'WAVEfmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, 1, true)
  view.setUint32(24, rate, true)
  view.setUint32(28, rate * 2, true)
  view.setUint16(32, 2, true)
  view.setUint16(34, 16, true)
  write(36, 'data')
  view.setUint32(40, samples * 2, true)
  for (let i = 0; i < samples; i++) {
    const envelope = Math.abs(Math.sin((i / rate) * Math.PI * 1.5))
    const sample = Math.sin((i / rate) * 2 * Math.PI * 330) * envelope * 0.3
    view.setInt16(44 + i * 2, sample * 0x7fff, true)
  }
  return URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' }))
}

const AudioExample = (args: React.ComponentProps<typeof Bubble>) => {
  const src = useMemo(() => toneUrl(8), [])
  useEffect(() => () => URL.revokeObjectURL(src), [src])
  return (
    <div className="flex flex-col gap-space-md">
      <Bubble {...args}>
        <BubbleAudio src={src} duration={8} />
      </Bubble>
      <Bubble {...args} side="end" name={undefined} avatar={undefined}>
        <BubbleAudio src={src} duration={8} />
      </Bubble>
    </div>
  )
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

const CustomIconsExample = (args: React.ComponentProps<typeof Bubble>) => {
  const src = useMemo(() => toneUrl(6), [])
  useEffect(() => () => URL.revokeObjectURL(src), [src])
  return (
    <div className="flex flex-col gap-space-md">
      <Bubble {...args}>
        <BubbleAudio
          src={src}
          duration={6}
          showStop
          icons={{
            play: <MdPlayArrow />,
            pause: <MdPause />,
            stop: <MdStop />,
          }}
        />
      </Bubble>
      <Bubble {...args}>
        <BubbleFile
          name="design-tokens.json"
          size={18_000}
          href="#"
          icons={{ file: <FiCode />, download: <FiArrowDownCircle /> }}
        />
      </Bubble>
      <Bubble {...args}>
        <BubbleQuote author="Daniela Moore" icon={<FiCornerUpLeft />}>
          Are we still on for the design review at 3?
        </BubbleQuote>
        Yes, see you there.
      </Bubble>
      <Bubble
        {...args}
        status="read"
        statusIcons={{ read: <FiEye /> }}
        time="9:41"
      >
        Your own read receipt icon.
      </Bubble>
    </div>
  )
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

const ConversationDemo = () => {
  const [sent, setSent] = useState<
    { id: number; text: string; status: BubbleStatus }[]
  >([{ id: 1, text: 'Sending the file now', status: 'read' }])

  const send = () => {
    const id = Date.now()
    setSent(current => [
      ...current,
      { id, text: 'One more thing', status: 'sending' },
    ])
    setTimeout(
      () =>
        setSent(current =>
          current.map(message =>
            message.id === id ? { ...message, status: 'error' } : message
          )
        ),
      800
    )
  }

  const retry = (id: number) =>
    setSent(current =>
      current.map(message =>
        message.id === id ? { ...message, status: 'delivered' } : message
      )
    )

  return (
    <div
      role="log"
      aria-label="Conversation"
      className="flex flex-col gap-space-md"
    >
      <BubbleGroup name="Daniela Moore" avatar={danielaAvatar}>
        <Bubble time="9:40">Do you have the latest brand file?</Bubble>
      </BubbleGroup>
      <BubbleGroup side="end">
        {sent.map((message, index) => (
          <Bubble
            key={message.id}
            time={index === sent.length - 1 ? '9:41' : undefined}
            status={message.status}
            onRetry={() => retry(message.id)}
          >
            {message.text}
          </Bubble>
        ))}
      </BubbleGroup>
      <Bubble avatar={danielaAvatar} typing typingLabel="Daniela is typing" />
      <Button
        size="sm"
        variant="outlineLight"
        className="self-start"
        onClick={send}
      >
        Send a message that fails
      </Button>
    </div>
  )
}

export const Conversation: Story = {
  render: () => <ConversationDemo />,
  parameters: {
    chromatic: { disableSnapshot: true },
    controls: { disable: true },
    docs: {
      description: {
        story:
          'A small thread inside a `role="log"` container. Send a message to see it go from sending to not sent, then retry it.',
      },
    },
  },
}
