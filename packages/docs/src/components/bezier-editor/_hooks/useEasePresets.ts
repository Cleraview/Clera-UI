import { useEffect, useState } from 'react'
import type { BezierPoints } from '@/components/bezier-editor/_utils/cubicBezier'
import { CSS_KEYWORD_CURVES } from '@/components/bezier-editor/_utils/cssKeywordCurves'
import {
  easeTokenLabel,
  readEaseTokenNames,
} from '@/components/bezier-editor/_utils/easeTokens'
import { resolveEasing } from '@/components/bezier-editor/_utils/resolveEasing'

export interface EasePreset {
  label: string
  value: string
  points: BezierPoints
  group: 'token' | 'css'
}

const startCase = (text: string) =>
  text
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

const KEYWORD_PRESETS: EasePreset[] = Object.entries(CSS_KEYWORD_CURVES).map(
  ([keyword, points]) => ({
    label: startCase(keyword),
    value: keyword,
    points,
    group: 'css',
  })
)

const readTokenPresets = (): EasePreset[] =>
  readEaseTokenNames(document).flatMap(name => {
    const value = `var(${name})`
    const points = resolveEasing(value, document.documentElement)
    if (!points) return []
    return [{ label: easeTokenLabel(name), value, points, group: 'token' }]
  })

export const useEasePresets = () => {
  const [presets, setPresets] = useState<EasePreset[]>(KEYWORD_PRESETS)
  useEffect(() => {
    setPresets([...readTokenPresets(), ...KEYWORD_PRESETS])
  }, [])
  return presets
}
