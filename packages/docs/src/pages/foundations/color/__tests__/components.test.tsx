import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import {
  ChartLegend,
  ColumnChart,
  DonutChart,
  LineChart,
  PaletteRamp,
  StackedColumnChart,
  StatusTones,
  SwatchSearch,
  SwatchTable,
  SwatchProvider,
  VisionPreview,
  CopyCode,
} from '@/pages/foundations/color/_components'
import { chartVar } from '@/pages/foundations/color/_utils/chartVar'
import { niceMax } from '@/pages/foundations/color/_utils/chartScale'
import { spreadLabels } from '@/pages/foundations/color/_utils/spreadLabels'

describe('chartVar', () => {
  it('maps short names to chart variables and keeps raw colors', () => {
    expect(chartVar('categorical-1')).toBe('var(--chart-ds-categorical-1)')
    expect(chartVar('var(--x)')).toBe('var(--x)')
    expect(chartVar('#fff')).toBe('#fff')
  })
})

describe('niceMax', () => {
  it('rounds up to a step that splits evenly into grid lines', () => {
    expect(niceMax(74)).toBe(80)
    expect(niceMax(128)).toBe(160)
    expect(niceMax(44000)).toBe(60000)
    expect(niceMax(0)).toBe(4)
  })
})

describe('spreadLabels', () => {
  it('pushes labels apart that would overlap', () => {
    expect(spreadLabels([50, 45, 100])).toEqual([58, 45, 100])
  })
})

describe('mini charts', () => {
  it('draws one bar per datum with its label', () => {
    const { container } = render(
      <ColumnChart
        label="Sign-ups"
        data={[
          { label: 'Mar', value: 4, color: 'brand' },
          { label: 'Apr', value: 6, color: 'neutral', opacity: 0.5 },
        ]}
        showValues
      />
    )
    expect(screen.getByRole('img', { name: 'Sign-ups' })).toBeInTheDocument()
    const bars = container.querySelectorAll('path')
    expect(bars).toHaveLength(2)
    expect(bars[0]).toHaveAttribute('fill', 'var(--chart-ds-brand)')
    expect(bars[1]).toHaveAttribute('opacity', '0.5')
    expect(screen.getByText('Apr')).toBeInTheDocument()
  })

  it('dims everything but the focused segment', () => {
    const { container } = render(
      <StackedColumnChart
        label="Revenue"
        categories={['Q1', 'Q2']}
        series={[
          { label: 'Pro', color: 'categorical-1', values: [1, 2] },
          { label: 'Team', color: 'categorical-2', values: [1, 2] },
        ]}
        focus={{ series: 0, category: 1, color: 'categorical-1-hovered' }}
      />
    )
    const rects = Array.from(container.querySelectorAll('rect'))
    const focused = rects.filter(rect => rect.getAttribute('opacity') === '1')
    expect(focused).toHaveLength(1)
    expect(focused[0]).toHaveAttribute(
      'fill',
      'var(--chart-ds-categorical-1-hovered)'
    )
    expect(
      rects.filter(rect => rect.getAttribute('opacity') === '0.15')
    ).toHaveLength(3)
  })

  it('dashes dashed lines and labels line ends', () => {
    const { container } = render(
      <LineChart
        label="Plans"
        categories={['Jan', 'Feb']}
        endLabels
        series={[
          { label: 'Pro', color: 'categorical-1', values: [1, 2] },
          { label: 'Goal', color: 'neutral', values: [2, 2], dashed: true },
        ]}
      />
    )
    expect(container.querySelector('[stroke-dasharray="5 4"]')).not.toBeNull()
    expect(screen.getByText('Goal')).toBeInTheDocument()
  })

  it('draws a slice per segment', () => {
    const { container } = render(
      <DonutChart
        label="Sources"
        data={[
          { label: 'Search', value: 3, color: 'categorical-1' },
          { label: 'Other', value: 1, color: 'neutral' },
        ]}
      />
    )
    expect(container.querySelectorAll('circle')).toHaveLength(2)
  })

  it('lists legend items', () => {
    render(<ChartLegend items={[{ label: 'Pro', color: 'brand' }]} />)
    expect(screen.getByRole('listitem')).toHaveTextContent('Pro')
  })
})

describe('CopyCode', () => {
  it('copies its value', async () => {
    const writeText = jest.fn().mockResolvedValue(undefined)
    Object.assign(navigator, { clipboard: { writeText } })
    render(<CopyCode value="bg-ds-info" />)
    fireEvent.click(screen.getByRole('button', { name: 'Copy bg-ds-info' }))
    expect(writeText).toHaveBeenCalledWith('bg-ds-info')
    await waitFor(() =>
      expect(
        document.querySelector('[data-clera-announcer]')
      ).toHaveTextContent('Copied bg-ds-info')
    )
    expect(
      screen.getByRole('button', { name: 'Copy bg-ds-info' })
    ).toBeInTheDocument()
  })
})

describe('palette', () => {
  it('renders every step of a family', () => {
    render(<PaletteRamp family="violet" />)
    const list = screen.getByRole('list', { name: 'violet palette' })
    expect(list.querySelectorAll('li')).toHaveLength(11)
    expect(
      screen.getByRole('button', { name: 'Copy #7008E7' })
    ).toBeInTheDocument()
  })

  it('renders nothing for an unknown family', () => {
    const { container } = render(<PaletteRamp family="nope" />)
    expect(container).toBeEmptyDOMElement()
  })

  it('renders the status tones', () => {
    render(<StatusTones />)
    expect(
      screen.getByRole('list', { name: 'Status tones' }).children.length
    ).toBeGreaterThan(0)
  })
})

describe('swatches', () => {
  beforeEach(() => {
    const style = document.createElement('style')
    style.textContent = `:root { --text-color-ds-default: #172b4d; --background-color-ds-info: #e9f2fe; }`
    document.head.appendChild(style)
  })

  afterEach(() => {
    document.head.innerHTML = ''
  })

  it('filters every table with one search', async () => {
    render(
      <SwatchProvider>
        <SwatchSearch />
        <SwatchTable group="Text" />
        <SwatchTable group="Background" />
      </SwatchProvider>
    )
    expect(await screen.findByText('text-ds-default')).toBeInTheDocument()
    expect(screen.getByText('bg-ds-info')).toBeInTheDocument()
    expect(
      screen.getByText('2 tokens', { selector: '[role="status"]' })
    ).toBeInTheDocument()
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'info' },
    })
    expect(screen.queryByText('text-ds-default')).not.toBeInTheDocument()
    expect(screen.getByText('No tokens match your search.')).toBeInTheDocument()
    expect(
      screen.getByText('1 token', { selector: '[role="status"]' })
    ).toBeInTheDocument()
  })

  it('works on its own without a provider', async () => {
    render(<SwatchTable tokens={['--background-color-ds-info']} />)
    expect(await screen.findByText('bg-ds-info')).toBeInTheDocument()
  })
})

describe('VisionPreview', () => {
  it('switches the simulated vision mode', () => {
    render(<VisionPreview />)
    const typical = screen.getByRole('button', { name: 'Typical' })
    const deutan = screen.getByRole('button', { name: 'Deuteranopia' })
    expect(typical).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(deutan)
    expect(deutan).toHaveAttribute('aria-pressed', 'true')
    expect(typical).toHaveAttribute('aria-pressed', 'false')
    expect(document.querySelector('p[role="status"]')).toHaveTextContent(
      'Green cones missing'
    )
  })
})
