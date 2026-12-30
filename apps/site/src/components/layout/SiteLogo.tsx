import type React from 'react'
import { cn } from '@clera/ui/utils'
import LogoMark from '~/assets/clera-logo-mono.svg'

export const SiteLogo: React.FC<{ className?: string }> = ({ className }) => (
  <span
    aria-hidden
    className={cn('flex items-center gap-1.5 text-ds-default', className)}
  >
    <LogoMark focusable="false" viewBox="4 4 37 37" className="size-7" />
    <span className="text-ds-heading-md leading-none font-bold tracking-tight">
      Cleraview
    </span>
  </span>
)
