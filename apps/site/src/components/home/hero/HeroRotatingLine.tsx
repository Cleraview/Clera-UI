'use client'

import { useRef } from 'react'
import type React from 'react'
import { RotatingText, useInView } from '@clera/ui'
import { useHeroMotion } from './HeroMotion'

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

  return (
    <span ref={ref}>
      <RotatingText
        words={PHRASES}
        label="Ship it accessible."
        interval={2400}
        duration={750}
        loop
        align="center"
        playing={visible && !paused}
      />
    </span>
  )
}
