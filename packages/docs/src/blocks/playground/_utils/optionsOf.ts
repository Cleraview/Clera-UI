import type { PlaygroundArgType } from '@/utils/playground/playground'

export const optionsOf = (argType: PlaygroundArgType) =>
  (argType.options ?? []).map(option => {
    const value = String(option)
    return { value, label: argType.labels?.[value] ?? value }
  })
