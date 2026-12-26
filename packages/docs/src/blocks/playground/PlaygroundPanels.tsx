import React, { useId, useRef } from 'react'
import { cn } from '@ui/utils/tailwind'
import { focusRingClass } from '@/blocks/layout'
import { AccessibilityPanel } from '@/blocks/playground/AccessibilityPanel'
import { ActionsPanel } from '@/blocks/playground/ActionsPanel'
import { CodePanel } from '@/blocks/playground/CodePanel'
import { PropsPanel } from '@/blocks/playground/PropsPanel'
import type { AccessibilityCheck } from '@/blocks/playground/_hooks/useAccessibilityCheck'
import type { PlaygroundStoryState } from '@/blocks/playground/_hooks/usePlaygroundStory'
import type { PlaygroundActionEntry } from '@/blocks/playground/types'
import {
  PANEL_TABS,
  type PanelTab,
} from '@/blocks/playground/_utils/playgroundOptions'

export interface PlaygroundPanelsProps {
  panel: PanelTab
  onPanelChange: (panel: PanelTab) => void
  story: PlaygroundStoryState
  entries: PlaygroundActionEntry[]
  actionNames: string[]
  onClearEntries: () => void
  accessibility: AccessibilityCheck
  code: string
}

export const PlaygroundPanels: React.FC<PlaygroundPanelsProps> = ({
  panel,
  onPanelChange,
  story,
  entries,
  actionNames,
  onClearEntries,
  accessibility,
  code,
}) => {
  const baseId = useId()
  const tabListRef = useRef<HTMLDivElement>(null)
  const violationCount = accessibility.report?.violations.length ?? 0

  const onTabKeyDown = (event: React.KeyboardEvent, index: number) => {
    const lastIndex = PANEL_TABS.length - 1
    const keys: Record<string, number> = {
      ArrowRight: index === lastIndex ? 0 : index + 1,
      ArrowLeft: index === 0 ? lastIndex : index - 1,
      Home: 0,
      End: lastIndex,
    }
    const nextIndex = keys[event.key]
    if (nextIndex === undefined) return
    event.preventDefault()
    onPanelChange(PANEL_TABS[nextIndex].id)
    tabListRef.current
      ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
      [nextIndex]?.focus()
  }

  return (
    <>
      <div
        ref={tabListRef}
        role="tablist"
        aria-label="Playground panels"
        className="flex gap-space-lg border-b border-ds-default px-space-md"
      >
        {PANEL_TABS.map((tab, index) => {
          const isSelected = panel === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tab.id}`}
              aria-selected={isSelected}
              aria-controls={`${baseId}-panel`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onPanelChange(tab.id)}
              onKeyDown={event => onTabKeyDown(event, index)}
              className={cn(
                '-mb-px min-h-6 cursor-pointer rounded-t-sm border-b-2 border-transparent py-space-sm text-label-md font-semibold text-ds-subtle transition-colors hover:text-ds-default',
                focusRingClass,
                isSelected && 'border-ds-selected text-ds-accent-violet'
              )}
            >
              {tab.label}
              {tab.id === 'actions' && entries.length > 0 && (
                <span className="ml-1 text-ds-subtle tabular-nums">
                  {entries.length}
                </span>
              )}
              {tab.id === 'accessibility' && violationCount > 0 && (
                <span className="ml-1 text-ds-destructive tabular-nums">
                  {violationCount}
                </span>
              )}
            </button>
          )
        })}
      </div>
      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${panel}`}
        tabIndex={0}
        className={cn('flex-1 overflow-auto p-space-md', focusRingClass)}
      >
        {panel === 'props' && (
          <PropsPanel
            args={story.args}
            initialArgs={story.initialArgs}
            argTypes={story.argTypes}
            onChange={story.updateArgs}
            onReset={story.resetArgs}
            fields={story.parameters.fields}
          />
        )}
        {panel === 'actions' && (
          <ActionsPanel
            entries={entries}
            available={actionNames}
            onClear={onClearEntries}
          />
        )}
        {panel === 'accessibility' && (
          <AccessibilityPanel
            status={accessibility.status}
            report={accessibility.report}
            error={accessibility.error}
            onRerun={accessibility.rerun}
          />
        )}
        {panel === 'code' && <CodePanel code={code} />}
      </div>
    </>
  )
}
