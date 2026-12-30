'use client'

import { useLayoutEffect, useState } from 'react'
import type React from 'react'
import { FiVolume2 } from 'react-icons/fi'
import { useScene } from '~/components/home/scene/_hooks/useScene'
import type {
  SceneProps,
  SceneScript,
} from '~/components/home/scene/_hooks/useScene'
import type { FormTarget } from './SignupForm'
import { SignupForm } from './SignupForm'

const LINES: Array<[FormTarget, string]> = [
  ['heading', 'Create your account, heading level 2'],
  ['name', 'Name, required, edit text, Ada Lovelace'],
  [
    'email',
    'Email, required, invalid data, edit text, ada@clera. Enter a valid email, like name@example.com',
  ],
  ['updates', 'Email me product updates, checkbox, checked'],
  ['submit', 'Create account, button'],
]

interface ReaderState {
  at: number
}

const INITIAL: ReaderState = { at: -1 }
const FINAL: ReaderState = { at: 2 }

const SCRIPT: SceneScript<ReaderState> = async ({ update, dwell }) => {
  await dwell(900)
  for (const [index] of LINES.entries()) {
    update({ at: index })
    await dwell(index === 2 ? 3600 : 2200)
  }
}

const REWIND: SceneScript<ReaderState> = async ({ update, dwell }) => {
  update({ at: -1 })
  await dwell(900)
}

interface Box {
  top: number
  left: number
  width: number
  height: number
}

export const ReaderScene: React.FC<SceneProps> = ({ running }) => {
  const { stage, state } = useScene(INITIAL, FINAL, SCRIPT, running, REWIND)
  const [box, setBox] = useState<Box | null>(null)
  const line = LINES[state.at]

  useLayoutEffect(() => {
    const root = stage.current
    const target = line
      ? root?.querySelector(`[data-demo-target="${line[0]}"]`)
      : null
    if (!root || !target) {
      setBox(null)
      return
    }
    const measure = () => {
      const outer = root.getBoundingClientRect()
      const rect = target.getBoundingClientRect()
      setBox({
        top: rect.top - outer.top - 6,
        left: rect.left - outer.left - 6,
        width: rect.width + 12,
        height: rect.height + 12,
      })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    return () => observer.disconnect()
  }, [line, stage])

  return (
    <div ref={stage} className="@container absolute inset-0">
      <div className="absolute inset-x-space-lg top-space-lg @min-[40rem]:top-1/2 @min-[40rem]:right-space-xl @min-[40rem]:left-auto @min-[40rem]:w-[21rem] @min-[40rem]:-translate-y-1/2">
        <SignupForm
          name="Ada Lovelace"
          email="ada@clera"
          updates
          invalid
          className="relative"
        />
      </div>
      {box ? (
        <span
          className="pointer-events-none absolute rounded-lg border-[3px] border-(--background-color-ds-warning-bold) shadow-[0_0_0_9999px_color-mix(in_oklab,black_18%,transparent)] transition-[top,left,width,height] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
          style={box}
        />
      ) : null}
      <div className="absolute inset-x-space-lg bottom-space-lg flex min-h-24 flex-col gap-space-xs rounded-xl border border-ds-default bg-ds-elevation-surface p-space-md text-ds-default shadow-ds-elevation-overlay @min-[40rem]:top-1/2 @min-[40rem]:right-auto @min-[40rem]:bottom-auto @min-[40rem]:left-space-xl @min-[40rem]:w-56 @min-[40rem]:-translate-y-1/2">
        <span className="flex items-center gap-space-xs text-ds-label-sm text-ds-subtle">
          <FiVolume2 className="size-3.5" />
          Screen reader
        </span>
        <p
          key={state.at}
          className="text-ds-body-sm motion-safe:animate-ds-fade-in"
        >
          {line ? line[1] : '…'}
        </p>
      </div>
    </div>
  )
}
