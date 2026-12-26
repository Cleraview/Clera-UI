import React from 'react'
import {
  BLUE,
  Emblem,
  ORANGE,
  rise,
  TEAL,
  VIOLET,
} from '@/blocks/landing/previews/_parts/Emblem'

export const ChartsPreview: React.FC = () => (
  <Emblem>
    {[
      [18, 40, TEAL],
      [44, 60, VIOLET],
      [70, 28, ORANGE],
      [96, 50, BLUE],
    ].map(([x, h, fill], i) => (
      <rect
        key={x}
        x={x as number}
        y={86 - (h as number)}
        width="22"
        height={h as number}
        rx="6"
        fill={fill as string}
        className="mp-anim mp-grow origin-bottom [transform-box:fill-box]"
        style={rise(i * 120).style}
      />
    ))}
  </Emblem>
)
