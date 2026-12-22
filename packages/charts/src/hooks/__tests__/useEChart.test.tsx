import { render, act } from '@testing-library/react'
import * as echarts from 'echarts/core'
import { useEChart } from '@charts/hooks/useEChart'
import { pendingChartFont } from '@charts/utils'

jest.mock('echarts/core', () => ({
  use: jest.fn(),
  init: jest.fn(),
}))

global.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  disconnect: jest.fn(),
}))

function makeMockChart() {
  return {
    setOption: jest.fn(),
    dispose: jest.fn(),
    resize: jest.fn(),
    on: jest.fn(),
    off: jest.fn(),
    getOption: jest.fn(() => ({})),
  }
}

function Chart() {
  const { containerRef } = useEChart({
    buildOption: () => ({ series: [] }),
  })
  return (
    <div ref={containerRef} style={{ fontFamily: 'Satoshi, sans-serif' }} />
  )
}

type FontsMock = {
  check: jest.Mock
  load: jest.Mock
  ready: Promise<unknown>
}

function mockFonts(fonts: FontsMock | undefined) {
  if (!fonts) {
    Reflect.deleteProperty(document, 'fonts')
    return
  }
  Object.defineProperty(document, 'fonts', {
    configurable: true,
    value: fonts,
  })
}

function pendingFonts() {
  let resolve: () => void = () => {}
  const loaded = new Promise<void>(done => {
    resolve = done
  })
  const fonts = {
    check: jest.fn(() => false),
    load: jest.fn(() => loaded),
    ready: loaded,
  }
  return { fonts, resolve }
}

describe('hooks/useEChart web fonts', () => {
  let mockChart: ReturnType<typeof makeMockChart>

  beforeEach(() => {
    jest.clearAllMocks()
    mockChart = makeMockChart()
    ;(echarts.init as jest.Mock).mockReturnValue(mockChart)
  })

  afterEach(() => {
    mockFonts(undefined)
  })

  it('draws right away when the chart font is already loaded', () => {
    mockFonts({
      check: jest.fn(() => true),
      load: jest.fn(),
      ready: Promise.resolve(),
    })
    render(<Chart />)
    expect(mockChart.setOption).toHaveBeenCalled()
  })

  it('draws right away when the browser has no font loading API', () => {
    render(<Chart />)
    expect(mockChart.setOption).toHaveBeenCalled()
  })

  it('waits for the chart font before the first draw', async () => {
    const { fonts, resolve } = pendingFonts()
    mockFonts(fonts)
    render(<Chart />)

    expect(fonts.load).toHaveBeenCalledWith('12px Satoshi, sans-serif')
    expect(mockChart.setOption).not.toHaveBeenCalled()

    await act(async () => resolve())

    expect(mockChart.setOption).toHaveBeenCalled()
  })

  it('draws once the font fails to load', async () => {
    let reject: () => void = () => {}
    const failed = new Promise<void>((_, fail) => {
      reject = () => fail(new Error('network'))
    })
    mockFonts({
      check: jest.fn(() => false),
      load: jest.fn(() => failed),
      ready: Promise.resolve(),
    })
    render(<Chart />)
    expect(mockChart.setOption).not.toHaveBeenCalled()

    await act(async () => reject())

    expect(mockChart.setOption).toHaveBeenCalled()
  })

  it('does not draw after unmount when the font loads late', async () => {
    const { fonts, resolve } = pendingFonts()
    mockFonts(fonts)
    const { unmount } = render(<Chart />)
    unmount()

    await act(async () => resolve())

    expect(mockChart.setOption).not.toHaveBeenCalled()
  })
})

describe('utils/pendingChartFont', () => {
  afterEach(() => mockFonts(undefined))

  it('returns null when the font check throws', () => {
    mockFonts({
      check: jest.fn(() => {
        throw new SyntaxError('bad font')
      }),
      load: jest.fn(),
      ready: Promise.resolve(),
    })
    document.body.style.fontFamily = 'Satoshi'
    expect(pendingChartFont(null)).toBeNull()
    document.body.style.fontFamily = ''
  })

  it('returns null when no font family is set', () => {
    mockFonts({
      check: jest.fn(() => false),
      load: jest.fn(),
      ready: Promise.resolve(),
    })
    expect(pendingChartFont(document.body)).toBeNull()
  })
})
