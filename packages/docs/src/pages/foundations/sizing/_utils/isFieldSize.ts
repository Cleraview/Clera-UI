import type { ControlSize } from '@ui/components/_core/sizes'

const FIELD_SIZES = ['sm', 'md', 'lg'] as const

export const isFieldSize = (
  size: ControlSize
): size is (typeof FIELD_SIZES)[number] =>
  (FIELD_SIZES as readonly string[]).includes(size)
