import React from 'react'
import {
  BLUE,
  Emblem,
  ORANGE,
  TEAL,
} from '@/blocks/landing/previews/_parts/Emblem'
import { rise } from '@/blocks/landing/previews/_utils/rise'

export const ElevationPreview: React.FC = () => (
  <Emblem>
    <rect
      x="16"
      y="46"
      width="56"
      height="38"
      rx="10"
      fill={BLUE}
      {...rise(0)}
    />
    <rect
      x="32"
      y="30"
      width="56"
      height="38"
      rx="10"
      fill={TEAL}
      {...rise(140)}
    />
    <rect
      x="48"
      y="14"
      width="56"
      height="38"
      rx="10"
      fill={ORANGE}
      {...rise(280)}
    />
  </Emblem>
)
