import fs from 'fs'
import path from 'path'

export const publishedPackages = repoRoot => {
  const root = path.join(repoRoot, 'packages')
  return fs
    .readdirSync(root, { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .flatMap(entry => {
      const file = path.join(root, entry.name, 'package.json')
      if (!fs.existsSync(file)) return []
      const manifest = JSON.parse(fs.readFileSync(file, 'utf8'))
      if (manifest.private || !manifest.name) return []
      return [{ dir: entry.name, name: manifest.name }]
    })
}
