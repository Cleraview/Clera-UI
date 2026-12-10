'use client'

import { useCallback, useSyncExternalStore } from 'react'

const supportsMatchMedia = () =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'

export const useMediaQuery = (query: string, serverValue = false) => {
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!supportsMatchMedia()) return () => {}
      const media = window.matchMedia(query)
      media.addEventListener('change', onChange)
      return () => media.removeEventListener('change', onChange)
    },
    [query]
  )

  return useSyncExternalStore(
    subscribe,
    () =>
      supportsMatchMedia() ? window.matchMedia(query).matches : serverValue,
    () => serverValue
  )
}
