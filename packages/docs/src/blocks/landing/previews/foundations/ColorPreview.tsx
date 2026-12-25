import React from 'react'
import {
  Emblem,
  ORANGE,
  TEAL,
  VIOLET,
} from '@/blocks/landing/previews/_parts/Emblem'
import { rise } from '@/blocks/landing/previews/_utils/rise'

export const ColorPreview: React.FC = () => (
  <Emblem>
    <circle cx="44" cy="38" r="24" fill={VIOLET} {...rise(0)} />
    <circle cx="76" cy="38" r="24" fill={ORANGE} {...rise(120)} />
    <circle cx="60" cy="62" r="24" fill={TEAL} {...rise(240)} />
  </Emblem>
)
