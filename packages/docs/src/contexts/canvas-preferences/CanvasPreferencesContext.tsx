'use client'

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import {
  readCanvasStore,
  writeCanvasStore,
} from '@/utils/canvas-preferences/canvasStorage'
import { canvasStorageKey } from '@/utils/canvas-preferences/storageKey'
import {
  resetCanvas,
  resolvePreferences,
  setApplyToAll,
  updateOptions,
  updatePreferences,
} from '@/utils/canvas-preferences/canvasStoreUpdates'
import {
  EMPTY_CANVAS_STORE,
  type CanvasOptionValues,
  type CanvasPreferences,
  type CanvasStore,
} from '@/utils/canvas-preferences/types'

export {
  DEFAULT_CANVAS_PREFERENCES,
  type CanvasBackground,
  type CanvasDirection,
  type CanvasOptionValue,
  type CanvasOptionValues,
  type CanvasPadding,
  type CanvasPreferences,
  type CanvasTheme,
} from '@/utils/canvas-preferences/types'

type StoreUpdate = (store: CanvasStore) => CanvasStore

interface CanvasStoreValue {
  store: CanvasStore
  change: (update: StoreUpdate) => void
}

export interface CanvasPreferencesValue {
  preferences: CanvasPreferences
  storedOptions: CanvasOptionValues
  isAppliedToAll: boolean
  update: (changes: Partial<CanvasPreferences>) => void
  setAppliedToAll: (isOn: boolean) => void
  updateOptions: (
    changes: CanvasOptionValues,
    defaults: CanvasOptionValues
  ) => void
  reset: () => void
}

const CanvasStoreContext = createContext<CanvasStoreValue | null>(null)

const usePersistedStore = (): CanvasStoreValue => {
  const [store, setStore] = useState<CanvasStore>(EMPTY_CANVAS_STORE)
  const isHydrated = useRef(false)
  const pendingUpdates = useRef<StoreUpdate[]>([])

  useEffect(() => {
    const queued = pendingUpdates.current
    const hydrated = queued.reduce(
      (current, update) => update(current),
      readCanvasStore()
    )
    pendingUpdates.current = []
    isHydrated.current = true
    setStore(hydrated)
    if (queued.length) writeCanvasStore(hydrated)
    const onStorage = (event: StorageEvent) => {
      if (event.key === canvasStorageKey()) setStore(readCanvasStore())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const change = useCallback((update: StoreUpdate) => {
    if (!isHydrated.current) pendingUpdates.current.push(update)
    setStore(previous => {
      const next = update(previous)
      if (isHydrated.current && next !== previous) writeCanvasStore(next)
      return next
    })
  }, [])

  return useMemo(() => ({ store, change }), [store, change])
}

const useLocalStore = (): CanvasStoreValue => {
  const [store, setStore] = useState<CanvasStore>(EMPTY_CANVAS_STORE)
  const change = useCallback(
    (update: StoreUpdate) => setStore(previous => update(previous)),
    []
  )
  return useMemo(() => ({ store, change }), [store, change])
}

export const CanvasPreferencesProvider: React.FC<{
  children: React.ReactNode
}> = ({ children }) => {
  const value = usePersistedStore()
  return (
    <CanvasStoreContext.Provider value={value}>
      {children}
    </CanvasStoreContext.Provider>
  )
}

export const useCanvasPreferences = (
  canvasId: string
): CanvasPreferencesValue => {
  const shared = useContext(CanvasStoreContext)
  const local = useLocalStore()
  const { store, change } = shared ?? local

  const update = useCallback(
    (changes: Partial<CanvasPreferences>) =>
      change(previous => updatePreferences(previous, canvasId, changes)),
    [change, canvasId]
  )
  const setAppliedToAll = useCallback(
    (isOn: boolean) =>
      change(previous => setApplyToAll(previous, canvasId, isOn)),
    [change, canvasId]
  )
  const changeOptions = useCallback(
    (changes: CanvasOptionValues, defaults: CanvasOptionValues) =>
      change(previous => updateOptions(previous, canvasId, changes, defaults)),
    [change, canvasId]
  )
  const reset = useCallback(
    () => change(previous => resetCanvas(previous, canvasId)),
    [change, canvasId]
  )

  return useMemo(
    () => ({
      preferences: resolvePreferences(store, canvasId),
      storedOptions: store.canvases[canvasId]?.options ?? {},
      isAppliedToAll: store.applyToAll,
      update,
      setAppliedToAll,
      updateOptions: changeOptions,
      reset,
    }),
    [store, canvasId, update, setAppliedToAll, changeOptions, reset]
  )
}
