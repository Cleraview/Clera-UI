import React from 'react'
import { FiCode, FiSliders, FiZap } from 'react-icons/fi'
import { MdOutlineAccessibilityNew } from 'react-icons/md'
import {
  RiFullscreenExitLine,
  RiFullscreenLine,
  RiLayoutRightLine,
} from 'react-icons/ri'
import { Toolbar } from '@ui/components/toolbar'
import {
  PANEL_TABS,
  type PanelTab,
} from '@/blocks/playground/_utils/playgroundOptions'

const PANEL_ICONS: Record<PanelTab, React.ReactNode> = {
  props: <FiSliders />,
  actions: <FiZap />,
  accessibility: <MdOutlineAccessibilityNew />,
  code: <FiCode />,
}

const countBadge =
  'ml-1 rounded-full px-1.5 text-ds-label-xs text-ds-inverse tabular-nums'

export interface PlaygroundHeaderProps {
  name: string
  panel: PanelTab | null
  onTogglePanel: (panel: PanelTab) => void
  onToggleDock: () => void
  entryCount: number
  violationCount: number
  isFullscreen: boolean
  onToggleFullscreen: () => void
  fullscreenButtonRef?: React.Ref<HTMLButtonElement>
}

export const PlaygroundHeader: React.FC<PlaygroundHeaderProps> = ({
  name,
  panel,
  onTogglePanel,
  onToggleDock,
  entryCount,
  violationCount,
  isFullscreen,
  onToggleFullscreen,
  fullscreenButtonRef,
}) => (
  <div className="flex flex-wrap items-center justify-between gap-space-sm border-b border-ds-default bg-ds-elevation-surface-sunken px-space-sm py-space-xs">
    <span className="px-space-xs text-ds-label-md font-semibold text-ds-default">
      {name}
    </span>
    <Toolbar aria-label="Playground tools" variant="plain" size="sm">
      {PANEL_TABS.map(tab => (
        <Toolbar.Toggle
          key={tab.id}
          icon={PANEL_ICONS[tab.id]}
          pressed={panel === tab.id}
          onPressedChange={() => onTogglePanel(tab.id)}
        >
          {tab.label}
          {tab.id === 'actions' && entryCount > 0 && (
            <span
              aria-label={`${entryCount} events`}
              className={`${countBadge} bg-ds-primary-bold`}
            >
              {entryCount}
            </span>
          )}
          {tab.id === 'accessibility' && violationCount > 0 && (
            <span
              aria-label={`${violationCount} ${violationCount === 1 ? 'violation' : 'violations'}`}
              className={`${countBadge} bg-ds-destructive-bold`}
            >
              {violationCount}
            </span>
          )}
        </Toolbar.Toggle>
      ))}
      <Toolbar.Separator />
      {isFullscreen && (
        <Toolbar.Toggle
          icon={<RiLayoutRightLine />}
          label="Show panel"
          shortcut="\"
          pressed={panel !== null}
          onPressedChange={onToggleDock}
        />
      )}
      <Toolbar.Button
        ref={fullscreenButtonRef}
        icon={isFullscreen ? <RiFullscreenExitLine /> : <RiFullscreenLine />}
        label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
        shortcut="F"
        onClick={onToggleFullscreen}
      />
    </Toolbar>
  </div>
)
