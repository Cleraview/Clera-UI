import type { ArgTypes } from '@storybook/nextjs-vite'
import { cloneElement } from 'react'
import { action } from 'storybook/actions'
import {
  FiCornerUpLeft,
  FiEye,
  FiHeart,
  FiMoreHorizontal,
  FiPlus,
  FiWifiOff,
} from 'react-icons/fi'
import Sarah from '@clera/assets/photos/people/sarah-corneli.jpg'
import TeamImage from '@clera/assets/photos/team/team-sharing.jpg'
import Collaboration from '@clera/assets/photos/team/collaboration.jpg'
import { AttachmentGroup } from '@/components/attachment'
import { Button } from '@/components/button'
import { Dropdown } from '@/components/dropdown-menu'
import {
  BubbleImage,
  type BubbleProps,
  type BubbleQuickReaction,
  type BubbleReaction,
} from '..'
import {
  animatedQuickReactions,
  coloredQuickReactions,
  customQuickReactions,
  danielaAvatar,
  readAt,
  shortStatusTime,
  urlOf,
} from './bubbleSamples'

const sampleAttachments = {
  none: undefined,
  files: (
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
  ),
  photo: (
    <BubbleImage
      images={[{ src: urlOf(Collaboration), alt: 'Team at the whiteboard' }]}
    />
  ),
}

const sampleStatusTimes = {
  none: undefined,
  date: readAt,
  text: 'Seen just now',
}

const sampleActions = {
  none: undefined,
  reply: (
    <Button
      size="xs"
      variant="ghost"
      icon={<FiCornerUpLeft />}
      aria-label="Reply"
      onClick={action('reply')}
    />
  ),
  'reply and more': (
    <>
      <Button
        size="xs"
        variant="ghost"
        icon={<FiCornerUpLeft />}
        aria-label="Reply"
        onClick={action('reply')}
      />
      <Dropdown
        align="end"
        trigger={
          <Button
            size="xs"
            variant="ghost"
            icon={<FiMoreHorizontal />}
            aria-label="More actions"
          />
        }
        items={['Forward', 'Copy', { type: 'separator' }, 'Delete']}
        onSelect={action('menu')}
      />
    </>
  ),
}

const moreButton = (
  <button
    type="button"
    aria-label="More emoji"
    onClick={action('more emoji')}
    className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-ds-subtle hover:bg-ds-neutral-subtle-hovered"
  >
    <FiPlus aria-hidden="true" />
  </button>
)

const callback = (name: string) => ({
  options: ['off', 'on'],
  mapping: { off: undefined, on: action(name) },
  control: { type: 'inline-radio' as const },
})

export const bubbleArgTypes: Partial<ArgTypes<BubbleProps>> = {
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
      'ghost',
      'success',
      'info',
      'warning',
      'destructive',
    ],
    description:
      'Color of the bubble. Defaults to `primary` on the `end` side and `light` on the `start` side. `success`, `info`, `warning` and `destructive` are soft tints with the default text color, like a section message. `ghost` drops the background and border so the message reads as plain text, and it never shows a tail.',
    table: {
      type: {
        summary:
          "'primary' | 'light' | 'outline' | 'ghost' | 'success' | 'info' | 'warning' | 'destructive'",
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
  avatarAlign: {
    control: { type: 'inline-radio' },
    options: ['bottom', 'bubble', 'top'],
    description:
      'Where the avatar sits next to the message. `bottom` lines it up with the bottom of the whole message, below the time and reactions. `bubble` centers it on the bubble and the tail points at it from the middle of the side. `top` lines it up with the top edge, and the avatar and tail move to the first message of a run. Also works on `BubbleGroup`.',
    table: {
      type: { summary: "'bottom' | 'bubble' | 'top'" },
      defaultValue: { summary: "'bottom'" },
    },
  },
  name: {
    control: 'text',
    description: 'Sender name above the first message of a run.',
    table: { type: { summary: 'ReactNode' } },
  },
  time: {
    control: 'text',
    description:
      'Time of the message. Where it shows depends on `timePlacement`.',
    table: { type: { summary: 'ReactNode' } },
  },
  timePlacement: {
    control: { type: 'select' },
    options: [
      'bottom',
      'bottom-left',
      'bottom-right',
      'top-left',
      'top-right',
      'name',
      'inside',
    ],
    description:
      'Where the time and status sit. Bottom places show on the last message of a run, top places and `name` on the first one, and `inside` on every message with a `time`. `name` reads "Amara Okafor · 9:36 AM". When a top time lands on the same side as the name it joins the name the same way, so they never overlap. A failed status and its retry button always stay under the bubble. Also works on `BubbleGroup`.',
    table: {
      type: {
        summary:
          "'bottom' | 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right' | 'name' | 'inside'",
      },
      defaultValue: { summary: "'bottom'" },
    },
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
  statusTime: {
    control: { type: 'inline-radio' },
    options: Object.keys(sampleStatusTimes),
    mapping: sampleStatusTimes,
    description:
      'When the message reached its `status`. Hover the status icon to see it, like "Read on Jan 5, 2026 at 4:32 PM", and screen readers hear the same sentence. Takes a `Date`, a timestamp or a date string. A string that is not a date is shown as it is.',
    table: { type: { summary: 'Date | number | string' } },
  },
  formatStatusTime: {
    control: { type: 'inline-radio' },
    options: ['default', 'time only'],
    mapping: { default: undefined, 'time only': shortStatusTime },
    description:
      'Writes the sentence for `statusTime`. Receives the date, the status and its label from `statusLabels`. The default reads "Read on Jan 5, 2026 at 4:32 PM" in the reader\'s locale and is exported as `formatBubbleStatusTime`.',
    table: {
      type: {
        summary: '(time: Date, status: BubbleStatus, label: string) => string',
      },
      defaultValue: { summary: 'formatBubbleStatusTime' },
    },
  },
  tail: {
    control: 'boolean',
    description:
      'Adds a tail on the sender side that points at the avatar. It shows on a single message or the last one in a run, or on the first one when `avatarAlign` is `top`.',
    table: {
      type: { summary: 'boolean' },
      defaultValue: { summary: 'false' },
    },
  },
  truncate: {
    control: { type: 'number', min: 0 },
    description:
      'Shortens the message with an ellipsis instead of wrapping it. `true` keeps one line and a number keeps that many lines. The bubble follows the width of its container, so this suits previews like a conversation list or a reply. Names always stay on one line and show the full name on hover.',
    table: {
      type: { summary: 'boolean | number' },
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
    control: { type: 'inline-radio' },
    options: ['none', 'files', 'photo'],
    mapping: sampleAttachments,
    description:
      'Files or media above the message, for example an `AttachmentGroup`.',
    table: { type: { summary: 'ReactNode' } },
  },
  actions: {
    control: { type: 'inline-radio' },
    options: ['none', 'reply', 'reply and more'],
    mapping: sampleActions,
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
      'Emoji reactions pinned under the bubble. Pass one for a single reaction or several. Each has an `emoji` (text or any element), an optional `icon` shown in its place, like an animated image, an optional `count`, `selected` for your own reaction, a `label` for screen readers and an optional `users` list of `{ name, avatar, time }` for who reacted. Style a chip with `color` (`neutral`, `primary`, `success`, `info`, `warning`, `destructive`), `variant` (`soft`, `solid`, `outline`, `ghost`) and your own `className`.',
    table: { type: { summary: 'BubbleReaction[]' } },
  },
  defaultReactions: {
    control: 'object',
    description:
      'Starting reactions when the bubble keeps its own reactions. With it the picker turns on, chips become toggles and a double click adds `doubleClickReaction`, all animated, with no state of your own. Leave `reactions` unset to use it.',
    table: { type: { summary: 'BubbleReaction[]' } },
  },
  onReactionsChange: {
    ...callback('onReactionsChange'),
    description:
      'Called with the new reactions and what changed, `{ emoji, selected, source }` where `source` is `picker`, `doubleclick` or `chip`. Passing it turns on the picker and toggle chips like `defaultReactions`. Pair it with `reactions` to keep the list in your own state, or use the change to save the reaction.',
    table: {
      type: {
        summary:
          "(reactions: BubbleReaction[], change: { emoji: ReactNode, selected: boolean, source: 'picker' | 'doubleclick' | 'chip' }) => void",
      },
    },
  },
  reactionUser: {
    options: ['none', 'you'],
    mapping: {
      none: undefined,
      you: { id: 'me', name: 'You', avatar: urlOf(Sarah) },
    },
    control: { type: 'inline-radio' },
    description:
      'You, as `{ id, name, avatar }`. When the bubble updates its own reactions it adds you to `users` when you react and removes you when you take it back, so the tooltip and details popover stay right.',
    table: { type: { summary: 'BubbleReactionUser' } },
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
  reactionsPlacement: {
    control: { type: 'select' },
    options: ['bottom', 'bottom-left', 'bottom-right', 'top-left', 'top-right'],
    description:
      'Where the reaction chips sit. `bottom` hangs them on the bottom edge on the sender side. The other values pin them to a corner. Top chips sit between the name and the bubble so they never cover the name or a top time. Bottom chips stay above the time row and stop overlapping the bubble when the time is `inside` it. Corner actions on the same corner move to the other side. Also works on `BubbleGroup`.',
    table: {
      type: {
        summary:
          "'bottom' | 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right'",
      },
      defaultValue: { summary: "'bottom'" },
    },
  },
  reactionsVariant: {
    control: { type: 'inline-radio' },
    options: ['default', 'soft', 'solid', 'outline', 'ghost'],
    mapping: { default: undefined },
    description:
      'The look of every chip, the `+N` chip and the summary pill. `soft` tints the chip, `solid` fills it with the bold color, `outline` draws only the border and `ghost` drops the background and border. Chips without a `color` are neutral, and turn primary when they are your own reaction. A `variant` on a single reaction wins. Also works on `BubbleGroup`.',
    table: {
      type: { summary: "'soft' | 'solid' | 'outline' | 'ghost'" },
      defaultValue: { summary: '-' },
    },
  },
  maxReactions: {
    control: { type: 'number', min: 1 },
    description:
      'How many chips show before the rest collapse into `+N`. Your own reactions always stay visible.',
    table: { type: { summary: 'number' }, defaultValue: { summary: '4' } },
  },
  reactionsOverflowLabel: {
    control: { type: 'inline-radio' },
    options: ['default', 'short'],
    mapping: {
      default: undefined,
      short: (count: number) => `+${count} hidden`,
    },
    description: 'Accessible name of the `+N` chip.',
    table: {
      type: { summary: '(count: number) => string' },
      defaultValue: { summary: '"N more reactions"' },
    },
  },
  reactionsOthersLabel: {
    control: { type: 'inline-radio' },
    options: ['default', 'short'],
    mapping: {
      default: undefined,
      short: (count: number) => `+${count} more`,
    },
    description:
      'Text under a reaction in the details when its `users` list is shorter than its `count`.',
    table: {
      type: { summary: '(count: number) => string' },
      defaultValue: { summary: '"and N others"' },
    },
  },
  reactionsTooltip: {
    control: { type: 'inline-radio' },
    options: ['on', 'off', 'count'],
    mapping: {
      on: undefined,
      off: false,
      count: (reaction: BubbleReaction) =>
        `${reaction.count ?? 1} people reacted`,
    },
    description:
      'Hovering a chip that has `users` shows who reacted, like "James Carter, Sarah Corneli and 3 others", with the reaction name on top. Pass `false` to turn it off or a function to write your own content.',
    table: {
      type: {
        summary: 'boolean | ((reaction: BubbleReaction) => ReactNode)',
      },
      defaultValue: { summary: 'true' },
    },
  },
  renderReactionsOverflow: {
    control: { type: 'inline-radio' },
    options: ['details', 'log'],
    mapping: {
      details: undefined,
      log: (
        trigger: React.ReactElement<
          React.ButtonHTMLAttributes<HTMLButtonElement>
        >,
        context: { hidden: BubbleReaction[] }
      ) =>
        cloneElement(trigger, {
          onClick: () => action('open overflow')(context.hidden),
        }),
    },
    description:
      'Replaces the built in details popover of the `+N` chip and the summary pill, for example with your own dialog. Receives the trigger button and `{ hidden, reactions }`.',
    table: {
      type: {
        summary:
          '(trigger: ReactElement, context: { hidden: BubbleReaction[], reactions: BubbleReaction[] }) => ReactNode',
      },
    },
  },
  onReactionClick: {
    ...callback('onReactionClick'),
    description:
      'Makes each reaction a toggle button, in the chips and in the details popover. Called with the reaction and its index. Without it, a chip that has `users` opens its details instead. With `defaultReactions` or `onReactionsChange` the chips already toggle themselves and this is only told about the click.',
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
    control: { type: 'inline-radio' },
    options: ['default', 'custom'],
    mapping: {
      default: undefined,
      custom: {
        read: <FiEye />,
        error: <FiWifiOff />,
      },
    },
    description:
      'Your own icons for any status, for example `{ read: <CheckCheck />, error: <WifiOff /> }`. Statuses you leave out keep the default icon.',
    table: {
      type: { summary: 'Partial<Record<BubbleStatus, ReactNode>>' },
    },
  },
  onRetry: {
    ...callback('onRetry'),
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
  animate: {
    control: 'boolean',
    description:
      'Plays a short pop in from the sender side when the message mounts. Set it on messages that arrive live, not on history that loads with the page.',
    table: {
      type: { summary: 'boolean' },
      defaultValue: { summary: 'false' },
    },
  },
  reactionAnimation: {
    control: { type: 'inline-radio' },
    options: ['burst', 'pop', 'none'],
    description:
      'What plays when one of your reactions turns on. `burst` pops the emoji with a ring and confetti dots, `pop` only bounces the emoji and `none` keeps it still. Turning a reaction off always plays a small shrink unless this is `none`. Counts roll up or down either way.',
    table: {
      type: { summary: "'burst' | 'pop' | 'none'" },
      defaultValue: { summary: "'burst'" },
    },
  },
  onReact: {
    ...callback('onReact'),
    description:
      'Turns on the reaction picker. Called with the emoji and where it came from, `picker` or `doubleclick`. Use `defaultReactions` or `onReactionsChange` instead to have the bubble add the reaction for you.',
    table: {
      type: {
        summary: "(emoji: string, source: 'picker' | 'doubleclick') => void",
      },
    },
  },
  quickReactions: {
    options: ['default', 'custom', 'animated', 'colored'],
    mapping: {
      default: undefined,
      custom: customQuickReactions,
      colored: coloredQuickReactions,
      animated: animatedQuickReactions,
    },
    control: { type: 'inline-radio' },
    description:
      'Emoji shown in the picker. Plain strings or `{ emoji, label, icon }` objects, where `label` is the accessible name and `icon` is shown in place of the emoji, like an animated image. Reactions with the same `emoji` show that `icon`, `label`, `color`, `variant` and `className` too, so the saved data stays plain text. Try `animated` for animated emoji and `colored` for styled chips.',
    table: {
      type: {
        summary:
          'Array<string | { emoji: string, label?: string, icon?: ReactNode, color?: BubbleReactionColor, variant?: BubbleReactionVariant, className?: string }>',
      },
      defaultValue: { summary: '👍 ❤️ 😂 😮 😢 🙏' },
    },
  },
  reactionTrigger: {
    control: { type: 'check' },
    options: ['hover', 'click', 'longpress', 'doubleclick', 'manual'],
    description:
      'How the picker opens. `hover` opens after the mouse rests on the reaction button for a moment and closes when it leaves the button and the picker, `click` toggles on a click or tap of the bubble, `longpress` opens on a press and hold, `doubleclick` reacts with `doubleClickReaction` right away and `manual` leaves it to `reactionPickerOpen`. Pass one or an array.',
    table: {
      type: {
        summary: 'BubbleReactionTrigger | BubbleReactionTrigger[]',
      },
      defaultValue: { summary: "['hover', 'longpress']" },
    },
  },
  doubleClickReaction: {
    control: 'text',
    description:
      'Emoji sent by a double click or double tap. It also floats over the bubble for a moment.',
    table: { type: { summary: 'string' }, defaultValue: { summary: '❤️' } },
  },
  reactionPickerOpen: {
    control: 'boolean',
    description: 'Controls the picker from outside.',
    table: { type: { summary: 'boolean' } },
  },
  onReactionPickerOpenChange: {
    ...callback('onReactionPickerOpenChange'),
    description: 'Called when the picker opens or closes.',
    table: { type: { summary: '(open: boolean) => void' } },
  },
  reactionPickerLabel: {
    control: 'text',
    description:
      'Accessible name of the picker and of the button that opens it.',
    table: {
      type: { summary: 'string' },
      defaultValue: { summary: 'Add reaction' },
    },
  },
  reactionPickerPlacement: {
    control: { type: 'inline-radio' },
    options: ['top', 'bottom', 'left', 'right'],
    description:
      'Where the picker opens. When the reaction button opens it, by hover or click, the picker is centered on the button, and `left` and `right` sit beside the button. When the bubble opens it, by click, long press or `reactionPickerOpen`, `top` and `bottom` line up with the sender side of the bubble and `left` and `right` sit beside the bubble.',
    table: {
      type: { summary: "'top' | 'bottom' | 'left' | 'right'" },
      defaultValue: { summary: "'top'" },
    },
  },
  reactionPickerHighlight: {
    control: 'boolean',
    description:
      'Highlights emoji in the picker that are already your reaction, so people know picking them again removes them. Turn it off when the picker only ever adds reactions.',
    table: {
      type: { summary: 'boolean' },
      defaultValue: { summary: 'true' },
    },
  },
  reactionPickerExtra: {
    control: { type: 'inline-radio' },
    options: ['none', 'more button'],
    mapping: { none: undefined, 'more button': moreButton },
    description:
      'Extra content at the end of the picker, for example a button that opens a full emoji picker.',
    table: { type: { summary: 'ReactNode' } },
  },
  reactionPickerSize: {
    control: { type: 'inline-radio' },
    options: ['sm', 'md', 'lg'],
    description:
      'Size of the picker. Scales the emoji, the buttons and the padding together, from 20px emoji at `sm` to 32px at `lg`.',
    table: {
      type: { summary: "'sm' | 'md' | 'lg'" },
      defaultValue: { summary: "'md'" },
    },
  },
  reactionPickerAnimation: {
    control: { type: 'inline-radio' },
    options: ['pop', 'none'],
    description:
      '`pop` pops the picker in and the emoji one after another. `none` shows it at once.',
    table: {
      type: { summary: "'pop' | 'none'" },
      defaultValue: { summary: "'pop'" },
    },
  },
  reactionPickerHoverEffect: {
    control: { type: 'inline-radio' },
    options: ['lift', 'none'],
    description:
      '`lift` grows and lifts an emoji when hovered or focused. `none` keeps it still.',
    table: {
      type: { summary: "'lift' | 'none'" },
      defaultValue: { summary: "'lift'" },
    },
  },
  reactionPickerTooltip: {
    control: { type: 'inline-radio' },
    options: ['off', 'on', 'custom'],
    mapping: {
      off: undefined,
      on: true,
      custom: (option: BubbleQuickReaction) =>
        `React with ${option.label ?? option.emoji}`,
    },
    description:
      'Shows a tooltip over each emoji in the picker. `true` uses its `label`, and a function returns your own content. Off by default.',
    table: {
      type: { summary: 'boolean | (option: BubbleQuickReaction) => ReactNode' },
      defaultValue: { summary: 'false' },
    },
  },
  reactionButton: {
    control: 'boolean',
    description:
      'Shows a button next to the bubble on hover or focus that opens the picker on click, and on hover with the `hover` trigger. Keep it on so keyboard users can react, and because `hover` needs it.',
    table: {
      type: { summary: 'boolean' },
      defaultValue: { summary: 'true' },
    },
  },
  reactionButtonIcon: {
    control: { type: 'inline-radio' },
    options: ['smile', 'plus', 'heart'],
    mapping: {
      smile: undefined,
      plus: <FiPlus aria-hidden="true" />,
      heart: <FiHeart aria-hidden="true" />,
    },
    description: 'Your own icon for the reaction button.',
    table: {
      type: { summary: 'ReactNode' },
      defaultValue: { summary: '<FiSmile />' },
    },
  },
  reactionButtonPlacement: {
    control: { type: 'inline-radio' },
    options: ['actions', 'reactions'],
    description:
      'Where the reaction button sits. `actions` keeps it next to the bubble with the other actions on hover. `reactions` puts it at the end of the reaction row as a small chip that is always visible, and it falls back to `actions` while there are no reactions yet.',
    table: {
      type: { summary: "'actions' | 'reactions'" },
      defaultValue: { summary: "'actions'" },
    },
  },
  classNames: {
    control: { type: 'inline-radio' },
    options: ['default', 'custom'],
    mapping: {
      default: undefined,
      custom: {
        time: 'font-semibold text-ds-subtle',
        status: 'text-ds-success',
        statusIcon: 'size-4',
      },
    },
    description:
      'Classes for each part of the bubble, merged after the defaults so they win. Use design token classes like `text-ds-success` to recolor the time or the ticks.',
    table: {
      type: {
        summary:
          "Partial<Record<'root' | 'avatar' | 'name' | 'body' | 'time' | 'meta' | 'status' | 'statusIcon' | 'reactions' | 'reactionButton' | 'actions', string>>",
      },
    },
  },
  className: {
    control: 'text',
    description: 'Additional classes for the root element.',
    table: { type: { summary: 'string' } },
  },
}
