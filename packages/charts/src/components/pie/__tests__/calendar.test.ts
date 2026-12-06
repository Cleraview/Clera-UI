import { buildPieOption } from '../buildOption'
import type { BuildPieOptionParams } from '../buildOption'
import {
  computeCalendarLayout,
  buildCalendarComponent,
  buildDayNumberSeries,
} from '../buildOption/calendar'
import type { PieCalendar } from '../types'

const theme = {
  text: '#111',
  subtle: '#666',
  border: '#ddd',
  surface: '#fff',
  sunken: '#f5f5f5',
  neutral: '#999',
  inverse: '#000',
}

const baseParams: BuildPieOptionParams = {
  data: [
    { label: 'A', value: 1 },
    { label: 'B', value: 2 },
  ],
  startAngle: 90,
  padAngle: 0,
  borderRadius: 0,
  roseType: false,
  palette: 'categorical',
  showLabels: false,
  labelOnHover: false,
  labelOnClick: false,
  labelPosition: 'outside',
  labelAlignTo: 'none',
  showLabelLine: false,
  showTooltip: true,
  legendPosition: 'bottom',
  scrollableLegend: false,
  highlightOnHover: false,
  selectedMode: false,
  formatValue: v => String(v),
  animate: false,
  emptyMessage: 'No data',
}

const noLegend = { legendShown: false, legendSideWidth: 0 }

const layoutFor = (
  calendar: PieCalendar | undefined,
  extra: Partial<BuildPieOptionParams> = {},
  legend = noLegend
) => computeCalendarLayout({ ...baseParams, calendar, ...extra }, legend)

describe('computeCalendarLayout', () => {
  it('falls back to a fixed cell when there is no calendar', () => {
    const layout = layoutFor(undefined)
    expect(layout.cellSize).toEqual([72, 72])
    expect(layout.left).toBe(8)
  })

  it('fits cells to the available width for a month range', () => {
    const layout = layoutFor({ range: '2024-02' }, { width: 800, height: 600 })
    expect(layout.cellSize[0]).toBe(layout.cellSize[1])
    expect(layout.cellSize[0]).toBeGreaterThanOrEqual(24)
    expect(layout.cellSize[0] * 5).toBeLessThanOrEqual(800)
  })

  it('handles a whole year, an explicit range and a single day', () => {
    const year = layoutFor({ range: '2024' }, { width: 2000, height: 400 })
    const pair = layoutFor(
      { range: ['2024-01-01', '2024-01-14'] },
      { width: 400, height: 400 }
    )
    const day = layoutFor({ range: '2024-01-03' }, { width: 400, height: 400 })
    expect(year.cell).toBeGreaterThanOrEqual(24)
    expect(pair.cell).toBeGreaterThan(year.cell)
    expect(day.cell).toBeGreaterThanOrEqual(pair.cell)
  })

  it('uses six weeks when the range cannot be parsed', () => {
    const layout = layoutFor(
      { range: 'not-a-date', orient: 'vertical' },
      { width: 700, height: 6000 }
    )
    expect(layout.cellSize[0]).toBe(Math.floor((700 - 16) / 7))
  })

  it('respects an explicit cell size as a number or a pair', () => {
    expect(layoutFor({ range: '2024-01', cellSize: 40 }).cellSize).toEqual([
      40, 40,
    ])
    expect(
      layoutFor({ range: '2024-01', cellSize: [30, 50] }).cellSize
    ).toEqual([30, 50])
  })

  it('reserves room for the legend on each side', () => {
    const legend = { legendShown: true, legendSideWidth: 120 }
    const size = { width: 900, height: 500 }
    const range = { range: '2024-03', cellSize: 40 }
    const top = layoutFor(range, { ...size, legendPosition: 'top' }, legend)
    const bottom = layoutFor(
      range,
      { ...size, legendPosition: 'bottom' },
      legend
    )
    const left = layoutFor(range, { ...size, legendPosition: 'left' }, legend)
    const right = layoutFor(range, { ...size, legendPosition: 'right' }, legend)
    expect(top.top).toBe(44)
    expect(bottom.top).toBe(500 - 44 - 40 * 7)
    expect(left.left).toBeGreaterThan(right.left)
  })

  it('scales fonts with the cell size and clamps them', () => {
    const small = layoutFor({ range: '2024-01', cellSize: 10 })
    const large = layoutFor({ range: '2024-01', cellSize: 400 })
    expect(small.sliceFont).toBe(7)
    expect(small.dayFont).toBe(8)
    expect(small.dayInset).toBe(6)
    expect(large.sliceFont).toBe(12)
    expect(large.dayFont).toBe(13)
  })
})

describe('buildCalendarComponent', () => {
  const layout = layoutFor({ range: '2024-01' }, { width: 600, height: 400 })

  it('applies theme defaults', () => {
    const component = buildCalendarComponent(
      { range: '2024-01' },
      layout,
      theme
    )
    expect(component.orient).toBe('horizontal')
    expect(component.top).toBe(Math.round(layout.top))
    expect(component.left).toBe(Math.round(layout.left))
    expect(component.itemStyle.color).toBe(theme.surface)
    expect(component.itemStyle.borderColor).toBe(theme.border)
    expect(component.dayLabel.firstDay).toBe(1)
    expect(component.dayLabel).not.toHaveProperty('nameMap')
    expect(component.monthLabel.show).toBe(false)
    expect(component.yearLabel.show).toBe(false)
    expect(component).not.toHaveProperty('bottom')
    expect(component).not.toHaveProperty('right')
  })

  it('passes through explicit placement, colors and labels', () => {
    const dayNames = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
    const component = buildCalendarComponent(
      {
        range: '2024-01',
        orient: 'vertical',
        top: 10,
        left: 20,
        bottom: 30,
        right: 40,
        firstDay: 0,
        dayNames,
        showMonthLabel: true,
        showYearLabel: true,
        cellColor: '#abc',
        borderColor: '#def',
      },
      layout,
      theme
    )
    expect(component).toMatchObject({
      orient: 'vertical',
      top: 10,
      left: 20,
      bottom: 30,
      right: 40,
      itemStyle: { color: '#abc', borderColor: '#def' },
      splitLine: { lineStyle: { color: '#def' } },
      dayLabel: { firstDay: 0, nameMap: dayNames },
      monthLabel: { show: true },
      yearLabel: { show: true },
    })
  })
})

describe('buildDayNumberSeries', () => {
  const layout = layoutFor({ range: '2024-02', cellSize: 60 })

  it('returns nothing without a calendar or when day numbers are off', () => {
    expect(buildDayNumberSeries(undefined, layout, theme)).toEqual([])
    expect(
      buildDayNumberSeries(
        { range: '2024-02', showDayNumbers: false },
        layout,
        theme
      )
    ).toEqual([])
  })

  it('adds one label per day in the range', () => {
    const [series] = buildDayNumberSeries({ range: '2024-02' }, layout, theme)
    expect(series.data).toHaveLength(29)
    expect(series.data[0]).toEqual(['2024-02-01', 0, 1])
    expect(series.data[28]).toEqual(['2024-02-29', 0, 29])
    expect(series.label.formatter({ data: ['2024-02-05', 0, 5] })).toBe('5')
    expect(series.label.offset).toEqual([
      -30 + layout.dayInset,
      -30 + layout.dayInset,
    ])
  })

  it('has no labels for an unparseable range', () => {
    const [series] = buildDayNumberSeries({ range: 'nope' }, layout, theme)
    expect(series.data).toEqual([])
  })
})

describe('buildPieOption with a calendar or geo', () => {
  it('places one pie per dated series on the calendar', () => {
    const option = buildPieOption({
      ...baseParams,
      width: 700,
      height: 500,
      calendar: { range: '2024-01' },
      series: [
        { date: '2024-01-02', data: [{ label: 'A', value: 1 }] },
        { date: '2024-01-03', data: [{ label: 'B', value: 2 }] },
      ],
    }) as {
      calendar: { range: string }
      series: { type: string; coordinateSystem?: string }[]
    }
    expect(option.calendar.range).toBe('2024-01')
    expect(option.series[0].type).toBe('scatter')
    const pies = option.series.filter(s => s.type === 'pie')
    expect(pies).toHaveLength(2)
    pies.forEach(p => expect(p.coordinateSystem).toBe('calendar'))
  })

  it('adds a geo component with theme defaults', () => {
    const option = buildPieOption({
      ...baseParams,
      geo: { map: 'world' },
      series: [{ center: [10, 20], data: [{ label: 'A', value: 1 }] }],
    }) as {
      geo: Record<string, unknown>
      series: { coordinateSystem?: string }[]
    }
    expect(option.geo).toMatchObject({
      map: 'world',
      roam: false,
      silent: true,
      layoutCenter: ['50%', '50%'],
      layoutSize: '92%',
      itemStyle: { areaColor: expect.any(String) },
    })
    expect(option.geo).not.toHaveProperty('aspectScale')
    expect(option.series[0].coordinateSystem).toBe('geo')
  })

  it('passes geo overrides through', () => {
    const option = buildPieOption({
      ...baseParams,
      geo: {
        map: 'world',
        roam: true,
        layoutCenter: ['40%', '60%'],
        layoutSize: 300,
        aspectScale: 0.8,
        areaColor: '#eee',
        borderColor: '#ccc',
      },
    }) as { geo: Record<string, unknown> }
    expect(option.geo).toMatchObject({
      roam: true,
      silent: false,
      layoutCenter: ['40%', '60%'],
      layoutSize: 300,
      aspectScale: 0.8,
      itemStyle: { areaColor: '#eee', borderColor: '#ccc' },
    })
  })

  it('prefixes the tooltip with the series name for multiple series', () => {
    const option = buildPieOption({
      ...baseParams,
      series: [
        { name: 'North', data: [{ label: 'A', value: 1 }] },
        { name: 'South', data: [{ label: 'A', value: 3 }] },
      ],
    }) as {
      tooltip: { formatter: (p: Record<string, unknown>) => string }
    }
    expect(
      option.tooltip.formatter({
        name: 'A',
        value: 1,
        percent: 25,
        seriesName: 'North',
      })
    ).toBe('North · A: 1 (25%)')
  })
})
