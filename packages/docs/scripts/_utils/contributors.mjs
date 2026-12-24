const HANDLE = /@([A-Za-z0-9](?:[A-Za-z0-9-]{0,38}))/g
const NOREPLY = /^(?:\d+\+)?([^@]+)@users\.noreply\.github\.com$/i
const META_LINE =
  /^\s*(author|authors|user|pr|pull|pull request|commit|type)\s*:\s*(.+?)\s*$/i

export const handlesIn = text => [
  ...new Set([...text.matchAll(HANDLE)].map(([, handle]) => handle)),
]

export const splitSummaryMeta = summary => {
  const meta = {
    authors: [],
    pr: undefined,
    commit: undefined,
    type: undefined,
  }
  const lines = summary.split('\n').filter(line => {
    const match = line.match(META_LINE)
    if (!match) return true
    const key = match[1].toLowerCase()
    if (key.startsWith('p'))
      meta.pr = Number(match[2].replace(/^#/, '')) || undefined
    else if (key === 'commit') meta.commit = match[2]
    else if (key === 'type') meta.type = match[2].toLowerCase()
    else meta.authors.push(...handlesIn(match[2]))
    return false
  })
  return { summary: lines.join('\n').trim(), ...meta }
}

export const contributorOf = (name, email) => {
  const handle = email?.match(NOREPLY)?.[1]
  if (handle) return { handle }
  return name ? { name } : undefined
}
