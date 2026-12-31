'use client'

import React, { useId, useRef } from 'react'
import { cn } from '@ui/utils/tailwind'
import type { ChangelogTab } from '@/blocks/changelog/_utils/changelogTabs'
import { nextTabIndex } from '@/blocks/changelog/_utils/nextTabIndex'

export interface ChangelogTabItem {
  id: ChangelogTab
  label: string
  count: number
}

export interface ChangelogTabsProps {
  tabs: ChangelogTabItem[]
  active: ChangelogTab
  onSelect: (tab: ChangelogTab) => void
  children: React.ReactNode
}

export const ChangelogTabs: React.FC<ChangelogTabsProps> = ({
  tabs,
  active,
  onSelect,
  children,
}) => {
  const baseId = useId()
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const tabId = (id: string) => `${baseId}-tab-${id}`
  const panelId = `${baseId}-panel`

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const next = nextTabIndex(event.key, index, tabs.length)
    if (next === undefined) return
    event.preventDefault()
    onSelect(tabs[next].id)
    refs.current[next]?.focus()
  }

  return (
    <div className="flex flex-col gap-space-lg">
      <div
        role="tablist"
        aria-label="Changelog"
        className="flex gap-space-lg border-b border-ds-default"
      >
        {tabs.map((tab, index) => {
          const selected = tab.id === active
          return (
            <button
              key={tab.id}
              ref={node => {
                refs.current[index] = node
              }}
              id={tabId(tab.id)}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              onClick={() => onSelect(tab.id)}
              onKeyDown={event => onKeyDown(event, index)}
              className={cn(
                '-mb-px flex cursor-pointer items-center gap-space-xs border-b-2 px-1 pb-space-sm text-ds-label-lg font-semibold transition-colors motion-reduce:transition-none',
                'rounded-t-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)',
                selected
                  ? 'border-(--border-color-ds-selected) text-ds-default'
                  : 'border-transparent text-ds-subtle hover:border-ds-bold hover:text-ds-default'
              )}
            >
              {tab.label}
              <span
                className={cn(
                  'rounded-full px-1.5 text-ds-label-sm font-medium tabular-nums',
                  selected
                    ? 'bg-ds-selected text-ds-selected'
                    : 'bg-ds-neutral text-ds-subtle'
                )}
              >
                {tab.count}
              </span>
            </button>
          )
        })}
      </div>
      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId(active)}
        tabIndex={0}
        className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--border-color-ds-focused)"
      >
        {children}
      </div>
    </div>
  )
}
