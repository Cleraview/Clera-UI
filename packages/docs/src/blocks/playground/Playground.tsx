import React, { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Story } from '@storybook/addon-docs/blocks'
import {
  FiCode,
  FiMaximize,
  FiMinus,
  FiMonitor,
  FiMoon,
  FiPlus,
  FiRefreshCw,
  FiSliders,
  FiSmartphone,
  FiSun,
  FiTablet,
  FiZap,
} from 'react-icons/fi'
import { MdOutlineAccessibilityNew } from 'react-icons/md'
import { RiContrastLine } from 'react-icons/ri'
import { Button } from '@ui/components/button'
import { Drawer } from '@ui/components/drawer'
import { Dropdown } from '@ui/components/dropdown-menu'
import { Tooltip } from '@ui/components/tooltip'
import { useTheme } from '@ui/theme'
import { cn } from '@ui/utils/tailwind'
import {
  buildPlaygroundCode,
  isActionArg,
  summarizePayload,
} from '@/utils/playground/playground'
import { useDocTabActive } from '@/contexts/doc-tabs/DocTabActiveContext'
import { activeItemClass, focusRingClass } from '../layout'
import { AccessibilityPanel } from './AccessibilityPanel'
import { ActionsPanel } from './ActionsPanel'
import { CodePanel } from './CodePanel'
import { PropsPanel } from './PropsPanel'
import type { PlaygroundActionCode } from '@/utils/playground/playground'
import type { PlaygroundActionEntry, PlaygroundStoryExport } from './types'
import {
  PLAYGROUND_EVENT,
  STORY_EVENTS,
  usePlaygroundStory,
} from '@/blocks/playground/_hooks/usePlaygroundStory'
import { useAccessibilityCheck } from '@/blocks/playground/_hooks/useAccessibilityCheck'

export interface PlaygroundViewport {
  id: string
  label: string
  width?: number
  icon: React.ReactNode
}

export const PLAYGROUND_VIEWPORTS: PlaygroundViewport[] = [
  { id: 'fill', label: 'Fill', icon: <FiMaximize className="size-4" /> },
  {
    id: 'desktop',
    label: 'Desktop 1280px',
    width: 1280,
    icon: <FiMonitor className="size-4" />,
  },
  {
    id: 'tablet',
    label: 'Tablet 768px',
    width: 768,
    icon: <FiTablet className="size-4" />,
  },
  {
    id: 'mobile',
    label: 'Mobile 375px',
    width: 375,
    icon: <FiSmartphone className="size-4" />,
  },
]

const LABEL_TEXT = '[&>*]:text-label-sm!'

export const ZOOM_STEPS = [0.5, 0.75, 1, 1.25, 1.5, 2]

export const PLAYGROUND_DRAWER_WIDTH = 520

const DRAWER_GUTTER = 16

export const ACTION_MERGE_MS = 500

type PreviewTheme = 'light' | 'dark' | 'system'
type PanelTab = 'props' | 'actions' | 'accessibility' | 'code'

const THEMES: { value: PreviewTheme; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
]

const PANEL_TABS: { id: PanelTab; label: string }[] = [
  { id: 'props', label: 'Props' },
  { id: 'actions', label: 'Actions' },
  { id: 'accessibility', label: 'Accessibility' },
  { id: 'code', label: 'Code' },
]

export interface PlaygroundProps {
  of: PlaygroundStoryExport
  height?: number
}

const ToolButton = ({
  label,
  active,
  disabled,
  onClick,
  children,
}: {
  label: string
  active?: boolean
  disabled?: boolean
  onClick: () => void
  children: React.ReactNode
}) => (
  <Tooltip content={label} side="bottom">
    <Button
      type="button"
      variant="ghost"
      size="sm"
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      icon={children}
      className={cn(active && activeItemClass)}
    />
  </Tooltip>
)

const Divider = () => (
  <span
    aria-hidden
    className="mx-space-xs h-4 w-px bg-(--border-color-ds-default)"
  />
)

const prefersDark = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-color-scheme: dark)').matches

export const Playground: React.FC<PlaygroundProps> = ({ of, height = 360 }) => {
  const { theme } = useTheme()
  const tabActive = useDocTabActive()
  const {
    channel,
    args,
    initialArgs,
    argTypes,
    parameters,
    name,
    fill,
    updateArgs,
    resetArgs,
  } = usePlaygroundStory(of)

  const [viewport, setViewport] = useState('fill')
  const [zoomIndex, setZoomIndex] = useState(ZOOM_STEPS.indexOf(1))
  const [previewTheme, setPreviewTheme] = useState<PreviewTheme | null>(null)
  const [revision, setRevision] = useState(0)
  const [panel, setPanel] = useState<PanelTab | null>(null)
  const [entries, setEntries] = useState<PlaygroundActionEntry[]>([])
  const [restoreLabel, setRestoreLabel] = useState<string | null>(null)
  const counter = useRef(0)
  const seen = useRef(new Map<string, number>())

  const frameRef = useRef<HTMLDivElement>(null)

  const zoom = ZOOM_STEPS[zoomIndex]
  const width = PLAYGROUND_VIEWPORTS.find(item => item.id === viewport)?.width
  const activeTheme = previewTheme ?? theme
  const dark = activeTheme === 'system' ? prefersDark() : activeTheme === 'dark'
  const scopedTheme =
    previewTheme === null ? undefined : dark ? 'dark' : 'light'

  const [previewChanges, setPreviewChanges] = useState(0)
  useEffect(() => {
    setPreviewChanges(value => value + 1)
  }, [args, scopedTheme, dark, revision, width])
  const accessibility = useAccessibilityCheck(
    frameRef,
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

  const reload = () => {
    setRestoreLabel(null)
    setRevision(value => value + 1)
  }

  const latest = useRef({ args, parameters, argTypes, updateArgs })
  useEffect(() => {
    latest.current = { args, parameters, argTypes, updateArgs }
  }, [args, parameters, argTypes, updateArgs])

  useEffect(() => {
    if (!tabActive) return
    channel.emit(PLAYGROUND_EVENT, { active: true })
    return () => channel.emit(PLAYGROUND_EVENT, { active: false })
  }, [channel, tabActive])

  const lastPanel = useRef<PanelTab>('props')
  useEffect(() => {
    if (panel) lastPanel.current = panel
  }, [panel])

  useEffect(() => {
    setPanel(tabActive ? lastPanel.current : null)
  }, [tabActive])

  useEffect(() => {
    const onAction = (event: {
      id?: string
      data?: { name?: string; args?: unknown }
    }) => {
      const {
        args: current,
        parameters: config,
        argTypes: types,
      } = latest.current
      const actionName = event.data?.name ?? 'action'
      const key =
        Object.entries(types).find(
          ([, argType]) => argType.action === actionName
        )?.[0] ?? actionName
      const value = event.data?.args
      const payload =
        value === undefined ? [] : Array.isArray(value) ? value : [value]
      const now = Date.now()
      const last = seen.current.get(key)
      seen.current.set(key, now)
      if (last !== undefined && now - last < ACTION_MERGE_MS) return
      counter.current += 1
      setEntries(list => [
        {
          id: `${event.id ?? key}-${counter.current}`,
          name: key,
          time: new Date(),
          summary: summarizePayload(payload),
        },
        ...list,
      ])
      config.actions?.[key]?.run?.({
        args: current,
        payload,
        value,
        updateArgs: latest.current.updateArgs,
        reload,
        restore: setRestoreLabel,
      })
    }
    channel.on(STORY_EVENTS.action, onAction)
    return () => channel.off(STORY_EVENTS.action, onAction)
  }, [channel])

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

  const baseId = useId()
  const tabListRef = useRef<HTMLDivElement>(null)

  const onTabKeyDown = (event: React.KeyboardEvent, index: number) => {
    const last = PANEL_TABS.length - 1
    const keys: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }
    const next = keys[event.key]
    if (next === undefined) return
    event.preventDefault()
    setPanel(PANEL_TABS[next].id)
    tabListRef.current
      ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
      [next]?.focus()
  }

  const togglePanel = (tab: PanelTab) =>
    setPanel(current => (current === tab ? null : tab))

  const themeItems = [
    { type: 'label' as const, label: 'Preview theme' },
    ...THEMES.map(item => ({
      type: 'radio' as const,
      label: item.label,
      value: item.value,
      checked: activeTheme === item.value,
    })),
  ]

  return (
    <div
      data-playground=""
      className="sb-unstyled my-space-md transition-[margin] duration-300"
      style={{
        marginRight: panel ? PLAYGROUND_DRAWER_WIDTH - DRAWER_GUTTER : 0,
      }}
    >
      <div className="overflow-hidden rounded-lg border border-ds-default">
        <div
          role="toolbar"
          aria-label="Playground tools"
          className="flex flex-wrap items-center justify-between gap-space-sm border-b border-ds-default bg-ds-elevation-surface-sunken px-space-sm py-space-xs"
        >
          <div className="flex items-center gap-0.5">
            {PLAYGROUND_VIEWPORTS.map(item => (
              <ToolButton
                key={item.id}
                label={item.label}
                active={viewport === item.id}
                onClick={() => setViewport(item.id)}
              >
                {item.icon}
              </ToolButton>
            ))}
            {width && (
              <span className="ml-space-xs text-label-sm! text-ds-subtle tabular-nums">
                {width}px
              </span>
            )}
            <Divider />
            <ToolButton
              label="Zoom out"
              disabled={zoomIndex === 0}
              onClick={() => setZoomIndex(index => Math.max(0, index - 1))}
            >
              <FiMinus className="size-4" />
            </ToolButton>
            <button
              type="button"
              aria-label={`${Math.round(zoom * 100)}% zoom, reset to 100%`}
              onClick={() => setZoomIndex(ZOOM_STEPS.indexOf(1))}
              className={cn(
                'min-h-6 min-w-12 cursor-pointer rounded px-space-xs text-label-sm! text-ds-default tabular-nums hover:bg-ds-neutral-hovered',
                focusRingClass
              )}
            >
              {Math.round(zoom * 100)}%
            </button>
            <ToolButton
              label="Zoom in"
              disabled={zoomIndex === ZOOM_STEPS.length - 1}
              onClick={() =>
                setZoomIndex(index =>
                  Math.min(ZOOM_STEPS.length - 1, index + 1)
                )
              }
            >
              <FiPlus className="size-4" />
            </ToolButton>
            <Divider />
            <Dropdown
              align="start"
              items={themeItems}
              onSelect={value => setPreviewTheme(value as PreviewTheme)}
              trigger={
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-label="Preview theme"
                  icon={
                    activeTheme === 'system' ? (
                      <RiContrastLine className="size-4" />
                    ) : dark ? (
                      <FiMoon className="size-4" />
                    ) : (
                      <FiSun className="size-4" />
                    )
                  }
                />
              }
            />
            <ToolButton label="Reload" onClick={reload}>
              <FiRefreshCw className="size-4" />
            </ToolButton>
          </div>

          <div className="flex items-center gap-0.5">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              innerClassName={LABEL_TEXT}
              icon={<FiSliders className="size-4" />}
              aria-pressed={panel === 'props'}
              onClick={() => togglePanel('props')}
              className={cn(panel === 'props' && activeItemClass)}
            >
              Props
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              innerClassName={LABEL_TEXT}
              icon={<FiZap className="size-4" />}
              aria-pressed={panel === 'actions'}
              onClick={() => togglePanel('actions')}
              className={cn(panel === 'actions' && activeItemClass)}
            >
              Actions
              {entries.length > 0 && (
                <span
                  aria-label={`${entries.length} events`}
                  className="ml-1.5 rounded-full bg-ds-primary-bold px-1.5 text-label-xs! text-ds-inverse tabular-nums"
                >
                  {entries.length}
                </span>
              )}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              innerClassName={LABEL_TEXT}
              icon={<MdOutlineAccessibilityNew className="size-4" />}
              aria-pressed={panel === 'accessibility'}
              onClick={() => togglePanel('accessibility')}
              className={cn(panel === 'accessibility' && activeItemClass)}
            >
              Accessibility
              {violationCount > 0 && (
                <span
                  aria-label={`${violationCount} ${violationCount === 1 ? 'violation' : 'violations'}`}
                  className="ml-1.5 rounded-full bg-ds-destructive-bold px-1.5 text-label-xs! text-ds-inverse tabular-nums"
                >
                  {violationCount}
                </span>
              )}
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              innerClassName={LABEL_TEXT}
              icon={<FiCode className="size-4" />}
              aria-pressed={panel === 'code'}
              onClick={() => togglePanel('code')}
            >
              Code
            </Button>
          </div>
        </div>

        <div
          data-testid="playground-stage"
          className="overflow-auto bg-ds-elevation-surface-sunken p-space-md"
          style={fill ? { minHeight: height } : { height }}
        >
          <div
            ref={frameRef}
            data-theme={scopedTheme}
            data-testid="playground-frame"
            className={cn(
              'relative mx-auto! flex min-h-full items-center justify-center bg-ds-elevation-surface p-space-md text-ds-default transition-[width]',
              width && 'rounded-md border border-ds-default'
            )}
            style={{ width: width ?? '100%', zoom }}
          >
            <div
              key={revision}
              className={cn(
                'w-full [&_.docs-story]:bg-transparent!',
                fill
                  ? '[&_.sb-story>div]:w-full'
                  : '[&_.sb-story>div]:flex [&_.sb-story>div]:flex-col [&_.sb-story>div]:items-center [&_.sb-story>div>.w-full]:w-fit [&_.sb-story>div>.w-full]:max-w-full'
              )}
            >
              <Story of={of} />
            </div>
            {restoreLabel && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Button
                  type="button"
                  variant="outlinePrimary"
                  innerClassName={LABEL_TEXT}
                  onClick={reload}
                >
                  {restoreLabel}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Drawer
        open={panel !== null}
        onClose={() => setPanel(null)}
        position="right"
        size={PLAYGROUND_DRAWER_WIDTH}
        modal={false}
        title={`${name} playground`}
      >
        <div
          ref={tabListRef}
          role="tablist"
          aria-label="Playground panels"
          className="flex gap-space-lg border-b border-ds-default px-space-md"
        >
          {PANEL_TABS.map((tab, index) => {
            const selected = panel === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`${baseId}-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setPanel(tab.id)}
                onKeyDown={event => onTabKeyDown(event, index)}
                className={cn(
                  '-mb-px min-h-6 cursor-pointer rounded-t-sm border-b-2 border-transparent py-space-sm text-label-md font-semibold text-ds-subtle transition-colors hover:text-ds-default',
                  focusRingClass,
                  selected && 'border-ds-selected text-ds-accent-violet'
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
          aria-labelledby={panel ? `${baseId}-tab-${panel}` : undefined}
          tabIndex={0}
          className={cn('flex-1 overflow-auto p-space-md', focusRingClass)}
        >
          {panel === 'props' && (
            <PropsPanel
              args={args}
              initialArgs={initialArgs}
              argTypes={argTypes}
              onChange={updateArgs}
              onReset={resetArgs}
              fields={parameters.fields}
            />
          )}
          {panel === 'actions' && (
            <ActionsPanel
              entries={entries}
              available={actionNames}
              onClear={() => setEntries([])}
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
      </Drawer>
    </div>
  )
}

Playground.displayName = 'Playground'
