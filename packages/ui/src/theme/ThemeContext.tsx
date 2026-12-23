'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { useIsomorphicLayoutEffect } from '../hooks/utilities/use-isomorphic-layout-effect'

export const THEME_STORAGE_KEY = 'theme'

export type Theme = 'light' | 'dark' | 'system'

const isTheme = (value: unknown): value is Theme =>
  value === 'light' || value === 'dark' || value === 'system'

const readStoredTheme = (): Theme | null => {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    return isTheme(stored) ? stored : null
  } catch {
    return null
  }
}

export const getInitialTheme = (): Theme =>
  typeof window === 'undefined' ? 'light' : (readStoredTheme() ?? 'light')

type ThemeContextType = {
  theme: Theme
  handleSetTheme: (theme: Theme) => void
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'light',
  handleSetTheme: () => {},
})

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, setState] = useState<{ theme: Theme; ready: boolean }>({
    theme: 'light',
    ready: false,
  })
  const { theme, ready } = state

  useIsomorphicLayoutEffect(() => {
    setState({ theme: getInitialTheme(), ready: true })
  }, [])

  useEffect(() => {
    if (!ready) return
    const htmlElement = document.documentElement

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {}

    if (theme === 'dark') {
      htmlElement.setAttribute('data-theme', 'dark')
    } else {
      htmlElement.removeAttribute('data-theme')
    }
  }, [theme, ready])

  const handleSetTheme = (value: Theme) => {
    setState({ theme: value, ready: true })
  }

  return (
    <ThemeContext.Provider value={{ theme, handleSetTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = (): ThemeContextType => useContext(ThemeContext)
