import { Children, isValidElement, type ReactNode } from 'react'

type ElementWithOf = { of?: unknown; children?: ReactNode }

export const findStoryOf = (node: ReactNode): unknown => {
  for (const child of Children.toArray(node)) {
    if (!isValidElement<ElementWithOf>(child)) continue
    if (child.props.of !== undefined) return child.props.of
    const nested = findStoryOf(child.props.children)
    if (nested !== undefined) return nested
  }
  return undefined
}
