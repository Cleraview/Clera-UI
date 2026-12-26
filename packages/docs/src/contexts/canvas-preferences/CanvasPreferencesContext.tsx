'use client'

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'

export type CanvasTheme = 'light' | 'dark' | 'system'
export type CanvasBackground = 'surface' | 'checker' | 'grid' | 'dots'
export type CanvasPadding = 'none' | 'compact' | 'comfortable'
export type CanvasDirection = 'ltr' | 'rtl'

export interface CanvasPreferences {
  theme?: CanvasTheme
  background: CanvasBackground
  padding: CanvasPadding
  direction: CanvasDirection
  outlines: boolean
}

export interface CanvasPreferencesValue {
  preferences: CanvasPreferences
  update: (changes: Partial<CanvasPreferences>) => void
}

export const DEFAULT_CANVAS_PREFERENCES: CanvasPreferences = {
  theme: undefined,
  background: 'surface',
  padding: 'compact',
  direction: 'ltr',
  outlines: false,
}

const CanvasPreferencesContext = createContext<CanvasPreferencesValue | null>(
  null
)

const usePreferencesState = (): CanvasPreferencesValue => {
  const [preferences, setPreferences] = useState(DEFAULT_CANVAS_PREFERENCES)
  const update = useCallback(
    (changes: Partial<CanvasPreferences>) =>
      setPreferences(previous => ({ ...previous, ...changes })),
    []
  )
  return useMemo(() => ({ preferences, update }), [preferences, update])
}

export const CanvasPreferencesProvider: React.FC<{
  children: React.ReactNode
}> = ({ children }) => {
  const value = usePreferencesState()
  return (
    <CanvasPreferencesContext.Provider value={value}>
      {children}
    </CanvasPreferencesContext.Provider>
  )
}

export const useCanvasPreferences = (): CanvasPreferencesValue => {
  const shared = useContext(CanvasPreferencesContext)
  const local = usePreferencesState()
  return shared ?? local
}
