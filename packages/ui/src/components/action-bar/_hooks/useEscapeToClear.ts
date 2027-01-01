'use client'

import { useEffect, useRef } from 'react'
import { isOnlyTooltipOpen, isTextField } from '@/components/action-bar/_utils'

export const useEscapeToClear = (isEnabled: boolean, onClear: () => void) => {
  const onClearRef = useRef(onClear)

  useEffect(() => {
    onClearRef.current = onClear
  })

  useEffect(() => {
    if (!isEnabled) return
    let closesTooltip = false
    const noteTooltip = (event: KeyboardEvent) => {
      closesTooltip = event.key === 'Escape' && isOnlyTooltipOpen()
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (event.defaultPrevented && !closesTooltip) return
      if (event.isComposing || isTextField(event.target)) return
      onClearRef.current()
    }
    window.addEventListener('keydown', noteTooltip, true)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', noteTooltip, true)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isEnabled])
}
