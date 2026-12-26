'use client'

import { useMemo, useSyncExternalStore } from 'react'
import { navigationProgress, navigationStore } from './store'

export const useNavigationProgress = () => {
  const active = useSyncExternalStore(
    navigationStore.subscribe,
    navigationStore.getSnapshot,
    navigationStore.getServerSnapshot
  )
  return useMemo(() => ({ ...navigationProgress, active }), [active])
}
