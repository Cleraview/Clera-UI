import React from 'react'
import {
  Emblem,
  rise,
  TEAL,
  VIOLET,
} from '@/blocks/landing/previews/_parts/Emblem'

export const TypographyPreview: React.FC = () => (
  <Emblem>
    <rect
      x="16"
      y="70"
      width="88"
      height="10"
      rx="5"
      fill={TEAL}
      {...rise(300)}
    />
    <text
      x="60"
      y="66"
      textAnchor="middle"
      fontSize="56"
      fontWeight="800"
      fill={VIOLET}
      {...rise(0)}
    >
      Aa
    </text>
  </Emblem>
)
