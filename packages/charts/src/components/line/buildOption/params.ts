import type {
  AxisLabelOverride,
  LegendPosition,
  LegendIcon,
  LegendAlign,
  LegendStyleOverrides,
} from '@charts/utils'
import type {
  LineSeries,
  LinePalette,
  LineCurve,
  LineXAxisType,
  LineMarkPoint,
  LineReferenceLine,
  LineMarkArea,
  LineThreshold,
  LineYAxis,
  LineXAxis,
} from '../types'

export interface BuildLineOptionParams {
  categories?: (string | number)[]
  series: LineSeries[]
  xAxisType: LineXAxisType
  curve: LineCurve
  area?: boolean | 'gradient'
  palette: LinePalette
  showSymbol: boolean
  symbolSize: number
  lineWidth: number
  connectNulls: boolean
  min?: number
  max?: number
  showValueAxis: boolean
  gridLines?: boolean
  yAxes?: LineYAxis[]
  xAxis?: LineXAxis
  axisLabelRotate: number
  xAxisLabel?: AxisLabelOverride
  showTooltip: boolean
  tooltipTrigger: 'item' | 'axis'
  showLegend?: boolean
  legendPosition: LegendPosition
  legendIcon?: LegendIcon
  legendAlign?: LegendAlign
  legendStyle?: LegendStyleOverrides
  highlightOnHover: boolean
  threshold?: LineThreshold
  referenceLine?: LineReferenceLine | LineReferenceLine[]
  markArea?: LineMarkArea | LineMarkArea[]
  markPoints: LineMarkPoint[]
  zoom: boolean
  zoomSlider: boolean
  zoomWindow?: [number, number]
  toolbox: boolean
  sparkline: boolean
  formatValue: (value: number) => string
  formatX?: (value: string | number) => string
  animate: boolean
  emptyMessage: string
}
