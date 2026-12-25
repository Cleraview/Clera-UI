import React from 'react'
import {
  BLUE,
  Emblem,
  ORANGE,
  TEAL,
  VIOLET,
} from '@/blocks/landing/previews/_parts/Emblem'
import { rise } from '@/blocks/landing/previews/_utils/rise'

export const ChartsPreview: React.FC = () => (
  <Emblem>
    {[
      [18, 40, TEAL],
      [44, 60, VIOLET],
      [70, 28, ORANGE],
      [96, 50, BLUE],
    ].map(([x, height, fill], index) => (
      <rect
        key={x}
        x={x as number}
        y={86 - (height as number)}
        width="22"
        height={height as number}
        rx="6"
        fill={fill as string}
        className="mp-anim mp-grow origin-bottom [transform-box:fill-box]"
        style={rise(index * 120).style}
      />
    ))}
  </Emblem>
)
