'use client'

import { createContext, useContext, useMemo, useState } from 'react'
import type React from 'react'
import { FiPause, FiPlay } from 'react-icons/fi'
import { Button, useReducedMotion } from '@clera/ui'

interface HeroMotionValue {
  paused: boolean
  toggle: () => void
}

const HeroMotionContext = createContext<HeroMotionValue>({
  paused: false,
  toggle: () => undefined,
})

export const HeroMotionProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [paused, setPaused] = useState(false)
  const value = useMemo(
    () => ({ paused, toggle: () => setPaused(current => !current) }),
    [paused]
  )
  return (
    <HeroMotionContext.Provider value={value}>
      {children}
    </HeroMotionContext.Provider>
  )
}

export const useHeroMotion = () => useContext(HeroMotionContext)

export const HeroPauseButton: React.FC<{ className?: string }> = ({
  className,
}) => {
  const { paused, toggle } = useHeroMotion()
  const reduced = useReducedMotion()
  if (reduced) return null
  return (
    <Button
      type="button"
      variant="outlineSecondary"
      size="sm"
      rounded="full"
      aria-label={paused ? 'Play animations' : 'Pause animations'}
      icon={paused ? <FiPlay aria-hidden /> : <FiPause aria-hidden />}
      onClick={toggle}
      className={className}
    />
  )
}
