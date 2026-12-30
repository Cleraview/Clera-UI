const fs = require('fs')
const path = require('path')

const FORMATS = ['es', 'lib']
const SOURCE_DIR = path.resolve(__dirname, '../src')
const TEST_FOLDER = /[\\/]__(tests|stories|mocks)__[\\/]/

const format = process.env.BUILT_FORMAT
if (!FORMATS.includes(format))
  throw new Error(`Set BUILT_FORMAT to one of: ${FORMATS.join(', ')}`)

const builtDir = path.resolve(__dirname, '../dist', format)
if (!fs.existsSync(path.join(builtDir, 'index.js')))
  throw new Error(`${builtDir} is missing. Run pnpm --filter @clera/ui bundle`)

const isSource = file =>
  file.startsWith(SOURCE_DIR + path.sep) &&
  /\.tsx?$/.test(file) &&
  !TEST_FOLDER.test(file)

module.exports = (request, options) => {
  const file = options.defaultResolver(request, options)
  if (!isSource(file)) return file

  const built = path
    .join(builtDir, path.relative(SOURCE_DIR, file))
    .replace(/\.tsx?$/, '.js')
  if (!fs.existsSync(built)) throw new Error(`${built} is not in the build`)
  return built
}
