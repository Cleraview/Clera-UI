import React from 'react'
import type { ChangeEntry } from '@/utils/changelog/changelogData'
import { ChangeItem } from '@/blocks/changelog/ChangeItem'

export interface ChangeListProps {
  entries: ChangeEntry[]
  showPackages?: boolean
  expanded?: boolean
}

export const ChangeList: React.FC<ChangeListProps> = ({
  entries,
  showPackages,
  expanded,
}) => (
  <ul className="m-0 list-none p-0">
    {entries.map(entry => (
      <ChangeItem
        key={entry.id}
        entry={entry}
        showPackages={showPackages}
        expanded={expanded}
      />
    ))}
  </ul>
)
