import React from 'react'
import { cn } from '@ui/utils/tailwind'

export interface ExternalLinkProps {
  href: string
  label: string
  className?: string
  children: React.ReactNode
}

export const ExternalLink: React.FC<ExternalLinkProps> = ({
  href,
  label,
  className,
  children,
}) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer noopener"
    aria-label={`${label}, opens in a new tab`}
    className={cn(
      'rounded-sm text-ds-link underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)',
      className
    )}
  >
    {children}
  </a>
)
