import { resolveAxisName } from './axis'
import type {
  AxisNamePlacement,
  AxisNameOrientation,
  ValueAxisPosition,
  ValueAxisNamePosition,
} from './axis'

export interface ValueAxisInput {
  id?: string | number
  name?: string
  side?: ValueAxisPosition
  position?: ValueAxisNamePosition
  orientation?: AxisNameOrientation
  min?: number
  max?: number
  inverse?: boolean
  format?: (value: number) => string
  color?: string
}

export interface NormalizedValueAxis {
  key: string
  name?: string
  side: ValueAxisPosition
  position: ValueAxisNamePosition
  orientation?: AxisNameOrientation
  min?: number
  max?: number
  inverse: boolean
  format: (value: number) => string
  color?: string
}

export type SeriesAxisRef = string | number | undefined

export type GridSide = 'left' | 'right' | 'top' | 'bottom'

const AXIS_OFFSET_STEP = 52

export function normalizeValueAxes(
  input: ValueAxisInput[] | undefined,
  fallback: { format: (value: number) => string; min?: number; max?: number }
): NormalizedValueAxis[] {
  if (!input?.length) {
    return [
      {
        key: 'left',
        side: 'left',
        position: 'top',
        min: fallback.min,
        max: fallback.max,
        inverse: false,
        format: fallback.format,
      },
    ]
  }
  return input.map((a, i) => ({
    key: String(a.id ?? i),
    name: a.name,
    side: a.side ?? 'left',
    position: a.position ?? 'top',
    orientation: a.orientation,
    min: a.min,
    max: a.max,
    inverse: a.inverse ?? false,
    format: a.format ?? fallback.format,
    color: a.color,
  }))
}

export function computeAxisOffsets(
  axes: NormalizedValueAxis[]
): Map<string, number> {
  const offsets = new Map<string, number>()
  ;(['left', 'right'] as const).forEach(side => {
    let k = 0
    axes.forEach(a => {
      if (a.side === side) {
        offsets.set(a.key, k * AXIS_OFFSET_STEP)
        k++
      }
    })
  })
  return offsets
}

export function createSeriesAxisResolver(axes: NormalizedValueAxis[]) {
  const byKey = new Map(axes.map((a, i) => [a.key, i]))
  const firstOnSide = (side: ValueAxisPosition) => {
    const index = axes.findIndex(a => a.side === side)
    return index >= 0 ? index : 0
  }
  return (ref: SeriesAxisRef): number => {
    if (ref == null) return 0
    if (typeof ref === 'number') return ref >= 0 && ref < axes.length ? ref : 0
    if (byKey.has(ref)) return byKey.get(ref) as number
    if (ref === 'right' || ref === 'left') return firstOnSide(ref)
    return 0
  }
}

export function placeValueAxisNames(
  axes: NormalizedValueAxis[],
  offsets: Map<string, number>,
  enabled = true
): (AxisNamePlacement | undefined)[] {
  return axes.map(a =>
    enabled && a.name
      ? resolveAxisName(a.position, {
          orientation: 'vertical',
          side: a.side,
          inverse: a.inverse,
          rotation: a.orientation,
          labelExtent: 44 + (offsets.get(a.key) ?? 0),
          nameWidth: Math.ceil(a.name.length * 6.5),
        })
      : undefined
  )
}

export interface MultiAxisReserveInput {
  axes: NormalizedValueAxis[]
  offsets: Map<string, number>
  placements: (AxisNamePlacement | undefined)[]
  categoryPlacement?: AxisNamePlacement
  sideGutter: number
}

export function createMultiAxisReserve({
  axes,
  offsets,
  placements,
  categoryPlacement,
  sideGutter,
}: MultiAxisReserveInput) {
  return (side: GridSide): number => {
    let reserve =
      categoryPlacement?.reserveSide === side ? categoryPlacement.reserve : 0
    placements.forEach((p, i) => {
      if (p?.reserveSide === side) {
        reserve = Math.max(reserve, p.reserve + (offsets.get(axes[i].key) ?? 0))
      }
    })
    if (side === 'left' || side === 'right') {
      const maxOffset = axes.reduce(
        (o, a) => (a.side === side ? Math.max(o, offsets.get(a.key) ?? 0) : o),
        0
      )
      if (maxOffset > 0) reserve = Math.max(reserve, maxOffset + sideGutter)
    }
    return reserve
  }
}
