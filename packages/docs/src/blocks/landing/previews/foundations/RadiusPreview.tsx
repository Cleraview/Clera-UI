import React from 'react'
import {
  Emblem,
  ORANGE,
  TEAL,
  VIOLET,
} from '@/blocks/landing/previews/_parts/Emblem'
import { rise } from '@/blocks/landing/previews/_utils/rise'

export const RadiusPreview: React.FC = () => (
  <Emblem>
    <path
      d="M18 84 V44 A 30 30 0 0 1 48 14 H66 V84 Z"
      fill={VIOLET}
      {...rise(0)}
    />
    <rect
      x="58"
      y="40"
      width="44"
      height="44"
      rx="14"
      fill={TEAL}
      {...rise(150)}
    />
    <circle cx="88" cy="26" r="12" fill={ORANGE} {...rise(300)} />
  </Emblem>
)
