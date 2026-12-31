'use client'

import type React from 'react'
import { cn } from '@clera/ui/utils'
import { useScene } from '~/components/home/scene/_hooks/useScene'
import type {
  SceneProps,
  SceneScript,
} from '~/components/home/scene/_hooks/useScene'
import type { FormTarget } from './SignupForm'
import { SignupForm } from './SignupForm'

type Key = 'Tab' | 'Space' | 'Enter'

interface KeyboardState {
  focus: FormTarget | null
  key: Key | null
  name: string
  email: string
  updates: boolean
  submitted: boolean
}

const INITIAL: KeyboardState = {
  focus: null,
  key: null,
  name: '',
  email: '',
  updates: false,
  submitted: false,
}

const FINAL: KeyboardState = {
  focus: 'submit',
  key: null,
  name: 'Ada Lovelace',
  email: 'ada@clera.dev',
  updates: true,
  submitted: true,
}

const KEYS: Array<{ key: Key; label: string; className: string }> = [
  { key: 'Tab', label: 'Tab ⇥', className: '@min-[40rem]:w-24' },
  { key: 'Space', label: 'Space', className: '@min-[40rem]:w-40' },
  { key: 'Enter', label: 'Enter ⏎', className: '@min-[40rem]:w-28' },
]

const SCRIPT: SceneScript<KeyboardState> = async ({ update, dwell, type }) => {
  const press = async (key: Key, patch: Partial<KeyboardState> = {}) => {
    update({ key })
    await dwell(180)
    update({ key: null, ...patch })
    await dwell(450)
  }

  await dwell(1000)
  await press('Tab', { focus: 'name' })
  await type('name', 'Ada Lovelace', 75)
  await dwell(400)
  await press('Tab', { focus: 'email' })
  await type('email', 'ada@clera.dev', 70)
  await dwell(400)
  await press('Tab', { focus: 'updates' })
  await dwell(300)
  await press('Space', { updates: true })
  await dwell(300)
  await press('Tab', { focus: 'submit' })
  await dwell(500)
  await press('Enter', { submitted: true })
  await dwell(2600)
}

const REWIND: SceneScript<KeyboardState> = async ({ update, dwell }) => {
  update({ submitted: false, focus: null })
  await dwell(500)
  update({ updates: false })
  await dwell(400)
  update({ email: '' })
  await dwell(250)
  update({ name: '' })
  await dwell(700)
}

export const KeyboardScene: React.FC<SceneProps> = ({ running }) => {
  const { stage, state } = useScene(INITIAL, FINAL, SCRIPT, running, REWIND)

  return (
    <div ref={stage} className="@container absolute inset-0">
      <div className="absolute inset-x-space-lg top-space-lg flex flex-wrap justify-center gap-space-sm @min-[40rem]:inset-x-auto @min-[40rem]:top-1/2 @min-[40rem]:left-space-xl @min-[40rem]:w-44 @min-[40rem]:-translate-y-1/2 @min-[40rem]:flex-col @min-[40rem]:items-start">
        {KEYS.map(({ key, label, className }) => {
          const pressed = state.key === key
          return (
            <span
              key={key}
              className={cn(
                'flex h-11 items-center justify-center rounded-lg border border-b-4 bg-ds-elevation-surface font-(family-name:--font-code) text-ds-label-md text-ds-default transition-[translate,border-color,border-bottom-width,background-color] duration-150 px-space-md',
                className,
                pressed
                  ? 'translate-y-[3px] border-b border-(--border-color-ds-focused) bg-ds-primary text-ds-primary'
                  : 'border-ds-bold'
              )}
            >
              {label}
            </span>
          )
        })}
      </div>
      <div className="absolute inset-x-space-lg bottom-space-lg @min-[40rem]:top-1/2 @min-[40rem]:right-space-xl @min-[40rem]:bottom-auto @min-[40rem]:left-auto @min-[40rem]:w-[21rem] @min-[40rem]:-translate-y-1/2">
        <SignupForm
          name={state.name}
          email={state.email}
          updates={state.updates}
          focus={state.focus}
          submitted={state.submitted}
          className="relative"
        />
      </div>
    </div>
  )
}
