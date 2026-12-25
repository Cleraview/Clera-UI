import React from 'react'
import {
  Emblem,
  ORANGE,
  TEAL,
  VIOLET,
} from '@/blocks/landing/previews/_parts/Emblem'
import { rise } from '@/blocks/landing/previews/_utils/rise'

export const HooksPreview: React.FC = () => (
  <Emblem>
    <path
      d="M44 12 V58 A 20 20 0 0 1 4 58"
      fill="none"
      stroke={VIOLET}
      strokeWidth="12"
      strokeLinecap="round"
      paintOrder="normal"
      {...rise(0)}
    />
    <circle cx="44" cy="14" r="10" fill={ORANGE} {...rise(200)} />
    <text
      x="88"
      y="68"
      textAnchor="middle"
      fontSize="48"
      fontWeight="800"
      fill={TEAL}
      {...rise(350)}
    >
      {'{}'}
    </text>
  </Emblem>
)
