'use client'

import { Children, forwardRef, isValidElement, useMemo } from 'react'
import { cn } from '@/utils/tailwind/tailwind'
import type {
  BubbleAvatarAlign,
  BubblePosition,
  BubbleReactionsPlacement,
  BubbleSide,
  BubbleTimePlacement,
  BubbleVariant,
} from './Bubble'
import type { BubbleReactionVariant } from './reactionUtils'
import { BubbleGroupContext } from './context'

export interface BubbleGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: BubbleSide
  variant?: BubbleVariant
  avatar?: React.ReactNode
  avatarAlign?: BubbleAvatarAlign
  timePlacement?: BubbleTimePlacement
  reactionsPlacement?: BubbleReactionsPlacement
  reactionsVariant?: BubbleReactionVariant
  name?: React.ReactNode
  tail?: boolean
  children: React.ReactNode
}

const positionAt = (index: number, count: number): BubblePosition => {
  if (count === 1) return 'single'
  if (index === 0) return 'first'
  if (index === count - 1) return 'last'
  return 'middle'
}

export const BubbleGroup = forwardRef<HTMLDivElement, BubbleGroupProps>(
  (
    {
      side = 'start',
      variant,
      avatar,
      avatarAlign,
      timePlacement,
      reactionsPlacement,
      reactionsVariant,
      name,
      tail,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const messages = Children.toArray(children).filter(isValidElement)
    const shared = useMemo(
      () => ({
        side,
        variant,
        avatar,
        avatarAlign,
        timePlacement,
        reactionsPlacement,
        reactionsVariant,
        name,
        tail,
      }),
      [
        side,
        variant,
        avatar,
        avatarAlign,
        timePlacement,
        reactionsPlacement,
        reactionsVariant,
        name,
        tail,
      ]
    )

    return (
      <div
        ref={ref}
        role="group"
        aria-label={typeof name === 'string' ? name : undefined}
        data-side={side}
        className={cn('flex w-full flex-col', className)}
        {...props}
      >
        {messages.map((message, index) => (
          <BubbleGroupContext.Provider
            key={message.key ?? index}
            value={{ ...shared, position: positionAt(index, messages.length) }}
          >
            {message}
          </BubbleGroupContext.Provider>
        ))}
      </div>
    )
  }
)

BubbleGroup.displayName = 'BubbleGroup'
