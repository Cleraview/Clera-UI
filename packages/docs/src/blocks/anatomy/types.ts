import type { ReactNode } from 'react'

export interface AnatomyPart {
  slot: string
  description: ReactNode
  index?: number
}

export interface AnatomyProps {
  parts: AnatomyPart[]
  children: ReactNode
  caption?: ReactNode
  className?: string
}

export interface PartMark {
  slot: string
  left: number
  row: number
}
