'use client'

import type React from 'react'
import { FiMoon, FiSettings, FiSun } from 'react-icons/fi'
import { Badge, Switch } from '@clera/ui'
import { cn } from '@clera/ui/utils'
import { DemoCursor } from '~/components/home/canvas/DemoCursor'
import { AppSidebar, WINDOW, WindowBar } from '~/components/home/scene/chrome'
import { useScene } from '~/components/home/scene/_hooks/useScene'
import type {
  SceneProps,
  SceneScript,
} from '~/components/home/scene/_hooks/useScene'

const ACCENT = {
  '--background-color-ds-primary-bold':
    'var(--background-color-ds-success-bold)',
  '--background-color-ds-primary': 'var(--background-color-ds-success)',
  '--text-color-ds-primary': 'var(--text-color-ds-success)',
} as React.CSSProperties

const TOKENS = [
  { name: 'primary', swatch: 'bg-ds-primary-bold' },
  { name: 'success', swatch: 'bg-ds-success-bold' },
  { name: 'warning', swatch: 'bg-ds-warning-bold' },
]

interface ThemeState {
  dark: boolean
  accent: boolean
  digest: boolean
  saved: boolean
}

const INITIAL: ThemeState = {
  dark: false,
  accent: false,
  digest: false,
  saved: false,
}

const FINAL: ThemeState = {
  dark: true,
  accent: true,
  digest: true,
  saved: true,
}

const SCRIPT: SceneScript<ThemeState> = async ({
  update,
  moveTo,
  click,
  dwell,
}) => {
  await dwell(1200)
  await moveTo('theme')
  await dwell(300)
  await click()
  update({ dark: true })
  await dwell(2000)
  await moveTo('digest')
  await dwell(300)
  await click()
  update({ digest: true })
  await dwell(600)
  update({ saved: true })
  await dwell(1600)
  await moveTo('accent')
  await dwell(300)
  await click()
  update({ accent: true })
  await dwell(2000)
  await moveTo('theme')
  await dwell(300)
  await click()
  update({ dark: false })
  await dwell(2600)
}

const REWIND: SceneScript<ThemeState> = async ({
  update,
  moveTo,
  click,
  dwell,
}) => {
  await moveTo('accent-reset')
  await dwell(300)
  await click()
  update({ accent: false })
  await dwell(900)
  await moveTo('digest')
  await dwell(300)
  await click()
  update({ digest: false, saved: false })
  await dwell(700)
}

const AppView: React.FC<{
  theme: 'light' | 'dark'
  state: ThemeState
  className?: string
  style?: React.CSSProperties
}> = ({ theme, state, className, style }) => (
  <div
    data-theme={theme}
    style={state.accent ? { ...ACCENT, ...style } : style}
    className={cn(
      'absolute inset-0 flex bg-ds-elevation-surface text-ds-default',
      className
    )}
  >
    <AppSidebar active={3} />
    <div className="flex min-w-0 flex-1 flex-col">
      <div className="flex items-center justify-between gap-space-md border-b border-ds-default px-space-md py-space-sm sm:px-space-lg">
        <p className="text-ds-heading-md">Settings</p>
        <span
          data-demo-target="theme"
          className="flex size-8 items-center justify-center rounded-full border border-ds-default text-ds-subtle sm:mr-10"
        >
          {theme === 'light' ? (
            <FiSun className="size-4" />
          ) : (
            <FiMoon className="size-4" />
          )}
        </span>
      </div>
      <div className="flex flex-col gap-space-sm p-space-md sm:gap-space-lg sm:p-space-lg">
        <div className="flex items-center justify-between gap-space-md sm:pr-10">
          <p className="text-ds-heading-sm">Notifications</p>
          {state.saved && (
            <Badge
              variant="success"
              size="sm"
              rounded="full"
              className="motion-safe:animate-ds-pop-in"
            >
              Saved
            </Badge>
          )}
        </div>
        <div className="flex flex-col gap-space-md">
          <div className="max-sm:hidden">
            <Switch label="Product updates" checked />
          </div>
          <div data-demo-target="digest" className="w-fit">
            <Switch label="Weekly digest" checked={state.digest} />
          </div>
          <div className="max-sm:hidden">
            <Switch label="Mentions" checked />
          </div>
        </div>
        <div className="flex flex-col items-start gap-space-xs sm:flex-row sm:flex-wrap sm:items-center">
          <span className="text-ds-label-sm text-ds-subtle sm:mr-space-xs">
            Accent
          </span>
          {TOKENS.map(token => (
            <span
              key={token.name}
              data-demo-target={
                token.name === 'success'
                  ? 'accent'
                  : token.name === 'primary'
                    ? 'accent-reset'
                    : undefined
              }
              className={cn(
                'flex items-center gap-space-xs rounded-full border px-space-sm py-1 font-(family-name:--font-code) text-ds-label-sm transition-colors',
                state.accent && token.name === 'success'
                  ? 'border-ds-success bg-ds-success text-ds-success'
                  : 'border-ds-default text-ds-subtle'
              )}
            >
              <span className={cn('size-2.5 rounded-full', token.swatch)} />
              {token.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>
)

export const ThemeScene: React.FC<SceneProps> = ({ running }) => {
  const { stage, refs, state } = useScene(
    INITIAL,
    FINAL,
    SCRIPT,
    running,
    REWIND
  )

  return (
    <div ref={stage} className="absolute inset-0">
      <div
        className={cn(
          WINDOW,
          'top-14 right-[5%] -bottom-10 left-[5%] sm:-right-10 sm:left-[8%]'
        )}
      >
        <WindowBar title="Settings" icon={FiSettings} />
        <div className="relative flex-1">
          <AppView theme="light" state={state} />
          <AppView
            theme="dark"
            state={state}
            className="transition-[clip-path] duration-900 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
            style={{
              clipPath: state.dark
                ? 'circle(150% at 88% 6%)'
                : 'circle(0% at 88% 6%)',
            }}
          />
        </div>
      </div>
      <DemoCursor refs={refs} name="You" />
    </div>
  )
}
