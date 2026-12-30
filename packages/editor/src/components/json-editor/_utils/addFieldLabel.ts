import type { Path } from '@editor/utils/playground/playgroundFields'

export const addFieldLabel = (path: Path) => {
  const parent = path[path.length - 1]
  if (parent === undefined) return 'Add field'
  if (typeof parent === 'number') return `Add field to item ${parent + 1}`
  return `Add field to ${parent}`
}
