'use client'

import { forwardRef } from 'react'
import { MessageBox } from '@/components/_core/message'
import { BannerIcon } from './BannerIcon'
import { cn } from '@/utils/tailwind'
import { resolveBannerRole } from './_utils'
import type { BannerProps } from './types'
import { bannerDescriptionColors, bannerStyles } from './styles'

export const Banner = forwardRef<HTMLDivElement, BannerProps>(
  ({ variant = 'primary', rounded, role, icon, className, ...props }, ref) => (
    <MessageBox
      {...props}
      ref={ref}
      role={resolveBannerRole(variant, role)}
      icon={icon === undefined ? <BannerIcon variant={variant} /> : icon}
      descriptionClassName={bannerDescriptionColors[variant]}
      className={cn(bannerStyles({ variant, rounded }), className)}
    />
  )
)

Banner.displayName = 'Banner'
