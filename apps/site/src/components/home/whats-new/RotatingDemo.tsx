'use client'

import { useRef } from 'react'
import type React from 'react'
import { RotatingText, useInView } from '@clera/ui'

const WORDS = ['dashboards', 'settings pages', 'assistants', 'landing pages']

export const RotatingDemo: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)

  return (
    <div
      ref={ref}
      className="flex flex-col items-center gap-space-xl px-space-lg text-center"
    >
      <p className="text-ds-heading-2xl leading-tight text-ds-default sm:text-ds-heading-3xl">
        Ship calmer
        <span className="block text-ds-discovery">
          <RotatingText
            words={WORDS}
            interval={2200}
            loop
            playing={inView}
            align="center"
          />
        </span>
      </p>
      <code className="rounded-md border border-ds-default bg-ds-elevation-surface px-space-sm py-1 font-mono text-ds-label-sm text-ds-subtle">
        {'<RotatingText words={words} loop />'}
      </code>
    </div>
  )
}
