import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const packageDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..'
)

export const REPO_DIR = path.resolve(packageDir, '../../..')
export const LIMITS_FILE = path.join(packageDir, 'limits.json')

export const readJson = file => JSON.parse(fs.readFileSync(file, 'utf-8'))

export const writeJson = (file, data) =>
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`)
