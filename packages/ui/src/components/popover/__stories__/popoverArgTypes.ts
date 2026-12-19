import type { ArgTypes } from '@storybook/nextjs-vite'
import { action } from 'storybook/actions'
import {
  POPOVER_ALIGNS,
  POPOVER_PADDINGS,
  POPOVER_RADII,
  POPOVER_SIDES,
} from '../styles'

const union = (values: readonly string[]) =>
  values.map(value => `'${value}'`).join(' | ')

export const anchorBox: { current: HTMLDivElement | null } = { current: null }

const callback = (name: string) => ({
  control: { type: 'inline-radio' as const },
  options: ['off', 'on'],
  mapping: { off: undefined, on: action(name) },
})

const focusHandler = (name: string) => ({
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

export const popoverArgTypes: Partial<ArgTypes> = {
  trigger: {
    control: { type: 'inline-radio' },
    options: ['button', 'icon button', 'text'],
    description:
      'The element that opens the popover on click, usually a `Button`. It gets `aria-expanded` and `aria-controls` and takes focus back when the popover closes.',
    table: { type: { summary: 'ReactElement' } },
  },
  anchor: {
    control: { type: 'inline-radio' },
    options: ['trigger', 'box'],
    mapping: { trigger: undefined, box: anchorBox },
    description:
      'A ref to the element the popover is placed against, in place of the trigger. Use it with a controlled `open` to place the popover next to anything, and change the ref to move it.',
    table: { type: { summary: 'RefObject<HTMLElement | null>' } },
  },
  children: {
    control: { type: 'inline-radio' },
    options: ['text', 'form', 'list'],
    description: 'The content of the popover.',
    table: { type: { summary: 'ReactNode' } },
  },
  title: {
    control: 'text',
    description:
      'A heading at the top of the popover that also names it for screen readers. Leave it out and pass `aria-label` when the content explains itself.',
    table: { type: { summary: 'ReactNode' } },
  },
  open: {
    control: 'boolean',
    description:
      'Controls whether the popover is open. Pair it with `onOpenChange`. Leave it out to let the trigger handle it.',
    table: { type: { summary: 'boolean' } },
  },
  defaultOpen: {
    control: 'boolean',
    description:
      'Opens the popover on the first render when it is not controlled.',
    table: {
      type: { summary: 'boolean' },
      defaultValue: { summary: 'false' },
    },
  },
  onOpenChange: {
    ...callback('onOpenChange'),
    description:
      'Called with the next open state when the trigger is clicked, Escape is pressed or the user clicks outside.',
    table: { type: { summary: '(open: boolean) => void' } },
  },
  openOn: {
    control: { type: 'inline-radio' },
    options: ['click', 'hover'],
    description:
      '`click` opens the popover from the trigger. `hover` also opens it when the mouse rests on the trigger, without moving focus, and closes it after the pointer leaves both the trigger and the popover. A click still opens it for keyboard and touch, and a click while it is open from hover keeps it open.',
    table: {
      type: { summary: "'click' | 'hover'" },
      defaultValue: { summary: "'click'" },
    },
  },
  openDelay: {
    control: { type: 'number', min: 0, step: 50 },
    description:
      'With `openOn="hover"`, how long in milliseconds the pointer rests on the trigger before it opens.',
    table: { type: { summary: 'number' }, defaultValue: { summary: '200' } },
  },
  closeDelay: {
    control: { type: 'number', min: 0, step: 50 },
    description:
      'With `openOn="hover"`, how long in milliseconds it waits after the pointer leaves before it closes, so the pointer can cross the gap into the popover.',
    table: { type: { summary: 'number' }, defaultValue: { summary: '300' } },
  },
  side: {
    control: { type: 'inline-radio' },
    options: POPOVER_SIDES,
    description:
      'The side of the trigger or anchor the popover opens on. It flips to the other side when there is no room, unless `avoidCollisions` is off.',
    table: {
      type: { summary: union(POPOVER_SIDES) },
      defaultValue: { summary: "'bottom'" },
    },
  },
  align: {
    control: { type: 'inline-radio' },
    options: POPOVER_ALIGNS,
    description: 'How the popover lines up along that side.',
    table: {
      type: { summary: union(POPOVER_ALIGNS) },
      defaultValue: { summary: "'center'" },
    },
  },
  sideOffset: {
    control: { type: 'number', min: 0 },
    description: 'Gap in pixels between the trigger and the popover.',
    table: { type: { summary: 'number' }, defaultValue: { summary: '6' } },
  },
  alignOffset: {
    control: { type: 'number' },
    description: 'Shifts the popover along the side, in pixels.',
    table: { type: { summary: 'number' }, defaultValue: { summary: '0' } },
  },
  avoidCollisions: {
    control: 'boolean',
    description:
      'Flips and shifts the popover to keep it on screen. Turn it off to keep the exact `side` and `align`.',
    table: {
      type: { summary: 'boolean' },
      defaultValue: { summary: 'true' },
    },
  },
  collisionPadding: {
    control: { type: 'number', min: 0 },
    description:
      'Space in pixels kept between the popover and the edge of the screen.',
    table: { type: { summary: 'number' }, defaultValue: { summary: '8' } },
  },
  hideWhenDetached: {
    control: 'boolean',
    description:
      'Hides the popover while the trigger or anchor is out of view, for example scrolled away or inside a hidden panel, instead of leaving it floating on its own.',
    table: {
      type: { summary: 'boolean' },
      defaultValue: { summary: 'false' },
    },
  },
  arrow: {
    control: 'boolean',
    description: 'Draws a small arrow that points at the trigger.',
    table: {
      type: { summary: 'boolean' },
      defaultValue: { summary: 'false' },
    },
  },
  padding: {
    control: { type: 'inline-radio' },
    options: POPOVER_PADDINGS,
    description:
      'Space inside the popover. Use `none` for content that brings its own spacing, like a list or a toolbar.',
    table: {
      type: { summary: union(POPOVER_PADDINGS) },
      defaultValue: { summary: "'md'" },
    },
  },
  radius: {
    control: { type: 'inline-radio' },
    options: POPOVER_RADII,
    description:
      'Corner rounding. `full` makes a pill for a single row of buttons.',
    table: {
      type: { summary: union(POPOVER_RADII) },
      defaultValue: { summary: "'lg'" },
    },
  },
  modal: {
    control: 'boolean',
    description:
      'Keeps focus inside and blocks the rest of the page while open. Leave it off for light content people glance at.',
    table: {
      type: { summary: 'boolean' },
      defaultValue: { summary: 'false' },
    },
  },
  portal: {
    control: 'boolean',
    description:
      'Renders the popover at the end of the page so a parent with `overflow: hidden` never cuts it off. Turn it off to keep it in place in the DOM.',
    table: {
      type: { summary: 'boolean' },
      defaultValue: { summary: 'true' },
    },
  },
  onOpenAutoFocus: {
    ...focusHandler('onOpenAutoFocus'),
    description:
      'Called when focus moves into the popover on open. Call `event.preventDefault()` to keep focus where it is, for example when it opens on hover.',
    table: { type: { summary: '(event: Event) => void' } },
  },
  onCloseAutoFocus: {
    ...focusHandler('onCloseAutoFocus'),
    description:
      'Called when focus moves back to the trigger on close. Call `event.preventDefault()` to handle focus yourself.',
    table: { type: { summary: '(event: Event) => void' } },
  },
  onEscapeKeyDown: {
    ...focusHandler('onEscapeKeyDown'),
    description:
      'Called when Escape is pressed. Call `event.preventDefault()` to stop it from closing.',
    table: { type: { summary: '(event: KeyboardEvent) => void' } },
  },
  onInteractOutside: {
    ...focusHandler('onInteractOutside'),
    description:
      'Called on a click or focus outside the popover. Call `event.preventDefault()` to keep it open, for example for clicks on a related element.',
    table: { type: { summary: '(event: Event) => void' } },
  },
  className: {
    control: 'text',
    description: 'Extra classes for the popover surface.',
    table: { type: { summary: 'string' } },
  },
}
