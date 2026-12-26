import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import { CATEGORICAL, Plot } from '@/blocks/landing/previews/charts/_parts'
import { radarPoints } from '@/blocks/landing/previews/charts/_utils/geometry'

export const RadarPreview: React.FC = () => (
  <Stage>
    <Plot>
      {[50, 33, 16].map(radius => (
        <polygon
          key={radius}
          points={radarPoints(Array(6).fill(radius))}
          className="stroke-(--border-color-ds-default)"
        />
      ))}
      <polygon
        points={radarPoints([44, 30, 48, 26, 40, 34])}
        fill={CATEGORICAL[0]}
        fillOpacity="0.25"
        stroke={CATEGORICAL[0]}
        strokeWidth="2"
        className="mp-anim mp-fade"
      />
      <polygon
        points={radarPoints([28, 46, 24, 42, 22, 46])}
        fill={CATEGORICAL[1]}
        fillOpacity="0.25"
        stroke={CATEGORICAL[1]}
        strokeWidth="2"
        className="mp-anim mp-fade"
        style={revealDelay(300)}
      />
    </Plot>
  </Stage>
)
