'use client'

import type React from 'react'
import { FiPause, FiPlay } from 'react-icons/fi'
import { Button, useReducedMotion } from '@clera/ui'
import { useHeroMotion } from '~/contexts/hero-motion/HeroMotionContext'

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
