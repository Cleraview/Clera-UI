import {
  distanceLines,
  formatSize,
  gapRegions,
  marginRegions,
  paddingRegions,
  readEdges,
  toFrameBox,
} from '@/blocks/playground/_utils/inspectGeometry'

describe('blocks/playground/_utils/inspectGeometry', () => {
  it('converts a screen rect into frame coordinates at any zoom', () => {
    const origin = {
      rect: { left: 100, top: 50, width: 800, height: 600 },
      borderLeft: 1,
      borderTop: 1,
      zoom: 2,
    }
    expect(
      toFrameBox({ left: 140, top: 90, width: 60, height: 20 }, origin)
    ).toEqual({ x: 19, y: 19, width: 30, height: 10 })
  })

  it('reads padding and margin from computed style', () => {
    const style = {
      paddingTop: '8px',
      paddingRight: '12px',
      paddingBottom: '8px',
      paddingLeft: '12px',
      marginTop: 'auto',
    }
    expect(readEdges(style, 'padding')).toEqual({
      top: 8,
      right: 12,
      bottom: 8,
      left: 12,
    })
    expect(readEdges(style, 'margin')).toEqual({
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
    })
  })

  it('splits padding into the four inner bands and skips empty ones', () => {
    const box = { x: 0, y: 0, width: 100, height: 40 }
    const regions = paddingRegions(box, {
      top: 8,
      right: 0,
      bottom: 8,
      left: 16,
    })
    expect(regions).toEqual([
      { x: 0, y: 0, width: 100, height: 8 },
      { x: 0, y: 32, width: 100, height: 8 },
      { x: 0, y: 8, width: 16, height: 24 },
    ])
  })

  it('places margin bands outside the box', () => {
    const box = { x: 20, y: 20, width: 50, height: 30 }
    expect(
      marginRegions(box, { top: 10, right: 0, bottom: 0, left: 5 })
    ).toEqual([
      { x: 15, y: 10, width: 55, height: 10 },
      { x: 15, y: 20, width: 5, height: 30 },
    ])
  })

  it('finds the gaps between children in a row and in a column', () => {
    expect(
      gapRegions([
        { x: 0, y: 0, width: 40, height: 20 },
        { x: 48, y: 0, width: 40, height: 24 },
      ])
    ).toEqual([{ x: 40, y: 0, width: 8, height: 24 }])
    expect(
      gapRegions([
        { x: 0, y: 0, width: 40, height: 20 },
        { x: 0, y: 32, width: 60, height: 20 },
      ])
    ).toEqual([{ x: 0, y: 20, width: 60, height: 12 }])
  })

  it('measures the space between two separate boxes', () => {
    const lines = distanceLines(
      { x: 0, y: 0, width: 40, height: 20 },
      { x: 64, y: 0, width: 40, height: 20 }
    )
    expect(lines).toEqual([{ x1: 40, y1: 10, x2: 64, y2: 10, value: 24 }])
  })

  it('measures from a box to each edge of the box around it', () => {
    const lines = distanceLines(
      { x: 10, y: 20, width: 80, height: 20 },
      { x: 0, y: 0, width: 100, height: 60 }
    )
    expect(lines.map(distance => distance.value)).toEqual([20, 20, 10, 10])
  })

  it('formats a size badge', () => {
    expect(formatSize({ x: 0, y: 0, width: 119.6, height: 32.2 })).toBe(
      '120 × 32'
    )
  })
})
