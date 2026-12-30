import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const PACKAGE_DIR = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..'
)
export const DIST_DIR = path.resolve(PACKAGE_DIR, '../../ui/dist')
export const PACKED_DIR = path.join(PACKAGE_DIR, '.packed')
export const TARBALL = path.join(PACKED_DIR, 'clera-ui.tgz')

export const readJson = file => JSON.parse(fs.readFileSync(file, 'utf-8'))

export const writeJson = (file, data) =>
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`)

export const requireFile = (file, hint) => {
  if (!fs.existsSync(file)) throw new Error(`${file} is missing. ${hint}`)
}
