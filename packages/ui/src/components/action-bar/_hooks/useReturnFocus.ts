'use client'

import { useCallback, useRef, type FocusEvent, type RefObject } from 'react'
import { useIsomorphicLayoutEffect } from '@/hooks/utilities/use-isomorphic-layout-effect'
import { findFocusAfterRemoval } from '@/utils/focus'

const canReceiveFocus = (element: HTMLElement | null) =>
  Boolean(element?.isConnected && !element.matches(':disabled, [inert] *'))

const hasNoFocus = () =>
  !document.activeElement || document.activeElement === document.body

export const useReturnFocus = (
  barRef: RefObject<HTMLElement | null>,
  isOpen: boolean,
  isMounted: boolean
) => {
  const originRef = useRef<HTMLElement | null>(null)
  const fallbackRef = useRef<HTMLElement | null>(null)
  const wasUsedRef = useRef(false)

  const returnFocus = useCallback(() => {
    const target = canReceiveFocus(originRef.current)
      ? originRef.current
      : fallbackRef.current
    if (canReceiveFocus(target)) target?.focus()
  }, [])

  useIsomorphicLayoutEffect(() => {
    const bar = barRef.current
    if (isOpen || !bar) return
    fallbackRef.current = findFocusAfterRemoval(bar)
    if (bar.contains(document.activeElement)) returnFocus()
  }, [barRef, isOpen, returnFocus])

  useIsomorphicLayoutEffect(() => {
    if (isMounted) return
    if (wasUsedRef.current && hasNoFocus()) returnFocus()
    wasUsedRef.current = false
    originRef.current = null
  }, [isMounted, returnFocus])

  return useCallback(
    (event: FocusEvent<HTMLElement>) => {
      if (!isOpen) {
        if (event.currentTarget.contains(event.target)) returnFocus()
        return
      }
      wasUsedRef.current = true
      const origin = event.relatedTarget
      if (!(origin instanceof HTMLElement)) return
      if (!event.currentTarget.contains(event.target)) return
      if (event.currentTarget.contains(origin)) return
      if (origin.closest('[role="menu"]')) return
      originRef.current = origin
    },
    [isOpen, returnFocus]
  )
}
