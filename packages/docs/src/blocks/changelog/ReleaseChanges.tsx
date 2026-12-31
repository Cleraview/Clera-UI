import React, { useMemo } from 'react'
import type {
  ChangeEntry,
  ComponentPage,
} from '@/utils/changelog/changelogData'
import { groupByComponent } from '@/blocks/changelog/_utils/groupByComponent'
import { ChangeList } from '@/blocks/changelog/ChangeList'

export interface ReleaseChangesProps {
  entries: ChangeEntry[]
  pages: Record<string, ComponentPage>
  headingLevel: 2 | 3 | 4
  showPackages?: boolean
  expanded?: boolean
}

const HEADING =
  'm-0 mt-space-md! text-ds-label-lg font-semibold text-ds-default first:mt-0!'

export const ReleaseChanges: React.FC<ReleaseChangesProps> = ({
  entries,
  pages,
  headingLevel,
  showPackages,
  expanded,
}) => {
  const { groups, rest } = useMemo(
    () => groupByComponent(entries, pages),
    [entries, pages]
  )
  const Heading = `h${headingLevel}` as const
  const listProps = { showPackages, expanded }

  return (
    <div className="flex flex-col">
      {groups.map(group => (
        <div key={group.id}>
          <Heading className={HEADING}>{group.label}</Heading>
          <ChangeList entries={group.entries} {...listProps} />
        </div>
      ))}
      {rest.length > 0 && (
        <div>
          {groups.length > 0 && (
            <Heading className="sr-only">Other changes</Heading>
          )}
          <ChangeList entries={rest} {...listProps} />
        </div>
      )}
    </div>
  )
}
