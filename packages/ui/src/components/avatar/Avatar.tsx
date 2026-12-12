'use client'

import { forwardRef, useState } from 'react'
import { FiUser } from 'react-icons/fi'
import { cn } from '@/utils/tailwind/tailwind'
import { styles } from './styles'
import { useAvatarGroup } from './context'
import { colorFromName, getInitials, type AvatarColor } from './utils'

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type AvatarShape = 'circle' | 'square'
export type AvatarStatus = 'online' | 'away' | 'busy' | 'offline'
export type AvatarBadgePlacement =
  | 'bottom-right'
  | 'bottom-left'
  | 'top-right'
  | 'top-left'
export type { AvatarColor }

export interface AvatarProps extends Omit<
  React.HTMLAttributes<HTMLSpanElement>,
  'color' | 'children'
> {
  src?: string
  alt?: string
  name?: string
  icon?: React.ReactNode
  size?: AvatarSize
  shape?: AvatarShape
  color?: AvatarColor
  status?: AvatarStatus
  statusLabel?: string
  badge?: React.ReactNode
  badgeLabel?: string
  badgePlacement?: AvatarBadgePlacement
  badgeClassName?: string
}

const STATUS_LABELS: Record<AvatarStatus, string> = {
  online: 'Online',
  away: 'Away',
  busy: 'Busy',
  offline: 'Offline',
}

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(
  (
    {
      src,
      alt,
      name,
      icon,
      size: sizeProp,
      shape: shapeProp,
      color,
      status,
      statusLabel,
      badge,
      badgeLabel,
      badgePlacement = 'bottom-right',
      badgeClassName,
      className,
      ...props
    },
    ref
  ) => {
    const group = useAvatarGroup()
    const size = sizeProp ?? group.size ?? 'md'
    const shape = shapeProp ?? group.shape ?? 'circle'
    const [failedSrc, setFailedSrc] = useState<string>()
    const showImage = Boolean(src) && failedSrc !== src
    const initials = getInitials(name)
    const label = alt ?? name
    const statusText = status ? (statusLabel ?? STATUS_LABELS[status]) : null
    const accessibleLabel =
      [label, statusText, badge ? badgeLabel : null]
        .filter(Boolean)
        .join(', ') || undefined
    const placement = styles.placement({ placement: badgePlacement })

    return (
      <span
        ref={ref}
        role="img"
        aria-label={accessibleLabel}
        data-size={size}
        data-shape={shape}
        data-status={status}
        data-badge-placement={badge || status ? badgePlacement : undefined}
        className={cn(
          styles.root({
            size,
            shape,
            color: color ?? colorFromName(name),
            grouped: group.grouped,
          }),
          className
        )}
        {...props}
      >
        <span aria-hidden="true" className="contents">
          {icon ?? (initials || <FiUser className={styles.icon({ size })} />)}
        </span>
        {showImage && (
          <img
            src={src}
            alt=""
            aria-hidden="true"
            className={styles.image}
            onError={() => setFailedSrc(src)}
          />
        )}
        {badge ? (
          <span
            aria-hidden="true"
            data-testid="avatar-badge"
            className={cn(placement, styles.badge({ size }), badgeClassName)}
          >
            {badge}
          </span>
        ) : (
          status && (
            <span
              aria-hidden="true"
              data-testid="avatar-status"
              className={cn(
                placement,
                styles.status({ status, size }),
                badgeClassName
              )}
            />
          )
        )}
      </span>
    )
  }
)

Avatar.displayName = 'Avatar'
