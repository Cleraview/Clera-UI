import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const WORKSPACE_ROOT = path.resolve(__dirname, '../..')
const PACKAGES_ROOT = path.join(WORKSPACE_ROOT, 'packages')

const findPackageSrc = dir => {
  let current = dir
  while (current && current !== path.dirname(current)) {
    if (
      fs.existsSync(path.join(current, 'package.json')) &&
      fs.existsSync(path.join(current, 'src'))
    ) {
      return path.join(current, 'src')
    }
    current = path.dirname(current)
  }
  return null
}

const fromSource = {
  transpilePackages: ['@clera/ui', '@clera/tokens'],
  outputFileTracingRoot: WORKSPACE_ROOT,
  webpack: (config, { webpack }) => {
    config.plugins.push(
      new webpack.NormalModuleReplacementPlugin(/^@\//, resource => {
        const context = resource.context ?? ''
        if (!context.startsWith(PACKAGES_ROOT)) return
        const src = findPackageSrc(context)
        if (src) resource.request = path.join(src, resource.request.slice(2))
      })
    )
    return config
  },
}

const fromPackage = {
  outputFileTracingRoot: __dirname,
}

export default process.env.CLERA_UI_PACKED ? fromPackage : fromSource
