'use client'

import { forwardRef } from 'react'
import { MessageBox } from '@/components/_core/message'
import { CalloutIcon } from './CalloutIcon'
import { cn } from '@/utils/tailwind'
import type { CalloutProps } from './types'
import {
  calloutDescriptionColors,
  calloutIconColors,
  calloutStyles,
} from './styles'

export const Callout = forwardRef<HTMLDivElement, CalloutProps>(
  (
    {
      variant = 'info',
      rounded,
      fullWidth,
      role = 'note',
      icon,
      className,
      ...props
    },
    ref
  ) => (
    <MessageBox
      {...props}
      ref={ref}
      role={role}
      icon={icon === undefined ? <CalloutIcon variant={variant} /> : icon}
      iconClassName={calloutIconColors[variant]}
      descriptionClassName={calloutDescriptionColors[variant]}
      className={cn(calloutStyles({ variant, rounded, fullWidth }), className)}
    />
  )
)

Callout.displayName = 'Callout'
