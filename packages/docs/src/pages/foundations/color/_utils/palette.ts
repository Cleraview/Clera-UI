import { contrastRatio, parseColor, toHex, type Rgb } from '@tokens/contrast'
import palette from '@/pages/foundations/color/_data/palette.json'

export interface PaletteStep {
  step: string
  value: string
  light: string[]
  dark: string[]
}

export interface PaletteFamily {
  name: string
  steps: PaletteStep[]
}

export interface PaletteTone {
  value: string
  light: string[]
  dark: string[]
}

export const FAMILIES = palette.families as PaletteFamily[]
export const TONES = palette.tones as PaletteTone[]

const WHITE: Rgb = [255, 255, 255]
const BLACK: Rgb = [0, 0, 0]

export const rgbOf = (value: string): Rgb => {
  const [red, green, blue] = parseColor(value)
  return [red, green, blue]
}

export const hexOf = (value: string) => toHex(rgbOf(value)).toUpperCase()

export const labelContrast = (value: string) => {
  const rgb = rgbOf(value)
  const white = contrastRatio(rgb, WHITE)
  const black = contrastRatio(rgb, BLACK)
  return white >= black
    ? { ink: 'white' as const, ratio: white }
    : { ink: 'black' as const, ratio: black }
}

export const familyOf = (name: string) =>
  FAMILIES.find(family => family.name === name)

export const usageCount = (item: { light: string[]; dark: string[] }) =>
  new Set([...item.light, ...item.dark]).size

export const tonesByHue = () =>
  [...TONES].sort((left, blue) => {
    const [ar, ag, ab] = rgbOf(left.value)
    const [br, bg, bb] = rgbOf(blue.value)
    const hue = ([red, green, blue]: Rgb) =>
      Math.atan2(Math.sqrt(3) * (green - blue), 2 * red - green - blue)
    const chroma = ([red, green, blue]: Rgb) =>
      Math.max(red, green, blue) - Math.min(red, green, blue)
    const grayA = chroma([ar, ag, ab]) < 16
    const grayB = chroma([br, bg, bb]) < 16
    if (grayA !== grayB) return grayA ? 1 : -1
    return hue([ar, ag, ab]) - hue([br, bg, bb])
  })
