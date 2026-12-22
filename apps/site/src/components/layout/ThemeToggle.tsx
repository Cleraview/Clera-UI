'use client'

import { useSyncExternalStore } from 'react'
import type React from 'react'
import { FiMoon, FiSun } from 'react-icons/fi'
import { useTheme } from '@clera/ui/theme'
import { iconButton } from '~/components/layout/styles'

const subscribe = () => () => {}

export const ThemeToggle: React.FC = () => {
  const { theme, handleSetTheme } = useTheme()
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
  const dark = mounted && theme === 'dark'

  return (
    <button
      type="button"
      aria-label="Dark theme"
      aria-pressed={dark}
      onClick={() => handleSetTheme(dark ? 'light' : 'dark')}
      className={iconButton}
    >
      {dark ? (
        <FiMoon aria-hidden className="size-4" />
      ) : (
        <FiSun aria-hidden className="size-4" />
      )}
    </button>
  )
}
