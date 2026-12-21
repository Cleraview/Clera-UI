'use client'

import { useSyncExternalStore } from 'react'
import type React from 'react'
import { FiMoon, FiSun } from 'react-icons/fi'
import { Button } from '@clera/ui'
import { useTheme } from '@clera/ui/theme'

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
    <Button
      type="button"
      variant="ghost"
      size="sm"
      aria-label="Dark theme"
      aria-pressed={dark}
      icon={dark ? <FiMoon aria-hidden /> : <FiSun aria-hidden />}
      onClick={() => handleSetTheme(dark ? 'light' : 'dark')}
    />
  )
}
