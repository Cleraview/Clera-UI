import type { FC } from 'react'
import { cn } from '@/utils/tailwind'
import { styles } from './styles'
import type { TextRange } from './types'

export interface HighlightedTextProps {
  text: string
  ranges?: TextRange[]
  className?: string
  markClassName?: string
}

const normalize = (ranges: TextRange[], length: number) =>
  ranges
    .map(
      ([start, end]): TextRange => [
        Math.max(0, Math.min(start, length)),
        Math.max(0, Math.min(end, length)),
      ]
    )
    .filter(([start, end]) => end > start)
    .sort((a, b) => a[0] - b[0])
    .reduce<TextRange[]>((merged, range) => {
      const last = merged.at(-1)
      if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1])
      else merged.push([...range])
      return merged
    }, [])

export const HighlightedText: FC<HighlightedTextProps> = ({
  text,
  ranges = [],
  className,
  markClassName,
}) => {
  const parts: React.ReactNode[] = []
  let cursor = 0
  for (const [start, end] of normalize(ranges, text.length)) {
    if (start > cursor) parts.push(text.slice(cursor, start))
    parts.push(
      <mark key={start} className={cn(styles.mark, markClassName)}>
        {text.slice(start, end)}
      </mark>
    )
    cursor = end
  }
  if (cursor < text.length) parts.push(text.slice(cursor))
  return <span className={className}>{parts}</span>
}
