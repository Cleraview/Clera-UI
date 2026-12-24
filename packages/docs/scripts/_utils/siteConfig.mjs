import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const CONFIG_FILE = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../../ui/src/config/site.ts'
)

export const readSiteConfig = (file = CONFIG_FILE) =>
  Object.fromEntries(
    [
      ...fs
        .readFileSync(file, 'utf8')
        .matchAll(/^\s*(\w+):\s*['"`]([^'"`]*)['"`]/gm),
    ].map(([, key, value]) => [key, value])
  )

export const resolveConfig = (text, config = readSiteConfig()) =>
  text?.replace(/\{config\.(\w+)\}/g, (match, key) => config[key] ?? match)
