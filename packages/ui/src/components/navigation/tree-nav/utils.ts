export interface TreeNavNode {
  id: string
  href?: string
  children?: TreeNavNode[]
}

export const normalizeHref = (href: string) => {
  const path = href.split(/[?#]/)[0]
  return path.length > 1 ? path.replace(/\/+$/, '') : path
}

export const findTrail = (
  nodes: readonly TreeNavNode[],
  href: string | undefined
): string[] => {
  if (!href) return []
  const target = normalizeHref(href)
  for (const node of nodes) {
    if (node.href && normalizeHref(node.href) === target) return [node.id]
    const inner = findTrail(node.children ?? [], href)
    if (inner.length) return [node.id, ...inner]
  }
  return []
}
