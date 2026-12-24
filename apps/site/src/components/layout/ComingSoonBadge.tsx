import type React from 'react'
import { Badge, type BadgeProps } from '@clera/ui'

export const ComingSoonBadge: React.FC<Pick<BadgeProps, 'variant'>> = ({
  variant = 'outlineLight',
}) => (
  <Badge size="xs" variant={variant}>
    Coming soon
  </Badge>
)
