import React from 'react'
import {
  Emblem,
  ORANGE,
  TEAL,
  VIOLET,
} from '@/blocks/landing/previews/_parts/Emblem'
import { rise } from '@/blocks/landing/previews/_utils/rise'

export const FoundationsPreview: React.FC = () => (
  <Emblem>
    <circle cx="40" cy="56" r="26" fill={ORANGE} {...rise(0)} />
    <rect
      x="50"
      y="14"
      width="44"
      height="44"
      rx="10"
      fill={VIOLET}
      {...rise(150)}
    />
    <path
      d="M62 86 L86 46 L110 86 Z"
      fill={TEAL}
      strokeLinejoin="round"
      {...rise(300)}
    />
  </Emblem>
)
