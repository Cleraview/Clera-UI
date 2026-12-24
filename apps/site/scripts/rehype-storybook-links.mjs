import fs from 'fs'

const STORYBOOK_LINK = /^(?:\.?\/)?\?path=\/docs\/([^#&]+)(#.*)?$/
const JSX = new Set(['mdxJsxFlowElement', 'mdxJsxTextElement'])

const visit = (node, onNode) => {
  onNode(node)
  for (const child of node.children ?? []) visit(child, onNode)
}

const hrefSlot = node => {
  if (node.type === 'element' && node.tagName === 'a')
    return {
      get: () => node.properties?.href,
      set: value => {
        node.properties.href = value
      },
    }
  if (JSX.has(node.type) && node.name === 'a') {
    const attribute = node.attributes?.find(
      item => item.type === 'mdxJsxAttribute' && item.name === 'href'
    )
    if (attribute)
      return {
        get: () => attribute.value,
        set: value => {
          attribute.value = value
        },
      }
  }
  return undefined
}

export const rehypeStorybookLinks =
  ({ mapFile }) =>
  (tree, file) => {
    const links = JSON.parse(fs.readFileSync(mapFile, 'utf8'))
    visit(tree, node => {
      const slot = hrefSlot(node)
      const href = slot?.get()
      const match = typeof href === 'string' && href.match(STORYBOOK_LINK)
      if (!match) return
      const target = links[match[1]]
      if (!target)
        file.fail(
          `Docs link ${href} points at a page that is not on the site. Fix the link or publish the page.`,
          node
        )
      slot.set(`${target.href}${match[2] ?? ''}`)
    })
  }
