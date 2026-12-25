'use client'

import { useRef } from 'react'
import type React from 'react'
import { RotatingText, useInView, useMediaQuery } from '@clera/ui'
import { useHeroMotion } from '~/contexts/hero-motion/HeroMotionContext'

const WORDS = ['fast.', 'themed.', 'consistent.', 'responsive.', 'accessible.']

const PHRASES = WORDS.map(word => (
  <>
    Ship it <span className="text-ds-primary">{word}</span>
  </>
))

export const HeroRotatingLine: React.FC = () => {
  const ref = useRef<HTMLSpanElement>(null)
  const visible = useInView(ref)
  const { paused } = useHeroMotion()
  const wide = useMediaQuery('(min-width: 48rem)')

  return (
    <span ref={ref} className="hero-rotating-line">
      <RotatingText
        words={PHRASES}
        label="Ship it accessible."
        interval={2400}
        duration={750}
        loop
        align="center"
        playing={wide && visible && !paused}
      />
    </span>
  )
}
