import {
  isPrimitiveList,
  kindOf,
} from '@editor/utils/playground/playgroundFields'

export type TreeContainer = 'object' | 'array'

export const treeContainerOf = (
  value: unknown,
  hasOptions: boolean
): TreeContainer | undefined => {
  if (Array.isArray(value))
    return isPrimitiveList(value) || hasOptions ? undefined : 'array'
  return kindOf(value) === 'object' ? 'object' : undefined
}

export const childCountLabel = (value: unknown) => {
  if (Array.isArray(value))
    return `${value.length} ${value.length === 1 ? 'item' : 'items'}`
  const count = Object.keys(value as object).length
  return `${count} ${count === 1 ? 'key' : 'keys'}`
}
