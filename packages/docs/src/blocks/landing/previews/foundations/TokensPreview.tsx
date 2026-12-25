import React from 'react'
import {
  Emblem,
  ORANGE,
  TEAL,
  VIOLET,
} from '@/blocks/landing/previews/_parts/Emblem'
import { rise } from '@/blocks/landing/previews/_utils/rise'

export const TokensPreview: React.FC = () => (
  <Emblem>
    <rect
      x="18"
      y="14"
      width="58"
      height="22"
      rx="11"
      fill={VIOLET}
      {...rise(0)}
    />
    <rect
      x="31"
      y="37"
      width="58"
      height="22"
      rx="11"
      fill={TEAL}
      {...rise(120)}
    />
    <rect
      x="44"
      y="60"
      width="58"
      height="22"
      rx="11"
      fill={ORANGE}
      {...rise(240)}
    />
  </Emblem>
)
