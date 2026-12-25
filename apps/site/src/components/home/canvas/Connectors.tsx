import type React from 'react'
import type { Connector } from '~/components/home/canvas/_hooks/useConnectorPaths'

const BORDER = 'var(--border-color-ds-bold)'
const GLOW = 'var(--background-color-ds-primary-bold)'
const SURFACE = 'var(--background-color-ds-elevation-surface)'

export interface ConnectorsProps {
  connectors: Connector[]
  lit?: boolean
  entering?: boolean
}

export const Connectors: React.FC<ConnectorsProps> = ({
  connectors,
  lit = false,
  entering = false,
}) => (
  <svg
    data-pop="fade"
    className="pointer-events-none absolute inset-0 size-full overflow-visible"
  >
    {connectors.map(connector => (
      <g
        key={connector.id}
        data-connector={connector.id}
        data-enter={entering ? 'fade' : undefined}
        className={entering ? 'opacity-0' : undefined}
      >
        <path
          d={connector.path}
          fill="none"
          stroke={BORDER}
          strokeWidth="1.5"
          strokeDasharray="5 5"
          className="home-connector"
        />
        <path
          data-glow={connector.id}
          d={connector.path}
          pathLength={1}
          fill="none"
          stroke={GLOW}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="1 1"
          strokeDashoffset={lit ? 0 : 1}
        />
        {(['start', 'end'] as const).map(side => (
          <circle
            key={side}
            cx={connector[side].x}
            cy={connector[side].y}
            r="4"
            fill={SURFACE}
            stroke={BORDER}
            strokeWidth="1.5"
          />
        ))}
        <circle
          data-glow-dot={connector.id}
          cx={connector.end.x}
          cy={connector.end.y}
          r="4"
          fill={GLOW}
          opacity={lit ? 1 : 0}
          className="origin-center [transform-box:fill-box]"
        />
      </g>
    ))}
  </svg>
)
