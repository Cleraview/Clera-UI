import React from 'react'
import {
  BLUE,
  Emblem,
  ORANGE,
  VIOLET,
} from '@/blocks/landing/previews/_parts/Emblem'
import { rise } from '@/blocks/landing/previews/_utils/rise'

export const SizingPreview: React.FC = () => (
  <Emblem>
    <rect
      x="8"
      y="62"
      width="20"
      height="20"
      rx="5"
      fill={ORANGE}
      {...rise(0)}
    />
    <rect
      x="34"
      y="50"
      width="32"
      height="32"
      rx="8"
      fill={VIOLET}
      {...rise(120)}
    />
    <rect
      x="72"
      y="38"
      width="44"
      height="44"
      rx="11"
      fill={BLUE}
      {...rise(240)}
    />
  </Emblem>
)
