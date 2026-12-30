import type { HTMLAttributes } from 'react'

const VALUE_KEYS = new Set([
  'type',
  'value',
  'defaultValue',
  'onValueChange',
  'collapsible',
])

type RootHtmlProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'dir' | 'onChange'
>

export const omitOpenValueProps = (props: object): RootHtmlProps =>
  Object.fromEntries(
    Object.entries(props).filter(([key]) => !VALUE_KEYS.has(key))
  )
