import React from 'react'
import { cn } from '@ui/utils/tailwind'
import { docsColumns } from '@/blocks/layout'

export interface FooterRowProps {
  className?: string
  children: React.ReactNode
}

export const FooterRow: React.FC<FooterRowProps> = ({
  className,
  children,
}) => (
  <div className={docsColumns.row}>
    <div className={cn(docsColumns.main, className)}>{children}</div>
    <div aria-hidden="true" className={docsColumns.side} />
  </div>
)
