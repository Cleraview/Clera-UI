import React from 'react'
import type { TOCItem } from '../blocks/TableOfContents'

export interface DocTabEntry {
  id: string
  headingIds: string[]
}

const flattenToc = (items: TOCItem[]): string[] =>
  items.flatMap(item => [
    item.id,
    ...(item.children ? flattenToc(item.children) : []),
  ])

const isTocItems = (value: unknown): value is TOCItem[] =>
  Array.isArray(value) &&
  value.every(
    item =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as TOCItem).id === 'string'
  )

export const collectHeadingIds = (node: React.ReactNode): string[] =>
  React.Children.toArray(node).flatMap(child => {
    if (
      !React.isValidElement<{ items?: unknown; children?: React.ReactNode }>(
        child
      )
    )
      return []
    const { items, children } = child.props
    return [
      ...(isTocItems(items) ? flattenToc(items) : []),
      ...collectHeadingIds(children),
    ]
  })

export const resolveTab = (
  hash: string,
  tabs: DocTabEntry[]
): { tab: string; heading?: string } | null => {
  const target = decodeURIComponent(hash.replace(/^#/, ''))
  if (!target) return null
  const byId = tabs.find(tab => tab.id === target)
  if (byId) return { tab: byId.id }
  const byHeading = tabs.find(tab => tab.headingIds.includes(target))
  return byHeading ? { tab: byHeading.id, heading: target } : null
}

export const hostWindow = (): Window => {
  try {
    if (window.parent !== window && window.parent.location.href)
      return window.parent
  } catch {
    return window
  }
  return window
}

export const writeHash = (id: string) => {
  const host = hostWindow()
  const url = new URL(host.location.href)
  url.hash = id
  host.history.replaceState(host.history.state, '', url.toString())
}
