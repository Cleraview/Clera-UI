'use client'

import { Children, forwardRef, isValidElement, useMemo } from 'react'
import { cn } from '@/utils/tailwind/tailwind'
import {
  Avatar,
  type AvatarProps,
  type AvatarShape,
  type AvatarSize,
} from './Avatar'
import { AvatarGroupContext } from './context'
import { styles } from './styles'

export type AvatarGroupItem = AvatarProps & { id: string }

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: AvatarSize
  shape?: AvatarShape
  max?: number
  total?: number
  items?: AvatarGroupItem[]
  overflowLabel?: (count: number) => string
  renderOverflow?: (count: number) => React.ReactNode
  children?: React.ReactNode
}

const defaultOverflowLabel = (count: number) =>
  `${count} more ${count === 1 ? 'person' : 'people'}`

export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
  (
    {
      size = 'md',
      shape = 'circle',
      max,
      total,
      items,
      overflowLabel = defaultOverflowLabel,
      renderOverflow,
      className,
      children,
      'aria-label': ariaLabel = 'People',
      ...props
    },
    ref
  ) => {
    const context = useMemo(
      () => ({ size, shape, grouped: true }),
      [size, shape]
    )
    const avatars = items
      ? items.map(({ id, ...item }) => <Avatar key={id} {...item} />)
      : Children.toArray(children).filter(isValidElement)
    const limit = max !== undefined && max > 0 ? max : avatars.length
    const visible = avatars.slice(0, limit)
    const hidden = Math.max((total ?? avatars.length) - visible.length, 0)

    return (
      <AvatarGroupContext.Provider value={context}>
        <div
          ref={ref}
          role="group"
          aria-label={ariaLabel}
          className={cn(styles.group({ size }), className)}
          {...props}
        >
          {visible}
          {hidden > 0 &&
            (renderOverflow ? (
              renderOverflow(hidden)
            ) : (
              <span
                role="img"
                aria-label={overflowLabel(hidden)}
                data-testid="avatar-overflow"
                className={cn(
                  styles.root({ size, shape, grouped: true }),
                  styles.overflow
                )}
              >
                <span aria-hidden="true">+{hidden}</span>
              </span>
            ))}
        </div>
      </AvatarGroupContext.Provider>
    )
  }
)

AvatarGroup.displayName = 'AvatarGroup'
