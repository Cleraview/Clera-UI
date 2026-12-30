'use client'

import { useCallback } from 'react'
import { useControllableState } from '../use-controllable-state'
import { toOpenValues } from './toOpenValues'

export type OpenValuesProps =
  | {
      type?: 'single'
      value?: string
      defaultValue?: string
      onValueChange?: (value: string) => void
    }
  | {
      type: 'multiple'
      value?: string[]
      defaultValue?: string[]
      onValueChange?: (value: string[]) => void
    }

const reportChange = (props: OpenValuesProps, next: string[]) => {
  if (props.type === 'multiple') return props.onValueChange?.(next)
  return props.onValueChange?.(next[0] ?? '')
}

export const useOpenValues = (props: OpenValuesProps) => {
  const [openValues, setOpenValues] = useControllableState<string[]>({
    value: toOpenValues(props.value),
    defaultValue: toOpenValues(props.defaultValue) ?? [],
    onChange: next => reportChange(props, next),
  })

  const openSingle = useCallback(
    (value: string) => setOpenValues(value ? [value] : []),
    [setOpenValues]
  )

  return { openValues, setOpenValues, openSingle }
}
