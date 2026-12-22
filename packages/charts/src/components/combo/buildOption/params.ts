import type {
  AxisLabelOverride,
  LegendPosition,
  LegendIcon,
  LegendAlign,
  LegendStyleOverrides,
} from '@charts/utils'
import type {
  ComboSeries,
  ComboYAxis,
  ComboXAxis,
  ComboSummaryPie,
} from '../types'

export interface BuildComboOptionParams {
  categories: string[]
  series: ComboSeries[]
  showValues: boolean
  showTooltip: boolean
  showLegend: boolean
  legendPosition: LegendPosition
  legendIcon?: LegendIcon
  legendAlign?: LegendAlign
  legendStyle?: LegendStyleOverrides
  gridLines: boolean
  highlightOnHover: boolean
  barRadius: number
  axisLabelRotate: number
  yAxes?: ComboYAxis[]
  xAxis?: ComboXAxis
  xAxisLabel?: AxisLabelOverride
  summaryPie?: ComboSummaryPie
  activeIndex?: number
  animate: boolean
  emptyMessage: string
}
