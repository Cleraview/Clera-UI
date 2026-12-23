import { ImageResponse } from 'next/og'
import { OG_IMAGE, SITE_DESCRIPTION, SITE_NAME } from '~/config/seo'

export const dynamic = 'force-static'

const SWATCHES = [
  '#2b7fff',
  '#00a63e',
  '#ff6900',
  '#7008e7',
  '#e60076',
  '#009689',
]

export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 80,
        background: '#ffffff',
        backgroundImage: 'radial-gradient(#e3e3e6 1.5px, transparent 1.5px)',
        backgroundSize: '24px 24px',
        color: '#1f1f21',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', gap: 12 }}>
        {SWATCHES.map(color => (
          <div
            key={color}
            style={{
              width: 28,
              height: 28,
              borderRadius: 14,
              background: color,
            }}
          />
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>
          {SITE_NAME}
        </div>
        <div
          style={{
            fontSize: 36,
            lineHeight: 1.35,
            color: '#505258',
            maxWidth: 960,
          }}
        >
          {SITE_DESCRIPTION}
        </div>
      </div>
    </div>,
    { width: OG_IMAGE.width, height: OG_IMAGE.height }
  )
}
