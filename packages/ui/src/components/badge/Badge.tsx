'use client'

import { type VariantProps } from 'class-variance-authority'
import { cn } from '@/utils/tailwind/tailwind'
import { styles } from './styles'

export interface BadgeProps
  extends
    React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof styles.badge> {
  children: React.ReactNode
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant,
  size,
  rounded,
  icon,
  iconPosition = 'left',
  children,
  ...props
}) => {
  return (
    <span
      className={cn(
        styles.badge({ variant, size, rounded }),
        iconPosition === 'right' && styles.reverse,
        className
      )}
      {...props}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      <span>{children}</span>
    </span>
  )
}
