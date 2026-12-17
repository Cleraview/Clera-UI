import { renderSidebarItem, type SidebarItemProps } from '../components/SidebarItem'

export default {
  filters: {
    patterns: (item: { tags: string[]; type: string }) =>
      !item.tags?.includes('hidden') &&
      !(item.type === 'story' && item.tags?.includes('docs-playground')),
  },
  renderLabel: (item: SidebarItemProps) => {
    const { tags, type, name, children, storiesImports, id, parent, depth } =
      item
    return renderSidebarItem({
      tags,
      children,
      name,
      storiesImports,
      type,
      id,
      parent,
      depth,
    })
  }
}