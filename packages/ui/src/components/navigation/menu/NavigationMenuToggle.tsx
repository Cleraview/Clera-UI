'use client'

import { forwardRef } from 'react'
import type React from 'react'
import { cn } from '@/utils/tailwind'
import { styles } from './styles'

export interface NavigationMenuToggleProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> {
  open: boolean
  label?: string
}

export const NavigationMenuToggle = forwardRef<
  HTMLButtonElement,
  NavigationMenuToggleProps
>(({ open, label = 'Menu', className, type = 'button', ...props }, ref) => (
  <button
    ref={ref}
    type={type}
    aria-expanded={open}
    aria-label={label}
    data-state={open ? 'open' : 'closed'}
    className={cn(styles.toggle, className)}
    {...props}
  >
    <span aria-hidden className={styles.toggleIcon}>
      <span className={cn(styles.toggleBar, open && styles.toggleTopOpen)} />
      <span className={cn(styles.toggleBar, open && styles.toggleMiddleOpen)} />
      <span className={cn(styles.toggleBar, open && styles.toggleBottomOpen)} />
    </span>
  </button>
))

NavigationMenuToggle.displayName = 'NavigationMenuToggle'
