'use client'

import {
  cloneElement,
  forwardRef,
  isValidElement,
  useEffect,
  useRef,
} from 'react'
import {
  Popover,
  type PopoverAlign,
  type PopoverSide,
} from '@/components/popover'
import { Tooltip } from '@/components/tooltip'
import { cn } from '@/utils/tailwind/tailwind'
import {
  reactionEmojiVariants,
  reactionOptionVariants,
  reactionPickerVariants,
  REACTION_PICKER_ANIMATIONS,
  REACTION_PICKER_HOVER_EFFECTS,
  REACTION_PICKER_SIZES,
} from './styles'
import {
  REACTION_PICKER_CLOSE_DELAY,
  REACTION_PICKER_OPEN_DELAY,
  useReactionPickerTrigger,
  type ReactionPickerOpenOn,
} from './hooks/useReactionPickerTrigger'

export interface ReactionPickerOption {
  emoji: string
  label?: string
  icon?: React.ReactNode
  tooltip?: React.ReactNode
}

export type ReactionPickerSize = (typeof REACTION_PICKER_SIZES)[number]
export type ReactionPickerAnimation =
  (typeof REACTION_PICKER_ANIMATIONS)[number]
export type ReactionPickerHoverEffect =
  (typeof REACTION_PICKER_HOVER_EFFECTS)[number]
export type ReactionPickerTooltip =
  | boolean
  | ((option: ReactionPickerOption) => React.ReactNode)

type PopoverEvents = Pick<
  React.ComponentProps<typeof Popover>,
  | 'onOpenAutoFocus'
  | 'onCloseAutoFocus'
  | 'onEscapeKeyDown'
  | 'onInteractOutside'
>

export interface ReactionPickerProps
  extends
    Omit<React.HTMLAttributes<HTMLDivElement>, 'children' | 'onSelect'>,
    PopoverEvents {
  options?: Array<string | ReactionPickerOption>
  onPick?: (emoji: string, option: ReactionPickerOption) => void
  selected?: Iterable<string>
  trigger?: React.ReactElement
  anchor?: React.RefObject<HTMLElement | null>
  openOn?: ReactionPickerOpenOn | ReactionPickerOpenOn[]
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  openDelay?: number
  closeDelay?: number
  closeOnPick?: boolean
  focusOnOpen?: boolean
  side?: PopoverSide
  align?: PopoverAlign
  sideOffset?: number
  alignOffset?: number
  collisionPadding?: number
  portal?: boolean
  size?: ReactionPickerSize
  animation?: ReactionPickerAnimation
  hoverEffect?: ReactionPickerHoverEffect
  tooltip?: ReactionPickerTooltip
  label?: string
  extra?: React.ReactNode
}

export const DEFAULT_REACTIONS: ReactionPickerOption[] = [
  { emoji: '👍', label: 'Like' },
  { emoji: '❤️', label: 'Love' },
  { emoji: '😂', label: 'Haha' },
  { emoji: '😮', label: 'Wow' },
  { emoji: '😢', label: 'Sad' },
  { emoji: '🙏', label: 'Thanks' },
]

export const toReactionOption = (
  option: string | ReactionPickerOption
): ReactionPickerOption =>
  typeof option === 'string' ? { emoji: option } : option

const STAGGER = 30

const OPEN_KEYS: Record<PopoverSide, string[]> = {
  top: ['ArrowUp'],
  bottom: ['ArrowDown'],
  left: ['ArrowLeft'],
  right: ['ArrowRight'],
}

const TOOLTIP_SIDE: Record<PopoverSide, PopoverSide> = {
  top: 'top',
  bottom: 'bottom',
  left: 'top',
  right: 'top',
}

const toArray = <T,>(value: T | T[]) => (Array.isArray(value) ? value : [value])

const assignRef = <T,>(ref: React.Ref<T> | undefined, value: T) => {
  if (typeof ref === 'function') ref(value)
  else if (ref) (ref as React.RefObject<T>).current = value
}

export const ReactionPicker = forwardRef<HTMLDivElement, ReactionPickerProps>(
  (
    {
      options = DEFAULT_REACTIONS,
      onPick,
      selected,
      trigger,
      anchor,
      openOn = ['hover', 'longpress'],
      open: openProp,
      defaultOpen,
      onOpenChange,
      openDelay = REACTION_PICKER_OPEN_DELAY,
      closeDelay = REACTION_PICKER_CLOSE_DELAY,
      closeOnPick = true,
      focusOnOpen: focusOnOpenProp,
      side = 'top',
      align = 'center',
      sideOffset = 4,
      alignOffset,
      collisionPadding,
      portal,
      size = 'md',
      animation = 'pop',
      hoverEffect = 'lift',
      tooltip = false,
      label = 'Reactions',
      extra,
      className,
      onKeyDown,
      onPointerEnter,
      onPointerLeave,
      onOpenAutoFocus,
      onCloseAutoFocus,
      onEscapeKeyDown,
      onInteractOutside,
      ...props
    },
    ref
  ) => {
    const contentRef = useRef<HTMLDivElement | null>(null)
    const picker = useReactionPickerTrigger({
      openOn: toArray(openOn),
      open: openProp,
      defaultOpen,
      onOpenChange,
      openDelay,
      closeDelay,
      openKeys: OPEN_KEYS[side],
    })
    const focusOnOpen = focusOnOpenProp ?? picker.focusOnOpen
    const chosen = selected === undefined ? null : new Set(selected)
    const items = options.map(toReactionOption)

    useEffect(() => {
      if (picker.open && focusOnOpen)
        contentRef.current?.querySelector('button')?.focus()
    }, [picker.open, focusOnOpen])

    const triggerElement =
      trigger && isValidElement<React.HTMLAttributes<HTMLElement>>(trigger)
        ? cloneElement(
            trigger as React.ReactElement<
              React.HTMLAttributes<HTMLElement> & {
                ref?: React.Ref<HTMLElement>
              }
            >,
            {
              ...picker.triggerProps(trigger.props),
              ref: (node: HTMLElement | null) => {
                picker.triggerRef.current = node
                assignRef(
                  (trigger.props as { ref?: React.Ref<HTMLElement> }).ref,
                  node
                )
              },
            }
          )
        : null

    const onKeys = (event: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event)
      if (event.defaultPrevented) return
      const buttons = Array.from(
        event.currentTarget.querySelectorAll<HTMLElement>('button')
      )
      const current = buttons.indexOf(document.activeElement as HTMLElement)
      const move: Record<string, number> = {
        ArrowRight: current + 1,
        ArrowLeft: current - 1,
        Home: 0,
        End: buttons.length - 1,
      }
      if (!(event.key in move)) return
      event.preventDefault()
      const next = (move[event.key] + buttons.length) % buttons.length
      buttons[next]?.focus()
    }

    const pick = (option: ReactionPickerOption) => {
      onPick?.(option.emoji, option)
      if (closeOnPick) picker.close()
    }

    const tipFor = (option: ReactionPickerOption) => {
      if (!tooltip) return null
      if (typeof tooltip === 'function') return tooltip(option)
      return option.tooltip ?? option.label ?? null
    }

    const content = (
      <Popover
        ref={node => {
          contentRef.current = node
          assignRef(ref, node)
        }}
        open={picker.open}
        onOpenChange={next => {
          if (!next) picker.setOpen(false)
        }}
        anchor={anchor ?? picker.triggerRef}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionPadding={collisionPadding}
        hideWhenDetached
        portal={portal}
        padding="none"
        radius="full"
        role="toolbar"
        aria-label={label}
        aria-orientation="horizontal"
        data-size={size}
        className={cn(reactionPickerVariants({ size, animation }), className)}
        onKeyDown={onKeys}
        onPointerEnter={event => {
          onPointerEnter?.(event)
          picker.contentProps.onPointerEnter()
        }}
        onPointerLeave={event => {
          onPointerLeave?.(event)
          picker.contentProps.onPointerLeave()
        }}
        onOpenAutoFocus={event => {
          onOpenAutoFocus?.(event)
          if (!focusOnOpen) event.preventDefault()
        }}
        onCloseAutoFocus={event => {
          onCloseAutoFocus?.(event)
          event.preventDefault()
        }}
        onEscapeKeyDown={event => {
          onEscapeKeyDown?.(event)
          if (event.defaultPrevented) return
          event.preventDefault()
          picker.close(true)
        }}
        onInteractOutside={event => {
          onInteractOutside?.(event)
          if (picker.isTrigger(event.target)) event.preventDefault()
        }}
        {...props}
      >
        {items.map((option, index) => {
          const isSelected = chosen?.has(option.emoji) ?? false
          const tip = tipFor(option)
          const button = (
            <button
              key={option.emoji}
              type="button"
              aria-label={option.label ?? option.emoji}
              aria-pressed={chosen ? isSelected : undefined}
              data-testid="reaction-picker-option"
              className={reactionOptionVariants({
                size,
                selected: isSelected,
                hoverEffect,
                animation,
              })}
              style={
                animation === 'pop'
                  ? { animationDelay: `${index * STAGGER}ms` }
                  : undefined
              }
              onClick={() => pick(option)}
            >
              <span
                aria-hidden="true"
                className={reactionEmojiVariants({ size })}
              >
                {option.icon ?? option.emoji}
              </span>
            </button>
          )
          return tip ? (
            <Tooltip
              key={option.emoji}
              content={tip}
              size="xs"
              side={TOOLTIP_SIDE[side]}
              sideOffset={6}
            >
              {button}
            </Tooltip>
          ) : (
            button
          )
        })}
        {extra}
      </Popover>
    )

    return (
      <>
        {triggerElement}
        {content}
      </>
    )
  }
)

ReactionPicker.displayName = 'ReactionPicker'

export type { ReactionPickerOpenOn }
