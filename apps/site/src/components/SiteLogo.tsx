import type React from 'react'
import { cn } from '@clera/ui/utils'
import LogoMark from '~/assets/clera-logo-mono.svg'

export const SiteLogo: React.FC<{ className?: string }> = ({ className }) => (
  <LogoMark
    aria-hidden
    focusable="false"
    className={cn('h-8 w-auto text-ds-default', className)}
  />
)
