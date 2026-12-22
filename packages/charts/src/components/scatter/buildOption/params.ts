import type {
  LegendPosition,
  LegendIcon,
  LegendAlign,
  LegendStyleOverrides,
} from '@charts/utils'
import type {
  ScatterSeries,
  ScatterPalette,
  ScatterXAxis,
  ScatterYAxis,
  ScatterStep,
  ScatterAggregate,
  ScatterView,
} from '../types'

export interface BuildScatterOptionParams {
  series: ScatterSeries[]
  title?: string
  subtitle?: string
  showCrosshair?: boolean
  palette: ScatterPalette
  symbolSize: number
  xAxis?: ScatterXAxis
  yAxis?: ScatterYAxis
  columns: number
  width: number
  gridLines: boolean
  showTooltip: boolean
  showLegend?: boolean
  legendPosition: LegendPosition
  legendIcon?: LegendIcon
  legendAlign?: LegendAlign
  legendStyle?: LegendStyleOverrides
  highlightOnHover: boolean
  formatValue: (value: number) => string
  animate: boolean
  emptyMessage: string
  steps?: ScatterStep[]
  autoPlay: boolean
  playInterval: number
  aggregate?: ScatterAggregate
  view?: ScatterView
  transitionDuration?: number
}
