import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { readPage } from './_utils/readPage.mjs'
import { mdxSources } from './_utils/walk.mjs'

const DOCS_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const PACKAGES_ROOT = path.resolve(DOCS_ROOT, '..')
export const LANDING_DIR = path.join(DOCS_ROOT, '.generated')

export const landingDescriptions = pages =>
  Object.fromEntries(
    pages
      .filter(page => page.description)
      .map(page => [page.title, page.description])
  )

export const buildLanding = () => {
  const pages = mdxSources(PACKAGES_ROOT).map(readPage).filter(Boolean)
  const content = `${JSON.stringify(landingDescriptions(pages), null, 2)}\n`
  const file = path.join(LANDING_DIR, 'landing.json')
  fs.mkdirSync(LANDING_DIR, { recursive: true })
  if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== content)
    fs.writeFileSync(file, content)
  console.log(`docs landing: ${pages.length} page descriptions`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) buildLanding()
