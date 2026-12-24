import fs from 'fs'
import path from 'path'

export const packageSrcOf = file => {
  let current = path.dirname(file)
  while (current !== path.dirname(current)) {
    if (
      fs.existsSync(path.join(current, 'package.json')) &&
      fs.existsSync(path.join(current, 'src'))
    )
      return path.join(current, 'src')
    current = path.dirname(current)
  }
  throw new Error(`No package for ${file}`)
}

export const resolveImport = (from, request) => {
  const base = request.startsWith('@/')
    ? path.join(packageSrcOf(from), request.slice(2))
    : path.resolve(path.dirname(from), request)
  const candidates = ['', '.tsx', '.ts', '/index.tsx', '/index.ts'].map(
    ext => base + ext
  )
  return candidates.find(
    file => fs.existsSync(file) && fs.statSync(file).isFile()
  )
}
