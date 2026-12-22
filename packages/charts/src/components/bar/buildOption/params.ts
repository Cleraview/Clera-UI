import type {
  AxisLabelOverride,
  LegendPosition,
  LegendIcon,
  LegendAlign,
  LegendStyleOverrides,
} from '@charts/utils'
import type {
  BarDatum,
  BarSeries,
  BarPalette,
  BarSort,
  BarStackMode,
  BarZoom,
  BarMarkPoint,
  BarAxisBreak,
  BarReferenceLine,
  BarXAxis,
  BarYAxis,
} from '../types'

export interface BuildBarOptionParams {
  data: BarDatum[]
  categories?: string[]
  series?: BarSeries[]
  max?: number
  min?: number
  isHorizontal: boolean
  showValues: boolean
  formatValue: (value: number) => string
  showTooltip: boolean
  tooltipTrigger: 'item' | 'axis'
  axisPointerLabel: boolean
  showValueAxis: boolean
  showLegend?: boolean
  legendPosition: LegendPosition
  legendIcon?: LegendIcon
  legendAlign?: LegendAlign
  legendStyle?: LegendStyleOverrides
  stacked: boolean
  stackMode: BarStackMode
  highlightOnHover: boolean
  showTrack: boolean
  trackColor?: string
  gridLines?: boolean
  palette: BarPalette
  barRadius: number
  barWidth?: number
  sort: BarSort
  referenceLine?: BarReferenceLine | 'average'
  markPoints: BarMarkPoint[]
  axisBreaks: BarAxisBreak[]
  axisBreakExpandable: boolean
  zoom: BarZoom
  zoomSlider: boolean
  selectable: boolean
  axisLabelRotate: number
  xAxis?: BarXAxis
  yAxis?: BarYAxis
  xAxisLabel?: AxisLabelOverride
  animate: boolean
  emptyMessage: string
}
