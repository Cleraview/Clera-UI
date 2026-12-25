import React from 'react'
import {
  BLUE,
  Emblem,
  GAP,
  ORANGE,
  TEAL,
  VIOLET,
} from '@/blocks/landing/previews/_parts/Emblem'
import { rise } from '@/blocks/landing/previews/_utils/rise'

export const ComponentsPreview: React.FC = () => (
  <Emblem>
    <rect
      x="10"
      y="22"
      width="56"
      height="24"
      rx="12"
      fill={VIOLET}
      {...rise(0)}
    />
    <rect
      x="72"
      y="22"
      width="40"
      height="24"
      rx="12"
      fill={TEAL}
      {...rise(120)}
    />
    <circle cx="99" cy="34" r="8" fill={GAP} stroke="none" {...rise(120)} />
    <rect
      x="30"
      y="54"
      width="28"
      height="28"
      rx="8"
      fill={ORANGE}
      {...rise(240)}
    />
    <path
      d="M37 68 L42 73 L51 63"
      fill="none"
      stroke={GAP}
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      paintOrder="normal"
      {...rise(240)}
    />
    <rect
      x="64"
      y="54"
      width="48"
      height="28"
      rx="8"
      fill={BLUE}
      {...rise(360)}
    />
  </Emblem>
)
