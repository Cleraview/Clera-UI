import fs from 'fs'
import path from 'path'

export const walk = dir =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    if (entry.name === 'node_modules' || entry.name.startsWith('.')) return []
    const full = path.join(dir, entry.name)
    return entry.isDirectory() ? walk(full) : [full]
  })

export const mdxSources = root =>
  walk(root).filter(
    file => file.endsWith('.mdx') && file.includes(`${path.sep}src${path.sep}`)
  )
