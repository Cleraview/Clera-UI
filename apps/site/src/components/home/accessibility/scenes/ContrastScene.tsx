'use client'

import { useEffect, useState } from 'react'
import type React from 'react'
import { FiCheck, FiMoon, FiSun } from 'react-icons/fi'
import { AnimatedNumber } from '@clera/ui'
import { cn } from '@clera/ui/utils'
import { DemoCursor } from '~/components/home/canvas/DemoCursor'
import { useScene } from '~/components/home/scene/_hooks/useScene'
import type {
  SceneProps,
  SceneScript,
} from '~/components/home/scene/_hooks/useScene'
import { measureContrast } from '~/utils/color/contrast'
import { SignupForm } from './SignupForm'

interface ContrastState {
  light: boolean
}

const INITIAL: ContrastState = { light: false }
const FINAL: ContrastState = { light: true }

const SCRIPT: SceneScript<ContrastState> = async ({
  update,
  moveTo,
  click,
  dwell,
}) => {
  await dwell(1600)
  await moveTo('theme')
  await dwell(300)
  await click()
  update({ light: true })
  await dwell(3200)
}

const REWIND: SceneScript<ContrastState> = async ({
  update,
  moveTo,
  click,
  dwell,
}) => {
  await moveTo('theme')
  await dwell(300)
  await click()
  update({ light: false })
  await dwell(1600)
}

const FORM = {
  name: 'Ada Lovelace',
  email: 'ada@clera.dev',
  updates: true,
}

const ThemeToggle: React.FC<{ light: boolean }> = ({ light }) => (
  <span
    data-demo-target="theme"
    className="ml-auto flex size-7 items-center justify-center rounded-full border border-ds-default text-ds-subtle"
  >
    {light ? <FiSun className="size-3.5" /> : <FiMoon className="size-3.5" />}
  </span>
)

const Check: React.FC<{ label: string; pass: boolean }> = ({ label, pass }) => (
  <span
    className={cn(
      'flex items-center gap-1 rounded-full px-space-sm py-0.5 text-ds-label-sm font-semibold',
      pass
        ? 'bg-ds-success-bold text-ds-inverse'
        : 'bg-ds-destructive-bold text-ds-inverse'
    )}
  >
    {pass ? <FiCheck className="size-3" strokeWidth={3} /> : null}
    {label}
  </span>
)

export const ContrastScene: React.FC<SceneProps> = ({ running }) => {
  const { stage, refs, state } = useScene(
    INITIAL,
    FINAL,
    SCRIPT,
    running,
    REWIND
  )
  const [ratios, setRatios] = useState({ light: 0, dark: 0 })

  useEffect(() => {
    const root = stage.current
    if (!root) return
    const measure = (theme: 'light' | 'dark') => {
      const view = root.querySelector(`[data-contrast-view="${theme}"]`)
      const text = view?.querySelector('[data-contrast-text]')
      return view && text ? Math.round(measureContrast(text, view) * 10) : 0
    }
    setRatios({ light: measure('light'), dark: measure('dark') })
  }, [stage])

  const ratio = state.light ? ratios.light : ratios.dark

  return (
    <div ref={stage} className="@container absolute inset-0">
      <div className="absolute inset-x-space-lg top-space-lg flex flex-col gap-space-sm rounded-xl border border-ds-default bg-ds-elevation-surface p-space-md text-ds-default shadow-ds-elevation-overlay @min-[40rem]:inset-x-auto @min-[40rem]:top-1/2 @min-[40rem]:left-space-xl @min-[40rem]:w-52 @min-[40rem]:-translate-y-1/2">
        <span className="text-ds-label-sm text-ds-subtle">
          Text contrast, {state.light ? 'light' : 'dark'} theme
        </span>
        <span className="flex items-baseline gap-1 text-[2rem] leading-none font-extrabold tracking-tight tabular-nums">
          <AnimatedNumber
            value={ratio}
            format={value => (value / 10).toFixed(1)}
          />
          <span className="text-ds-heading-md text-ds-subtle">: 1</span>
        </span>
        <span className="flex gap-space-xs">
          <Check label="AA" pass={ratio >= 45} />
          <Check label="AAA" pass={ratio >= 70} />
        </span>
      </div>
      <div className="absolute inset-x-space-lg bottom-space-lg @min-[40rem]:top-1/2 @min-[40rem]:right-space-xl @min-[40rem]:bottom-auto @min-[40rem]:left-auto @min-[40rem]:w-[21rem] @min-[40rem]:-translate-y-1/2">
        <SignupForm
          {...FORM}
          theme="dark"
          bar={<ThemeToggle light={false} />}
          className="relative"
          view="dark"
        />
        <SignupForm
          {...FORM}
          theme="light"
          bar={<ThemeToggle light />}
          className="inset-0 transition-[clip-path] duration-900 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
          style={{
            clipPath: state.light
              ? 'circle(150% at 92% 4%)'
              : 'circle(0% at 92% 4%)',
          }}
          view="light"
        />
      </div>
      <DemoCursor refs={refs} name="You" />
    </div>
  )
}
