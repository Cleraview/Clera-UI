import type { ContrastResult } from '@tokens/contrast'
import { toClassName } from '@/pages/foundations/color/_utils/tokens'

export const describeResult = (result: ContrastResult) =>
  `${result.theme === 'dark' ? 'Dark' : 'Light'} theme. ${toClassName(result.foreground)} on ${toClassName(result.background)}: ${result.ratio.toFixed(2)}:1, needs ${result.min}:1 for ${result.kind === 'text' ? 'text' : 'icons and borders'}`
