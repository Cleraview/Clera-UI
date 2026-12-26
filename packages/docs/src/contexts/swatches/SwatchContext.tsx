import React, { createContext, useContext, useMemo, useState } from 'react'
import {
  useThemeTokens,
  useTokenContrast,
  type ThemeTokens,
  type TokenContrast,
} from '@/pages/foundations/color/_hooks/useThemeTokens'

export interface SwatchState {
  tokens: ThemeTokens
  contrast: Map<string, TokenContrast>
  query: string
  setQuery: (query: string) => void
}

const SwatchContext = createContext<SwatchState | null>(null)

export const SwatchProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const tokens = useThemeTokens()
  const contrast = useTokenContrast(tokens)
  const [query, setQuery] = useState('')
  const value = useMemo(
    () => ({ tokens, contrast, query, setQuery }),
    [tokens, contrast, query]
  )
  return (
    <SwatchContext.Provider value={value}>{children}</SwatchContext.Provider>
  )
}

SwatchProvider.displayName = 'SwatchProvider'

export const useSwatches = () => {
  const state = useContext(SwatchContext)
  if (!state) throw new Error('Swatch components need a SwatchProvider')
  return state
}

export const useOptionalSwatches = () => useContext(SwatchContext)
