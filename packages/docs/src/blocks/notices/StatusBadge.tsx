import React from 'react'
import { Badge } from '@ui/components/badge'
import { cn } from '@ui/utils/tailwind'
import { DOC_STATUSES } from '@/utils/notices/status'
import { useDocStatus } from '@/contexts/notices/NoticesContext'

const BADGE_VARIANTS = {
  primary: 'outlinePrimary',
  info: 'outlineInfo',
  warning: 'outlineWarning',
  light: 'outlineLight',
  destructive: 'outlineDestructive',
} as const

export const StatusBadge: React.FC<{ className?: string }> = ({
  className,
}) => {
  const status = useDocStatus()
  if (!status) return null
  const { label, tone } = DOC_STATUSES[status]
  return (
    <Badge
      className={cn('sb-unstyled', className)}
      size="sm"
      variant={BADGE_VARIANTS[tone]}
    >
      {label}
    </Badge>
  )
}
