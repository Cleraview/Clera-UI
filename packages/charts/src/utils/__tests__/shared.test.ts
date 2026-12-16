import { buildEmptyOption, readThemeColors } from '../theme'
import type { ThemeColors } from '../theme'
import {
  buildTooltipChrome,
  buildAxisPointerLabel,
  buildCrossAxisPointer,
  formatAxisTooltip,
} from '../tooltip'
import { resolveSeriesColor, paletteColorAt, withAlpha } from '../colors'
import { normalizeValueAxes, createSeriesAxisResolver } from '../valueAxes'
import { curveProps, toArray, valueOf, gradientFill } from '../series'
import { resolveLabeledDatum } from '../events'

const theme: ThemeColors = {
  text: 'rgb(1, 1, 1)',
  subtle: 'rgb(2, 2, 2)',
  border: 'rgb(3, 3, 3)',
  surface: 'rgb(4, 4, 4)',
  sunken: 'rgb(5, 5, 5)',
  neutral: 'rgb(6, 6, 6)',
  inverse: 'rgb(7, 7, 7)',
  tooltip: 'rgb(8, 8, 8)',
}

describe('utils/theme', () => {
  it('reads every theme color with a non-empty value', () => {
    const colors = readThemeColors()
    Object.values(colors).forEach(c => expect(c).toBeTruthy())
  })

  it('builds a centered empty-state title in the subtle color', () => {
    const option = buildEmptyOption('Nothing here', theme)
    expect(option.title.text).toBe('Nothing here')
    expect(option.title.left).toBe('center')
    expect(option.title.top).toBe('middle')
    expect(option.title.textStyle.color).toBe(theme.subtle)
  })
})

describe('utils/tooltip', () => {
  it('uses compact padding for item tooltips and wider for axis tooltips', () => {
    expect(buildTooltipChrome(theme).padding).toEqual([4, 8])
    expect(buildTooltipChrome(theme, 'axis').padding).toEqual([6, 10])
  })

  it('styles the tooltip as an inverted neutral like the UI Tooltip', () => {
    const chrome = buildTooltipChrome(theme)
    expect(chrome.backgroundColor).toBe(theme.tooltip)
    expect(chrome.borderWidth).toBe(0)
    expect(chrome.textStyle.color).toBe(theme.inverse)
  })

  it('styles the axis pointer label and dashed cross from the theme', () => {
    expect(buildAxisPointerLabel(theme)).toMatchObject({
      backgroundColor: theme.tooltip,
      color: theme.inverse,
      borderWidth: 0,
    })
    const cross = buildCrossAxisPointer(theme)
    expect(cross.type).toBe('cross')
    expect(cross.crossStyle).toEqual({ color: theme.subtle, type: 'dashed' })
    expect(cross.lineStyle).toEqual({ color: theme.subtle, type: 'dashed' })
  })

  it('formats one row per series under the head', () => {
    const html = formatAxisTooltip(
      'Mon',
      [
        { marker: '<i></i>', seriesName: 'A', value: 1 },
        { seriesName: 'B', value: 2 },
      ],
      row => String(row.value * 10)
    )
    expect(html).toBe('Mon<br/><i></i>A: 10<br/>B: 20')
  })
})

describe('utils/colors series helpers', () => {
  it('prefers an explicit color over the variant and fallback', () => {
    expect(
      resolveSeriesColor({ color: 'red', variant: 'success' }, 'blue')
    ).toBe('red')
  })

  it('uses the fallback when neither color nor variant is set', () => {
    expect(resolveSeriesColor({}, 'blue')).toBe('blue')
  })

  it('resolves a variant when no color is given', () => {
    expect(resolveSeriesColor({ variant: 'success' }, 'blue')).not.toBe('blue')
  })

  it('cycles the categorical palette by index', () => {
    expect(paletteColorAt('categorical', ['a', 'b', 'c'], 4)).toBe('b')
  })

  it('returns the primary color for the brand palette', () => {
    expect(paletteColorAt('brand', ['a'], 0)).not.toBe('a')
  })
})

describe('utils/series', () => {
  it('maps curves to ECharts line-shape props', () => {
    expect(curveProps('smooth')).toEqual({ smooth: true })
    expect(curveProps('stepped')).toEqual({ step: 'end' })
    expect(curveProps('straight')).toEqual({ smooth: false })
  })

  it('normalizes values into arrays', () => {
    expect(toArray(undefined)).toEqual([])
    expect(toArray(1)).toEqual([1])
    expect(toArray([1, 2])).toEqual([1, 2])
  })

  it('reads the y value from a number or an [x, y] pair', () => {
    expect(valueOf(5)).toBe(5)
    expect(valueOf(['Mon', 7])).toBe(7)
  })

  it('builds a vertical gradient that fades out', () => {
    const fill = gradientFill('rgb(10, 20, 30)')
    expect(fill.y2).toBe(1)
    expect(fill.colorStops[0].color).toBe('rgba(10, 20, 30, 0.32)')
    expect(fill.colorStops[1].color).toBe('rgba(10, 20, 30, 0.02)')
  })
})

describe('utils/events resolveLabeledDatum', () => {
  const data = [
    { label: 'A', value: 1 },
    { label: 'B', value: 2 },
  ]

  it('finds the datum by its label', () => {
    expect(resolveLabeledDatum({ name: 'B' }, data)).toEqual([data[1], 1])
  })

  it('falls back to the event payload when the label is unknown', () => {
    expect(
      resolveLabeledDatum({ name: 'Z', value: 9, dataIndex: 4 }, data)
    ).toEqual([{ label: 'Z', value: 9 }, 4])
  })
})

describe('utils/colors withAlpha', () => {
  it('rewrites rgb colors and mixes any other color', () => {
    expect(withAlpha('rgb(1, 2, 3)', 0.5)).toBe('rgba(1, 2, 3, 0.5)')
    expect(withAlpha('#abcdef', 0.25)).toBe(
      'color-mix(in srgb, #abcdef 25%, transparent)'
    )
  })
})

describe('utils/valueAxes createSeriesAxisResolver', () => {
  const format = (v: number) => String(v)

  it('resolves keys, indexes and sides', () => {
    const resolve = createSeriesAxisResolver(
      normalizeValueAxes([{ id: 'revenue' }, { id: 'rate', side: 'right' }], {
        format,
      })
    )
    expect(resolve(undefined)).toBe(0)
    expect(resolve(1)).toBe(1)
    expect(resolve(9)).toBe(0)
    expect(resolve('rate')).toBe(1)
    expect(resolve('right')).toBe(1)
    expect(resolve('left')).toBe(0)
    expect(resolve('missing')).toBe(0)
  })

  it('falls back to the first axis when no axis sits on that side', () => {
    const resolve = createSeriesAxisResolver(
      normalizeValueAxes(undefined, { format })
    )
    expect(resolve('right')).toBe(0)
  })
})
