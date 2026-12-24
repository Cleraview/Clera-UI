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

const groupOf = page =>
  page.title.includes('/') ? page.title.split('/')[0] : undefined

const overviewCandidates = group => [
  group,
  `${group} Index`,
  `${group}/Overview`,
]

export const landingPages = pages => {
  const titles = new Set(pages.map(page => page.title))
  return new Map(
    [...new Set(pages.map(groupOf).filter(Boolean))]
      .map(group => [group, overviewCandidates(group).find(t => titles.has(t))])
      .filter(([, title]) => title)
  )
}

export const buildNav = (pages, slugOf) => {
  const byTitle = new Map(pages.map(page => [page.title, page]))
  const groups = [...new Set(pages.map(groupOf).filter(Boolean))]
  const overviews = landingPages(pages)
  const overviewTitles = new Set(overviews.values())

  const link = page => {
    const status = statusOf(page.tags)
    return { href: `/${page.slug}/`, ...(status ? { status } : {}) }
  }

  const toItem = node => {
    const children = [...node.children.values()].map(toItem)
    return {
      id: slugOf(node.key),
      label: node.name,
      ...(node.page ? link(node.page) : {}),
      ...(children.length ? { children } : {}),
    }
  }

  const top = pages
    .filter(page => !groupOf(page) && !overviewTitles.has(page.title))
    .map(page => ({ id: slugOf(page.title), label: page.title, ...link(page) }))

  const sections = groups.map(group => {
    const root = { children: new Map() }
    for (const page of pages) {
      if (groupOf(page) !== group || overviewTitles.has(page.title)) continue
      let node = root
      let key = group
      for (const part of page.title.split('/').slice(1)) {
        key = `${key}/${part}`
        if (!node.children.has(part))
          node.children.set(part, { name: part, key, children: new Map() })
        node = node.children.get(part)
      }
      node.page = page
    }
    const items = [...root.children.values()].map(toItem)
    const overview = overviews.get(group)
    return {
      id: slugOf(group),
      label: group,
      ...(overview ? { href: `/${byTitle.get(overview).slug}/` } : {}),
      collapsible: true,
      items,
    }
  })

  return [{ id: 'start', items: top }, ...sections].filter(
    section => section.items.length
  )
}
