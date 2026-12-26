'use client'

import { createContext, useContext, useMemo, useState } from 'react'
import type React from 'react'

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
