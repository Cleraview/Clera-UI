import type { HTMLAttributes } from 'react'
import type { ElementRadius } from '@/components/_core/element-config'

export type AspectRatioName = 'square' | 'video' | 'photo' | 'portrait' | 'wide'
export type AspectRatioShape = 'rectangle' | 'circle' | 'ellipse'
export type AspectRatioFit = 'cover' | 'contain'

export interface AspectRatioProps extends HTMLAttributes<HTMLDivElement> {
  ratio?: AspectRatioName | number
  fit?: AspectRatioFit
  rounded?: ElementRadius
  shape?: AspectRatioShape
}
