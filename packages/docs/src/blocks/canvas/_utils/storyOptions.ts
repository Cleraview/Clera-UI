import type {
  CanvasOptionValue,
  CanvasOptionValues,
} from '@/utils/canvas-preferences/types'

export type CanvasStoryArgs = Record<string, unknown>

type OptionDefault<Value> = Value | ((args: CanvasStoryArgs) => Value)

interface CanvasOptionBase<Value> {
  key: string
  label: string
  default?: OptionDefault<Value>
  args: (value: Value) => CanvasStoryArgs
}

export interface CanvasSwitchOption extends CanvasOptionBase<boolean> {
  type: 'switch'
}

export interface CanvasSelectOption extends CanvasOptionBase<string> {
  type: 'select'
  choices: { value: string; label: string }[]
}

export type CanvasStoryOption = CanvasSwitchOption | CanvasSelectOption

export interface CanvasOptionGroup {
  title: string
  items: CanvasStoryOption[]
}

export interface CanvasParameters {
  options?: CanvasOptionGroup[]
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

const isOption = (value: unknown): value is CanvasStoryOption => {
  if (!isRecord(value)) return false
  if (typeof value.key !== 'string' || typeof value.label !== 'string')
    return false
  if (typeof value.args !== 'function') return false
  if (value.type === 'switch') return true
  return value.type === 'select' && Array.isArray(value.choices)
}

const isGroup = (value: unknown): value is CanvasOptionGroup =>
  isRecord(value) &&
  typeof value.title === 'string' &&
  Array.isArray(value.items) &&
  value.items.every(isOption)

export const readCanvasOptionGroups = (
  parameters: unknown
): CanvasOptionGroup[] => {
  if (!isRecord(parameters) || !isRecord(parameters.canvas)) return []
  const { options } = parameters.canvas as CanvasParameters
  return Array.isArray(options) ? options.filter(isGroup) : []
}

const optionsOf = (groups: CanvasOptionGroup[]) =>
  groups.flatMap(group => group.items)

const fallbackFor = (option: CanvasStoryOption): CanvasOptionValue =>
  option.type === 'switch' ? false : (option.choices[0]?.value ?? '')

const defaultFor = (
  option: CanvasStoryOption,
  initialArgs: CanvasStoryArgs
): CanvasOptionValue => {
  const value =
    typeof option.default === 'function'
      ? option.default(initialArgs)
      : option.default
  return value ?? fallbackFor(option)
}

export const resolveOptionDefaults = (
  groups: CanvasOptionGroup[],
  initialArgs: CanvasStoryArgs
): CanvasOptionValues =>
  Object.fromEntries(
    optionsOf(groups).map(option => [
      option.key,
      defaultFor(option, initialArgs),
    ])
  )

const fitsOption = (option: CanvasStoryOption, value: unknown) => {
  if (option.type === 'switch') return typeof value === 'boolean'
  return option.choices.some(choice => choice.value === value)
}

export const resolveOptionValues = (
  groups: CanvasOptionGroup[],
  defaults: CanvasOptionValues,
  stored: CanvasOptionValues = {}
): CanvasOptionValues =>
  Object.fromEntries(
    optionsOf(groups).map(option => {
      const value = stored[option.key]
      return [
        option.key,
        fitsOption(option, value) ? value : defaults[option.key],
      ]
    })
  )

const argsFor = (option: CanvasStoryOption, value: CanvasOptionValue) =>
  option.type === 'switch'
    ? option.args(Boolean(value))
    : option.args(String(value))

export const resolveOptionArgs = (
  groups: CanvasOptionGroup[],
  values: CanvasOptionValues,
  defaults: CanvasOptionValues
): CanvasStoryArgs =>
  optionsOf(groups)
    .filter(option => values[option.key] !== defaults[option.key])
    .reduce<CanvasStoryArgs>(
      (merged, option) => ({
        ...merged,
        ...argsFor(option, values[option.key]),
      }),
      {}
    )
