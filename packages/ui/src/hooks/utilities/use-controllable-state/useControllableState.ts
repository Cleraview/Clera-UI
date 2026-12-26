'use client'

import { useCallback, useRef, useState } from 'react'
import { useIsomorphicLayoutEffect } from '../use-isomorphic-layout-effect'

export type ControllableStateUpdate<T> = T | ((previous: T) => T)

export interface UseControllableStateOptions<T, A extends unknown[]> {
  value?: T
  defaultValue: T
  onChange?: (value: T, ...details: A) => void
}

export const useControllableState = <T, A extends unknown[] = []>({
  value,
  defaultValue,
  onChange,
}: UseControllableStateOptions<T, A>) => {
  const [inner, setInner] = useState(defaultValue)
  const controlled = value !== undefined
  const current = controlled ? value : inner
  const latest = useRef(current)
  const onChangeRef = useRef(onChange)

  useIsomorphicLayoutEffect(() => {
    latest.current = current
    onChangeRef.current = onChange
  })

  const setValue = useCallback(
    (update: ControllableStateUpdate<T>, ...details: A) => {
      const next =
        typeof update === 'function'
          ? (update as (previous: T) => T)(latest.current)
          : update
      if (Object.is(next, latest.current)) return
      latest.current = next
      if (!controlled) setInner(next)
      onChangeRef.current?.(next, ...details)
    },
    [controlled]
  )

  return [current, setValue, controlled] as const
}
