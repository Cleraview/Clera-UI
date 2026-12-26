import React from 'react'
import { Badge } from '@ui/components/badge'
import type { ChangeType } from '@/utils/changelog/changelogData'
import { changeTypeOf } from '@/blocks/changelog/_utils/changeTypes'

export const ChangeTypeMarker: React.FC<{ type: ChangeType }> = ({ type }) => {
  const info = changeTypeOf(type)
  return (
    <Badge
      size="xs"
      variant={info.badge}
      className="mt-0.5 shrink-0 self-start"
    >
      {info.short}
    </Badge>
  )
}
