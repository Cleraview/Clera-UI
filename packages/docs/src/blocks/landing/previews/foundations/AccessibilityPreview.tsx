import React from 'react'
import {
  Emblem,
  ORANGE,
  TEAL,
  VIOLET,
} from '@/blocks/landing/previews/_parts/Emblem'
import { rise } from '@/blocks/landing/previews/_utils/rise'

export const AccessibilityPreview: React.FC = () => (
  <Emblem>
    <rect
      x="22"
      y="14"
      width="76"
      height="68"
      rx="24"
      fill="none"
      stroke={VIOLET}
      strokeWidth="7"
      strokeDasharray="18 9"
      paintOrder="normal"
      {...rise(250)}
    />
    <rect
      x="35"
      y="27"
      width="50"
      height="42"
      rx="14"
      fill={TEAL}
      {...rise(0)}
    />
    <circle cx="60" cy="48" r="8" fill={ORANGE} {...rise(450)} />
  </Emblem>
)
