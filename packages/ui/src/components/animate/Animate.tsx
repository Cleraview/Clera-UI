'use client'

import { forwardRef } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cn } from '@/utils/tailwind/tailwind'
import {
  DEFAULT_PRESENCE_TIMEOUT,
  usePresence,
} from '@/hooks/motion/use-presence'
import { ANIMATE_PRESETS, styles } from './styles'

export type AnimatePreset = (typeof ANIMATE_PRESETS)[number]

export interface AnimateProps extends React.HTMLAttributes<HTMLDivElement> {
  show?: boolean
  preset?: AnimatePreset
  appear?: boolean
  asChild?: boolean
  duration?: number
  delay?: number
  onExited?: () => void
}

export const Animate = forwardRef<HTMLDivElement, AnimateProps>(
  (
    {
      show = true,
      preset = 'fade',
      appear = true,
      asChild = false,
      duration,
      delay,
      onExited,
      className,
      style,
      onAnimationEnd,
      ...props
    },
    ref
  ) => {
    const timeout =
      duration === undefined && delay === undefined
        ? DEFAULT_PRESENCE_TIMEOUT
        : (duration ?? DEFAULT_PRESENCE_TIMEOUT) + (delay ?? 0) + 100
    const presence = usePresence(show, { appear, timeout, onExited })
    if (!presence.mounted) return null

    const Comp = asChild ? Slot : 'div'
    return (
      <Comp
        ref={ref}
        {...props}
        data-state={presence.state}
        aria-hidden={presence.state === 'exiting' ? true : props['aria-hidden']}
        onAnimationEnd={event => {
          onAnimationEnd?.(event as React.AnimationEvent<HTMLDivElement>)
          presence.props.onAnimationEnd(event)
        }}
        className={cn(styles.animate({ preset }), className)}
        style={{
          ...(duration !== undefined && { animationDuration: `${duration}ms` }),
          ...(delay !== undefined && { animationDelay: `${delay}ms` }),
          ...style,
        }}
      />
    )
  }
)

Animate.displayName = 'Animate'
