import type { ArgTypes } from '@storybook/nextjs-vite'
import { action } from 'storybook/actions'
import { POPOVER_ALIGNS, POPOVER_SIDES } from '@/components/popover'
import type { ReactionPickerOption, ReactionPickerProps } from '..'
import {
  REACTION_PICKER_ANIMATIONS,
  REACTION_PICKER_CLOSE_DELAY,
  REACTION_PICKER_HOVER_EFFECTS,
  REACTION_PICKER_OPEN_DELAY,
  REACTION_PICKER_SIZES,
} from '..'
import {
  anchorBox,
  moreButton,
  reactionOptions,
  triggers,
} from './reactionPickerSamples'

const union = (values: readonly string[]) =>
  values.map(value => `'${value}'`).join(' | ')

const callback = (name: string) => ({
  control: { type: 'inline-radio' as const },
  options: ['off', 'on'],
  mapping: { off: undefined, on: action(name) },
})

const eventHandler = (name: string) => ({
  control: { type: 'inline-radio' as const },
  options: ['off', 'log', 'prevent'],
  mapping: {
    off: undefined,
    log: action(name),
    prevent: (event: Event) => {
      event.preventDefault()
      action(name)(event)
    },
  },
})

export const reactionPickerArgTypes: Partial<ArgTypes<ReactionPickerProps>> = {
  trigger: {
    control: { type: 'inline-radio' },
    options: Object.keys(triggers),
    mapping: triggers,
    description:
      'The element the picker opens from, like the Like button of a post. It keeps its own click, so a click can still like while hovering or a long press opens the picker. It gets `aria-haspopup` and `aria-expanded`.',
    table: { type: { summary: 'ReactElement' } },
  },
  anchor: {
    control: { type: 'inline-radio' },
    options: ['trigger', 'box'],
    mapping: { trigger: undefined, box: anchorBox },
    description:
      'A ref to place the picker against, in place of the trigger. Use it with `openOn="manual"` and a controlled `open` to open the picker from anywhere, like a long press on a message.',
    table: { type: { summary: 'RefObject<HTMLElement | null>' } },
  },
  options: {
    control: { type: 'inline-radio' },
    options: Object.keys(reactionOptions),
    mapping: reactionOptions,
    description:
      'The reactions. Plain strings or `{ emoji, label, icon, tooltip }` objects. `emoji` is the plain text you get back and save. `icon` is shown in its place and can be anything, like an `<img>` with a GIF, WebP or PNG, an SVG icon or an animation component. `label` names it for screen readers and the tooltip.',
    table: {
      type: {
        summary:
          'Array<string | { emoji: string, label?: string, icon?: ReactNode, tooltip?: ReactNode }>',
      },
      defaultValue: { summary: '👍 ❤️ 😂 😮 😢 🙏' },
    },
  },
  onPick: {
    ...callback('onPick'),
    description:
      'Called with the emoji and its option when one is picked. The picker closes afterwards unless `closeOnPick` is off.',
    table: {
      type: {
        summary: '(emoji: string, option: ReactionPickerOption) => void',
      },
    },
  },
  selected: {
    control: { type: 'check' },
    options: [
      '👍',
      '❤️',
      '😂',
      '😮',
      '😢',
      '🙏',
      '🔥',
      '🚀',
      '👀',
      '✅',
      '⚡',
      '🎉',
    ],
    description:
      'Emoji that are already your reaction. They are highlighted and read as pressed. Leave it out when picking only adds.',
    table: { type: { summary: 'Iterable<string>' } },
  },
  openOn: {
    control: { type: 'check' },
    options: ['hover', 'click', 'longpress', 'manual'],
    description:
      '`hover` opens after the mouse rests on the trigger, `click` toggles on click, `longpress` opens after a press and hold on touch screens, and `manual` leaves it to `open`. Keyboard users press the arrow key toward the picker, ArrowUp when it opens on top, to open it and move into it.',
    table: {
      type: { summary: 'ReactionPickerOpenOn | ReactionPickerOpenOn[]' },
      defaultValue: { summary: "['hover', 'longpress']" },
    },
  },
  open: {
    control: 'boolean',
    description:
      'Controls whether the picker is open. Pair it with `onOpenChange`.',
    table: { type: { summary: 'boolean' } },
  },
  defaultOpen: {
    control: 'boolean',
    description: 'Opens the picker on the first render when not controlled.',
    table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
  },
  onOpenChange: {
    ...callback('onOpenChange'),
    description: 'Called with the next open state.',
    table: { type: { summary: '(open: boolean) => void' } },
  },
  openDelay: {
    control: { type: 'number', min: 0, step: 50 },
    description:
      'How long the mouse rests on the trigger before it opens, in milliseconds.',
    table: {
      type: { summary: 'number' },
      defaultValue: { summary: String(REACTION_PICKER_OPEN_DELAY) },
    },
  },
  closeDelay: {
    control: { type: 'number', min: 0, step: 50 },
    description:
      'How long it stays open after the mouse leaves the trigger and the picker, in milliseconds. Gives the pointer time to cross the gap.',
    table: {
      type: { summary: 'number' },
      defaultValue: { summary: String(REACTION_PICKER_CLOSE_DELAY) },
    },
  },
  closeOnPick: {
    control: 'boolean',
    description: 'Closes the picker after a pick.',
    table: { type: { summary: 'boolean' }, defaultValue: { summary: 'true' } },
  },
  focusOnOpen: {
    control: 'boolean',
    description:
      'Moves focus to the first reaction when it opens. By default only a keyboard open does this, so hovering never steals focus.',
    table: { type: { summary: 'boolean' } },
  },
  size: {
    control: { type: 'inline-radio' },
    options: [...REACTION_PICKER_SIZES],
    description:
      'Scales the emoji, the buttons and the padding together. `sm` is 20px emoji, `md` 24px and `lg` 32px.',
    table: {
      type: { summary: union(REACTION_PICKER_SIZES) },
      defaultValue: { summary: "'md'" },
    },
  },
  animation: {
    control: { type: 'inline-radio' },
    options: [...REACTION_PICKER_ANIMATIONS],
    description:
      '`pop` pops the picker in and the reactions one after another. `none` shows it at once. Reduced motion always turns it off.',
    table: {
      type: { summary: union(REACTION_PICKER_ANIMATIONS) },
      defaultValue: { summary: "'pop'" },
    },
  },
  hoverEffect: {
    control: { type: 'inline-radio' },
    options: [...REACTION_PICKER_HOVER_EFFECTS],
    description:
      '`lift` grows a reaction and lifts it when hovered or focused. `none` keeps it still.',
    table: {
      type: { summary: union(REACTION_PICKER_HOVER_EFFECTS) },
      defaultValue: { summary: "'lift'" },
    },
  },
  tooltip: {
    control: { type: 'inline-radio' },
    options: ['off', 'on', 'custom'],
    mapping: {
      off: false,
      on: true,
      custom: (option: ReactionPickerOption) =>
        `React with ${option.label ?? option.emoji}`,
    },
    description:
      'Shows a tooltip over each reaction when hovered or focused. `true` uses the option `tooltip` or its `label`, and a function returns your own content.',
    table: {
      type: {
        summary: 'boolean | (option: ReactionPickerOption) => ReactNode',
      },
      defaultValue: { summary: 'false' },
    },
  },
  label: {
    control: 'text',
    description: 'Accessible name of the picker.',
    table: {
      type: { summary: 'string' },
      defaultValue: { summary: 'Reactions' },
    },
  },
  extra: {
    control: { type: 'inline-radio' },
    options: ['none', 'more button'],
    mapping: { none: undefined, 'more button': moreButton },
    description:
      'Content after the reactions, like a button that opens a full emoji picker.',
    table: { type: { summary: 'ReactNode' } },
  },
  side: {
    control: { type: 'inline-radio' },
    options: [...POPOVER_SIDES],
    description:
      'The side of the trigger it opens on. It flips when there is no room.',
    table: {
      type: { summary: union(POPOVER_SIDES) },
      defaultValue: { summary: "'top'" },
    },
  },
  align: {
    control: { type: 'inline-radio' },
    options: [...POPOVER_ALIGNS],
    description: 'How it lines up with the trigger along that side.',
    table: {
      type: { summary: union(POPOVER_ALIGNS) },
      defaultValue: { summary: "'center'" },
    },
  },
  sideOffset: {
    control: { type: 'number', step: 1 },
    description: 'Gap between the trigger and the picker, in pixels.',
    table: { type: { summary: 'number' }, defaultValue: { summary: '4' } },
  },
  alignOffset: {
    control: { type: 'number', step: 1 },
    description: 'Shifts the picker along the trigger, in pixels.',
    table: { type: { summary: 'number' }, defaultValue: { summary: '0' } },
  },
  collisionPadding: {
    control: { type: 'number', min: 0, step: 1 },
    description: 'Space kept from the edges of the screen, in pixels.',
    table: { type: { summary: 'number' }, defaultValue: { summary: '8' } },
  },
  portal: {
    control: 'boolean',
    description:
      'Renders the picker at the end of the page, so scrolling containers never cut it off.',
    table: { type: { summary: 'boolean' }, defaultValue: { summary: 'true' } },
  },
  onOpenAutoFocus: {
    ...eventHandler('onOpenAutoFocus'),
    description:
      'Called when the picker opens. Call `event.preventDefault()` to keep focus where it is.',
    table: { type: { summary: '(event: Event) => void' } },
  },
  onCloseAutoFocus: {
    ...eventHandler('onCloseAutoFocus'),
    description: 'Called when the picker closes.',
    table: { type: { summary: '(event: Event) => void' } },
  },
  onEscapeKeyDown: {
    ...eventHandler('onEscapeKeyDown'),
    description:
      'Called when Escape is pressed. Call `event.preventDefault()` to keep it open or close it yourself.',
    table: { type: { summary: '(event: KeyboardEvent) => void' } },
  },
  onInteractOutside: {
    ...eventHandler('onInteractOutside'),
    description:
      'Called on a click or focus outside the picker. Call `event.preventDefault()` to keep it open.',
    table: { type: { summary: '(event: Event) => void' } },
  },
  className: {
    control: 'text',
    description: 'Additional classes for the picker.',
    table: { type: { summary: 'string' } },
  },
}
