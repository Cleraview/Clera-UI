import { fromMarkdown } from 'mdast-util-from-markdown'

const KEEP = ['value', 'url', 'depth', 'ordered', 'lang']

const slim = node => {
  const out = { type: node.type }
  for (const key of KEEP)
    if (node[key] !== undefined && node[key] !== null) out[key] = node[key]
  if (node.children) out.children = node.children.map(slim)
  return out
}

export const markdownTree = text =>
  slim(fromMarkdown(text.trim())).children ?? []
