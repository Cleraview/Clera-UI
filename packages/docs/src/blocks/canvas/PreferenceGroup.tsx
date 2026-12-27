'use client'

import React, { useId } from 'react'
import { Tabs } from '@ui/components/tabs'
import {
  isOption,
  type CanvasOption,
} from '@/blocks/canvas/_utils/canvasOptions'
import { preferenceHeading } from '@/blocks/canvas/styles'

interface PreferenceGroupProps<Value extends string> {
  title: string
  options: CanvasOption<Value>[]
  value: Value | undefined
  onChange: (value: Value) => void
  renderIcon?: (value: Value) => React.ReactNode
}

export const PreferenceGroup = <Value extends string>({
  title,
  options,
  value,
  onChange,
  renderIcon,
}: PreferenceGroupProps<Value>) => {
  const headingId = useId()
  return (
    <div>
      <p id={headingId} className={preferenceHeading}>
        {title}
      </p>
      <Tabs.List
        aria-labelledby={headingId}
        variant="segmented"
        size="sm"
        fullWidth
        value={value ?? ''}
        onValueChange={next => {
          if (isOption(options, next)) onChange(next)
        }}
      >
        {options.map(option => (
          <Tabs.Tab
            key={option.value}
            value={option.value}
            icon={renderIcon?.(option.value)}
          >
            {option.label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
    </div>
  )
}
