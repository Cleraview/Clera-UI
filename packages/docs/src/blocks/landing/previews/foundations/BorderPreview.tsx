import React from 'react'
import {
  BLUE,
  Emblem,
  ORANGE,
  VIOLET,
} from '@/blocks/landing/previews/_parts/Emblem'
import { rise } from '@/blocks/landing/previews/_utils/rise'

export const BorderPreview: React.FC = () => (
  <Emblem>
    <rect
      x="16"
      y="10"
      width="88"
      height="76"
      rx="18"
      fill="none"
      stroke={BLUE}
      strokeWidth="3"
      paintOrder="normal"
      {...rise(0)}
    />
    <rect
      x="30"
      y="22"
      width="60"
      height="52"
      rx="12"
      fill="none"
      stroke={VIOLET}
      strokeWidth="6"
      paintOrder="normal"
      {...rise(150)}
    />
    <rect
      x="44"
      y="34"
      width="32"
      height="28"
      rx="7"
      fill="none"
      stroke={ORANGE}
      strokeWidth="9"
      paintOrder="normal"
      {...rise(300)}
    />
  </Emblem>
)
