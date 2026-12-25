import React from 'react'
import {
  Emblem,
  ORANGE,
  TEAL,
  VIOLET,
} from '@/blocks/landing/previews/_parts/Emblem'
import { rise } from '@/blocks/landing/previews/_utils/rise'

export const SpacingPreview: React.FC = () => (
  <Emblem>
    <rect
      x="14"
      y="16"
      width="26"
      height="64"
      rx="8"
      fill={TEAL}
      {...rise(0)}
    />
    <rect
      x="80"
      y="16"
      width="26"
      height="64"
      rx="8"
      fill={TEAL}
      {...rise(100)}
    />
    <rect
      x="46"
      y="38"
      width="28"
      height="20"
      rx="4"
      fill={ORANGE}
      {...rise(300)}
    />
    <path
      d="M46 28 H74 M46 24 V32 M74 24 V32"
      fill="none"
      stroke={VIOLET}
      strokeWidth="4"
      strokeLinecap="round"
      paintOrder="normal"
      {...rise(450)}
    />
  </Emblem>
)
