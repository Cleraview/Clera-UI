const STATUSES = new Set([
  'new',
  'updated',
  'beta',
  'experimental',
  'deprecated',
])

export const statusOf = tags =>
  tags
    .filter(tag => tag.startsWith('status:'))
    .map(tag => tag.slice('status:'.length))
    .find(status => STATUSES.has(status))

const byOrder = order => (a, b) => {
  const ia = order.indexOf(a.name)
  const ib = order.indexOf(b.name)
  if (ia !== -1 || ib !== -1)
    return (ia === -1 ? Infinity : ia) - (ib === -1 ? Infinity : ib)
  return a.name.localeCompare(b.name)
}

const toItem = (node, pathKey, ctx) => {
  const page = ctx.pages.get(pathKey)
  const children = [...node.children.values()]
    .sort(byOrder(ctx.order[pathKey] ?? []))
    .map(child => toItem(child, `${pathKey}/${child.name}`, ctx))
  return {
    id: ctx.slugOf(pathKey),
    label: node.name,
    ...(page ? itemLink(page, ctx) : {}),
    ...(children.length ? { children } : {}),
  }
}

const itemLink = (page, ctx) => {
  const status = statusOf(page.tags)
  return {
    href: `/${page.slug}/`,
    ...(ctx.enabled.has(page.title) ? {} : { disabled: true }),
    ...(status ? { status } : {}),
  }
}

const overviewItem = (title, label, ctx) => {
  const page = ctx.pages.get(title)
  if (!page) return undefined
  return { id: `${ctx.slugOf(title)}--overview`, label, ...itemLink(page, ctx) }
}

export const buildNav = (pages, enabledTitles, nav, slugOf) => {
  const visible = pages.filter(
    page =>
      !page.tags.includes('hidden') &&
      !nav.hidden.some(prefix =>
        prefix.endsWith('/')
          ? page.title.startsWith(prefix)
          : page.title === prefix
      )
  )
  const ctx = {
    pages: new Map(visible.map(page => [page.title, page])),
    enabled: new Set(enabledTitles),
    order: nav.order,
    slugOf,
  }

  const top = nav.top
    .map(title => {
      const page = ctx.pages.get(title)
      return page && { id: slugOf(title), label: title, ...itemLink(page, ctx) }
    })
    .filter(Boolean)

  const sections = nav.sections.map(section => {
    const root = { name: section.title, children: new Map() }
    for (const page of visible) {
      if (!page.title.startsWith(`${section.title}/`)) continue
      if (page.title === section.overview) continue
      let node = root
      for (const part of page.title.split('/').slice(1)) {
        if (!node.children.has(part))
          node.children.set(part, { name: part, children: new Map() })
        node = node.children.get(part)
      }
    }
    const items = [...root.children.values()]
      .sort(byOrder(ctx.order[section.title] ?? []))
      .map(child => toItem(child, `${section.title}/${child.name}`, ctx))
    const overview =
      section.overview && overviewItem(section.overview, 'Overview', ctx)
    return {
      id: slugOf(section.title),
      label: section.title,
      collapsible: false,
      items: overview ? [overview, ...items] : items,
    }
  })

  return [{ id: 'start', items: top }, ...sections].filter(
    section => section.items.length
  )
}
