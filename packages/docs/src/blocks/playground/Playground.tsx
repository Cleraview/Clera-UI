import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Drawer } from '@ui/components/drawer'
import { useTheme } from '@ui/theme'
import { PlaygroundHeader } from '@/blocks/playground/PlaygroundHeader'
import { PlaygroundPanels } from './panels'
import { PlaygroundStage } from './stage'
import { buildPlaygroundCode, isActionArg } from '@/utils/playground/playground'
import { useDocTabActive } from '@/contexts/doc-tabs/DocTabActiveContext'
import { usePlaygroundPreviewUrl } from '@/contexts/playground-preview/PlaygroundPreviewContext'
import {
  PLAYGROUND_EVENT,
  PLAYGROUND_FULLSCREEN_EVENT,
  usePlaygroundStory,
} from '@/blocks/playground/_hooks/usePlaygroundStory'
import { useAccessibilityCheck } from '@/blocks/playground/_hooks/useAccessibilityCheck'
import { usePlaygroundActions } from '@/blocks/playground/_hooks/usePlaygroundActions'
import { usePlaygroundShortcuts } from '@/blocks/playground/_hooks/usePlaygroundShortcuts'
import { usePreviewSettings } from '@/blocks/playground/_hooks/usePreviewSettings'
import { usePreviewFrame } from '@/blocks/playground/_hooks/usePreviewFrame'
import { useClassStyles } from '@/blocks/playground/_hooks/useClassStyles'
import { useFullscreenShell } from '@/blocks/playground/_hooks/useFullscreenShell'
import { prefersDark } from '@/blocks/playground/_utils/prefersDark'
import {
  DEFAULT_PLAYGROUND_HEIGHT,
  DRAWER_GUTTER,
  PLAYGROUND_DRAWER_WIDTH,
  PLAYGROUND_PANEL_WIDTH,
  type PanelTab,
} from '@/blocks/playground/_utils/playgroundOptions'
import type { PlaygroundActionCode } from '@/utils/playground/playground'
import type { PlaygroundStoryExport } from '@/blocks/playground/types'

export interface PlaygroundProps {
  of: PlaygroundStoryExport
  height?: number
}

export const Playground: React.FC<PlaygroundProps> = ({
  of,
  height = DEFAULT_PLAYGROUND_HEIGHT,
}) => {
  const { theme } = useTheme()
  const tabActive = useDocTabActive()
  const story = usePlaygroundStory(of)
  const { channel, args, argTypes, parameters, name, fill } = story
  const previewUrlOf = usePlaygroundPreviewUrl()
  const previewUrl = previewUrlOf ? previewUrlOf(story.id) : null
  const { settings, updateSettings } = usePreviewSettings()

  const [revision, setRevision] = useState(0)
  const [panel, setPanel] = useState<PanelTab | null>(null)
  const [restoreLabel, setRestoreLabel] = useState<string | null>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const frameRef = useRef<HTMLDivElement>(null)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const shellRef = useRef<HTMLDivElement>(null)
  const lastPanel = useRef<PanelTab>('props')
  const fullscreenButtonRef = useRef<HTMLButtonElement>(null)

  const activeTheme = settings.theme ?? theme
  const isDark =
    activeTheme === 'system' ? prefersDark() : activeTheme === 'dark'
  const scopedTheme =
    settings.theme === null ? undefined : isDark ? 'dark' : 'light'

  const reload = useCallback(() => {
    setRestoreLabel(null)
    setRevision(value => value + 1)
  }, [])

  const { entries, clearEntries } = usePlaygroundActions({
    story,
    reload,
    restore: setRestoreLabel,
  })

  const appearance = useMemo(
    () => ({
      theme: isDark ? ('dark' as const) : ('light' as const),
      direction: settings.direction,
      background: settings.background,
      outlines: settings.outlines,
    }),
    [isDark, settings.direction, settings.background, settings.outlines]
  )
  const frame = usePreviewFrame(iframeRef, {
    isEnabled: previewUrl !== null,
    frameKey: revision,
    args,
    appearance,
    channel,
    onArgs: story.updateArgs,
  })
  useClassStyles({ args, iframeRef, frameReadyCount: frame.readyCount })

  const [previewChanges, setPreviewChanges] = useState(0)
  useEffect(() => {
    setPreviewChanges(value => value + 1)
  }, [args, scopedTheme, isDark, revision, settings, frame.readyCount])
  const accessibility = useAccessibilityCheck(
    previewUrl === null ? frameRef : frame.runCheck,
    tabActive,
    previewChanges
  )
  const violationCount = accessibility.report?.violations.length ?? 0

  const actionNames = useMemo(
    () =>
      Object.entries(argTypes)
        .filter(([key, argType]) => isActionArg(key, argType))
        .map(([key]) => key),
    [argTypes]
  )

  const code = useMemo(() => {
    const actions: Record<string, PlaygroundActionCode | undefined> = {}
    Object.entries(parameters.actions ?? {}).forEach(([key, config]) => {
      actions[key] = config.code
    })
    return buildPlaygroundCode({
      component: name,
      args,
      argTypes,
      code: parameters.code,
      actions,
    })
  }, [name, args, argTypes, parameters])

  useEffect(() => {
    if (!tabActive) return
    channel.emit(PLAYGROUND_EVENT, { active: true })
    return () => channel.emit(PLAYGROUND_EVENT, { active: false })
  }, [channel, tabActive])

  useEffect(() => {
    if (!isFullscreen) return
    channel.emit(PLAYGROUND_FULLSCREEN_EVENT, { isFullscreen: true })
    return () =>
      channel.emit(PLAYGROUND_FULLSCREEN_EVENT, { isFullscreen: false })
  }, [channel, isFullscreen])

  useEffect(() => {
    if (panel) lastPanel.current = panel
  }, [panel])

  useEffect(() => {
    setPanel(tabActive ? lastPanel.current : null)
    if (!tabActive) setIsFullscreen(false)
  }, [tabActive])

  const togglePanel = (tab: PanelTab) =>
    setPanel(current => (current === tab ? null : tab))

  const toggleDock = () =>
    setPanel(current => (current ? null : lastPanel.current))

  const toggleFullscreen = () => {
    setIsFullscreen(current => !current)
    setPanel(current => current ?? lastPanel.current)
  }

  const handleShellKeyDown = useFullscreenShell(shellRef, {
    isFullscreen,
    onExit: () => setIsFullscreen(false),
    returnFocusRef: fullscreenButtonRef,
  })

  const handleShortcut = usePlaygroundShortcuts({
    fullscreen: toggleFullscreen,
    panel: toggleDock,
    measure: () => updateSettings({ isMeasuring: !settings.isMeasuring }),
    rulers: () => updateSettings({ showRulers: !settings.showRulers }),
  })

  const header = (
    <PlaygroundHeader
      name={name}
      panel={panel}
      onTogglePanel={togglePanel}
      onToggleDock={toggleDock}
      entryCount={entries.length}
      violationCount={violationCount}
      isFullscreen={isFullscreen}
      onToggleFullscreen={toggleFullscreen}
      fullscreenButtonRef={fullscreenButtonRef}
    />
  )

  const stage = (
    <PlaygroundStage
      of={of}
      name={name}
      frameRef={frameRef}
      iframeRef={iframeRef}
      previewUrl={previewUrl}
      frameReadyCount={frame.readyCount}
      height={height}
      fill={fill}
      isFullscreen={isFullscreen}
      settings={settings}
      onSettingsChange={updateSettings}
      activeTheme={activeTheme}
      isDark={isDark}
      scopedTheme={scopedTheme}
      revision={revision}
      restoreLabel={restoreLabel}
      onReload={reload}
      changeCount={previewChanges}
    />
  )

  const panels = panel && (
    <PlaygroundPanels
      panel={panel}
      onPanelChange={setPanel}
      story={story}
      entries={entries}
      actionNames={actionNames}
      onClearEntries={clearEntries}
      accessibility={accessibility}
      code={code}
    />
  )

  const isDrawerOpen = panel !== null && !isFullscreen

  return (
    <div
      data-playground=""
      onKeyDown={handleShortcut}
      className="sb-unstyled my-space-md transition-[margin] duration-300"
      style={{
        marginRight: isDrawerOpen ? PLAYGROUND_DRAWER_WIDTH - DRAWER_GUTTER : 0,
      }}
    >
      {isFullscreen && (
        <p
          className="flex items-center justify-center rounded-lg border border-ds-default bg-ds-elevation-surface-sunken text-ds-body-md text-ds-subtle"
          style={{ height }}
        >
          The preview is open in fullscreen.
        </p>
      )}
      <div
        ref={shellRef}
        role={isFullscreen ? 'dialog' : undefined}
        aria-modal={isFullscreen ? true : undefined}
        aria-label={isFullscreen ? `${name} playground, fullscreen` : undefined}
        onKeyDown={handleShellKeyDown}
        className={
          isFullscreen
            ? 'fixed inset-0 z-[9990] flex flex-col bg-ds-elevation-surface'
            : 'overflow-hidden rounded-lg border border-ds-default'
        }
      >
        {header}
        <div className={isFullscreen ? 'flex min-h-0 flex-1' : undefined}>
          {stage}
          {isFullscreen && panels && (
            <aside
              aria-label={`${name} panels`}
              className="flex shrink-0 flex-col border-l border-ds-default bg-ds-elevation-surface"
              style={{ width: PLAYGROUND_PANEL_WIDTH }}
            >
              {panels}
            </aside>
          )}
        </div>
      </div>

      <Drawer
        open={isDrawerOpen}
        onClose={() => setPanel(null)}
        position="right"
        size={PLAYGROUND_DRAWER_WIDTH}
        modal={false}
        title={`${name} playground`}
      >
        {!isFullscreen && panels}
      </Drawer>
    </div>
  )
}

Playground.displayName = 'Playground'
