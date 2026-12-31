'use client'

import { type RefObject, useCallback, useEffect, useRef } from 'react'
import { findFocusAfterRemoval } from '@/components/_core/message/_utils'

const hasLostFocus = (ownerDocument: Document) => {
  const active = ownerDocument.activeElement
  return !active || active === ownerDocument.body
}

const restoreFocus = (target: HTMLElement | null) => {
  if (!target?.isConnected) return
  if (hasLostFocus(target.ownerDocument)) target.focus()
}

export const useFocusAfterClose = (
  rootRef: RefObject<HTMLElement | null>,
  isOpen: boolean
) => {
  const pendingTarget = useRef<HTMLElement | null>(null)

  const captureFocusTarget = useCallback(() => {
    const root = rootRef.current
    if (!root || !root.contains(root.ownerDocument.activeElement)) return
    pendingTarget.current = findFocusAfterRemoval(root)
  }, [rootRef])

  useEffect(() => {
    if (isOpen) return
    restoreFocus(pendingTarget.current)
    pendingTarget.current = null
  }, [isOpen])

  useEffect(
    () => () => {
      restoreFocus(pendingTarget.current)
    },
    []
  )

  return captureFocusTarget
}
