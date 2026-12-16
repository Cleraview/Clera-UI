export type ControlSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

export type ControlSizePart =
  | 'text'
  | 'py'
  | 'px'
  | 'squarePx'
  | 'icon'
  | 'gap'
  | 'square'

type ControlSizeSpec = Record<ControlSizePart, string>

export const controlSizes = {
  xs: {
    text: 'text-label-sm',
    py: 'py-0.75',
    px: 'px-2',
    squarePx: 'px-0.75',
    icon: 'size-3',
    gap: 'gap-1',
    square: 'size-6',
  },
  sm: {
    text: 'text-label-sm',
    py: 'py-1.25',
    px: 'px-2.5',
    squarePx: 'px-1.25',
    icon: 'size-3.5',
    gap: 'gap-1.5',
    square: 'size-7',
  },
  md: {
    text: 'text-label-md',
    py: 'py-1.25',
    px: 'px-3',
    squarePx: 'px-1.25',
    icon: 'size-4',
    gap: 'gap-2',
    square: 'size-8',
  },
  lg: {
    text: 'text-label-lg',
    py: 'py-1.75',
    px: 'px-4',
    squarePx: 'px-1.75',
    icon: 'size-4.5',
    gap: 'gap-2',
    square: 'size-10',
  },
  xl: {
    text: 'text-label-xl',
    py: 'py-2.25',
    px: 'px-5',
    squarePx: 'px-2.25',
    icon: 'size-5',
    gap: 'gap-2.5',
    square: 'size-12',
  },
} as const satisfies Record<ControlSize, ControlSizeSpec>

export const controlContent = 'min-h-[1lh]'

export const controlSquareContent = 'min-h-[1lh] min-w-[1lh]'

export const controlWeights = {
  action: 'font-bold! tracking-wide',
  field: 'font-normal',
} as const

export const compactSizes = {
  xs: { text: 'text-label-xs', py: 'py-px', px: 'px-1.5', track: 'h-4' },
  sm: { text: 'text-label-sm', py: 'py-px', px: 'px-1.5', track: 'h-5' },
  md: { text: 'text-label-sm', py: 'py-0.75', px: 'px-2', track: 'h-6' },
  lg: { text: 'text-label-md', py: 'py-0.75', px: 'px-2.5', track: 'h-7' },
  xl: { text: 'text-label-md', py: 'py-1.25', px: 'px-3', track: 'h-8' },
} as const satisfies Record<
  ControlSize,
  { text: string; py: string; px: string; track: string }
>

export type ChoiceSize = 'sm' | 'md' | 'lg'

export const choiceSizes = {
  sm: {
    text: 'text-label-sm',
    box: 'size-3.5',
    mark: 'size-2.5',
    dot: 'size-1.5',
    gap: 'gap-1.5',
  },
  md: {
    text: 'text-label-md',
    box: 'size-4',
    mark: 'size-3',
    dot: 'size-2',
    gap: 'gap-2',
  },
  lg: {
    text: 'text-label-lg',
    box: 'size-5',
    mark: 'size-3.5',
    dot: 'size-2.5',
    gap: 'gap-2.5',
  },
} as const satisfies Record<
  ChoiceSize,
  { text: string; box: string; mark: string; dot: string; gap: string }
>

export const choiceSlot = 'flex h-[1lh] shrink-0 items-center'

export const controlClass = (size: ControlSize, ...parts: ControlSizePart[]) =>
  parts.map(part => controlSizes[size][part]).join(' ')

const pick = <K extends ControlSizePart>(part: K) =>
  Object.fromEntries(
    Object.entries(controlSizes).map(([size, spec]) => [size, spec[part]])
  ) as { [S in ControlSize]: (typeof controlSizes)[S][K] }

export const controlSquares = pick('square')
export const controlTextSizes = pick('text')
export const controlIconSizes = pick('icon')
