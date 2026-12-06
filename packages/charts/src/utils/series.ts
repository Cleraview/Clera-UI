import { withAlpha } from './colors'

export type ChartCurve = 'smooth' | 'straight' | 'stepped'

export function gradientFill(color: string) {
  return {
    type: 'linear' as const,
    x: 0,
    y: 0,
    x2: 0,
    y2: 1,
    colorStops: [
      { offset: 0, color: withAlpha(color, 0.32) },
      { offset: 1, color: withAlpha(color, 0.02) },
    ],
  }
}

export function curveProps(curve: ChartCurve) {
  if (curve === 'smooth') return { smooth: true as const }
  if (curve === 'stepped') return { step: 'end' as const }
  return { smooth: false as const }
}

export const toArray = <T>(value: T | T[] | undefined): T[] =>
  value == null ? [] : Array.isArray(value) ? value : [value]

export const valueOf = (v: unknown): number =>
  Array.isArray(v) ? Number(v[1]) : Number(v)
