import React from 'react'
import type {
  ChangeEntry,
  ComponentPage,
} from '@/utils/changelog/changelogData'
import { ReleaseChanges } from '@/blocks/changelog/ReleaseChanges'

export interface UpcomingPanelProps {
  entries: ChangeEntry[]
  pages: Record<string, ComponentPage>
  expanded?: boolean
}

export const UpcomingPanel: React.FC<UpcomingPanelProps> = ({
  entries,
  pages,
  expanded,
}) => (
  <div className="flex flex-col gap-space-md">
    <p className="m-0 text-ds-body-md text-ds-subtle">
      Merged changes that go out with the next release of each package.
    </p>
    <div className="rounded-2xl border border-ds-default bg-ds-elevation-surface px-space-lg pt-space-md pb-space-sm">
      <ReleaseChanges
        entries={entries}
        pages={pages}
        headingLevel={2}
        showPackages
        expanded={expanded}
      />
    </div>
  </div>
)
