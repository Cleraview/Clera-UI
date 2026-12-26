import type {
  LegendPosition,
  LegendIcon,
  LegendAlign,
  LegendStyleOverrides,
} from '@charts/utils'
import type {
  PieDatum,
  PieSeries,
  PiePalette,
  PieCoord,
  PieGeo,
  PieCalendar,
  PieRoseType,
  PieLabelPosition,
  PieLabelAlignTo,
  PieLabelDatum,
} from '../types'

export interface BuildPieOptionParams {
  data: PieDatum[]
  series?: PieSeries[]
  innerRadius?: PieCoord
  outerRadius?: PieCoord
  center?: [PieCoord, PieCoord]
  geo?: PieGeo
  calendar?: PieCalendar
  startAngle: number
  endAngle?: number
  padAngle: number
  borderRadius: number
  roseType: PieRoseType
  palette: PiePalette
  showLabels: boolean
  labelOnHover: boolean
  labelOnClick: boolean
  labelPosition: PieLabelPosition
  labelAlignTo: PieLabelAlignTo
  showLabelLine: boolean
  labelFormatter?: (datum: PieLabelDatum) => string
  showTooltip: boolean
  showLegend?: boolean
  legendPosition: LegendPosition
  legendIcon?: LegendIcon
  legendAlign?: LegendAlign
  legendStyle?: LegendStyleOverrides
  scrollableLegend: boolean
  highlightOnHover: boolean
  selectedMode: false | 'single' | 'multiple'
  formatValue: (value: number) => string
  animate: boolean
  emptyMessage: string
  compact?: boolean
  stacked?: boolean
  width?: number
  height?: number
  revealedIndex?: { seriesIndex: number; dataIndex: number } | null
}

export type SliceParams = {
  name: string
  value: number
  percent: number
  seriesName?: string
}
