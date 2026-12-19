'use client'

import { forwardRef, useId } from 'react'
import * as RadixPopover from '@radix-ui/react-popover'
import { cn } from '@/utils/tailwind'
import { popoverVariants, styles } from './styles'
import {
  DEFAULT_CLOSE_DELAY,
  DEFAULT_OPEN_DELAY,
  usePopoverHover,
  type PopoverOpenOn,
} from './usePopoverHover'

export type { PopoverOpenOn } from './usePopoverHover'

export type PopoverSide = 'top' | 'right' | 'bottom' | 'left'
export type PopoverAlign = 'start' | 'center' | 'end'
export type PopoverPadding = 'none' | 'sm' | 'md' | 'lg'
export type PopoverRadius = 'md' | 'lg' | 'full'

type ContentProps = RadixPopover.PopoverContentProps

export interface PopoverProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'title' | 'content' | 'dir'
> {
  trigger?: React.ReactElement
  anchor?: React.RefObject<HTMLElement | null>
  children: React.ReactNode
  title?: React.ReactNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  openOn?: PopoverOpenOn
  openDelay?: number
  closeDelay?: number
  side?: PopoverSide
  align?: PopoverAlign
  sideOffset?: number
  alignOffset?: number
  avoidCollisions?: boolean
  collisionPadding?: number
  hideWhenDetached?: boolean
  arrow?: boolean
  padding?: PopoverPadding
  radius?: PopoverRadius
  modal?: boolean
  portal?: boolean
  onOpenAutoFocus?: ContentProps['onOpenAutoFocus']
  onCloseAutoFocus?: ContentProps['onCloseAutoFocus']
  onEscapeKeyDown?: ContentProps['onEscapeKeyDown']
  onInteractOutside?: ContentProps['onInteractOutside']
}

export const Popover = forwardRef<HTMLDivElement, PopoverProps>(
  (
    {
      trigger,
      anchor,
      children,
      title,
      open,
      defaultOpen,
      onOpenChange,
      openOn = 'click',
      openDelay = DEFAULT_OPEN_DELAY,
      closeDelay = DEFAULT_CLOSE_DELAY,
      side = 'bottom',
      align = 'center',
      sideOffset = 6,
      alignOffset = 0,
      avoidCollisions = true,
      collisionPadding = 8,
      hideWhenDetached = false,
      arrow = false,
      padding = 'md',
      radius = 'lg',
      modal = false,
      portal = true,
      className,
      onOpenAutoFocus,
      onPointerEnter,
      onPointerLeave,
      ...props
    },
    ref
  ) => {
    const titleId = useId()
    const hover = usePopoverHover({
      openOn,
      open,
      defaultOpen,
      onOpenChange,
      openDelay,
      closeDelay,
    })
    const labelled =
      title !== undefined &&
      props['aria-label'] === undefined &&
      props['aria-labelledby'] === undefined
    const content = (
      <RadixPopover.Content
        ref={ref}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        avoidCollisions={avoidCollisions}
        collisionPadding={collisionPadding}
        hideWhenDetached={hideWhenDetached}
        aria-labelledby={labelled ? titleId : undefined}
        className={cn(popoverVariants({ padding, radius }), className)}
        {...props}
        onOpenAutoFocus={event => {
          onOpenAutoFocus?.(event)
          if (hover.openedByHover()) event.preventDefault()
        }}
        onPointerEnter={event => {
          hover.contentProps.onPointerEnter?.(event)
          onPointerEnter?.(event)
        }}
        onPointerLeave={event => {
          hover.contentProps.onPointerLeave?.(event)
          onPointerLeave?.(event)
        }}
      >
        {title !== undefined && (
          <span id={titleId} className={styles.title}>
            {title}
          </span>
        )}
        {children}
        {arrow && (
          <RadixPopover.Arrow asChild width={12} height={6}>
            <svg
              data-testid="popover-arrow"
              viewBox="0 0 12 6"
              className={styles.arrow}
            >
              <path d="M0 0L6 6L12 0Z" className={styles.arrowFill} />
              <path d="M0 0L6 6L12 0" className={styles.arrowStroke} />
            </svg>
          </RadixPopover.Arrow>
        )}
      </RadixPopover.Content>
    )

    return (
      <RadixPopover.Root
        open={hover.open}
        onOpenChange={hover.setOpen}
        modal={modal}
      >
        {trigger && (
          <RadixPopover.Trigger asChild {...hover.triggerProps}>
            {trigger}
          </RadixPopover.Trigger>
        )}
        {anchor && (
          <RadixPopover.Anchor
            virtualRef={anchor as React.RefObject<HTMLElement>}
          />
        )}
        {portal ? (
          <RadixPopover.Portal>{content}</RadixPopover.Portal>
        ) : (
          content
        )}
      </RadixPopover.Root>
    )
  }
)

Popover.displayName = 'Popover'
