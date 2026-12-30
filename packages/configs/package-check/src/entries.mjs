import path from 'node:path'
import { DIST_DIR, readJson } from './files.mjs'

const isScript = ([, target]) => typeof target === 'object'

const listSubpaths = keep =>
  Object.entries(readJson(path.join(DIST_DIR, 'package.json')).exports)
    .filter(keep)
    .map(([subpath]) => subpath)

export const scriptSubpaths = () => listSubpaths(isScript)

export const assetSubpaths = () => listSubpaths(entry => !isScript(entry))

export const toSpecifier = subpath => path.posix.join('@clera/ui', subpath)
