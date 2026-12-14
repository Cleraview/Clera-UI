const fs = require('fs')
const path = require('path')

const SOURCE_EXTENSIONS = ['.ts', '.tsx', '.js', '.jsx']

const isFile = file => fs.existsSync(file) && fs.statSync(file).isFile()

const splitBare = specifier => {
  const parts = specifier.split('/')
  const size = specifier.startsWith('@') ? 2 : 1
  return {
    name: parts.slice(0, size).join('/'),
    subpath: parts.slice(size).join('/'),
  }
}

const specifyBare = (specifier, filename) => {
  const { name, subpath } = splitBare(specifier)
  if (!subpath || path.extname(subpath)) return null
  const paths = [path.dirname(filename)]
  let manifest
  try {
    manifest = require.resolve(`${name}/package.json`, { paths })
  } catch {
    return null
  }
  if (JSON.parse(fs.readFileSync(manifest, 'utf-8')).exports) return null
  const base = path.join(path.dirname(manifest), subpath)
  if (isFile(`${base}.js`)) return `${specifier}.js`
  if (isFile(path.join(base, 'index.js'))) return `${specifier}/index.js`
  return null
}

const fullySpecify = (specifier, filename) => {
  if (!specifier.startsWith('./') && !specifier.startsWith('../')) {
    return specifyBare(specifier, filename)
  }
  if (
    path.extname(specifier) &&
    !SOURCE_EXTENSIONS.includes(path.extname(specifier))
  ) {
    return null
  }
  const base = path.resolve(path.dirname(filename), specifier)
  if (SOURCE_EXTENSIONS.some(ext => isFile(base + ext)))
    return `${specifier}.js`
  if (SOURCE_EXTENSIONS.some(ext => isFile(path.join(base, `index${ext}`)))) {
    return `${specifier}/index.js`
  }
  return null
}

module.exports = () => ({
  name: 'fully-specified',
  visitor: {
    Program: {
      exit(programPath, state) {
        const filename = state.filename
        if (!filename) return
        const update = source => {
          if (!source) return
          const next = fullySpecify(source.node.value, filename)
          if (next) source.replaceWith({ type: 'StringLiteral', value: next })
        }
        programPath.traverse({
          ImportDeclaration: p => update(p.get('source')),
          ExportNamedDeclaration: p => p.node.source && update(p.get('source')),
          ExportAllDeclaration: p => update(p.get('source')),
          CallExpression: p => {
            const [argument] = p.get('arguments')
            if (p.get('callee').isImport() && argument?.isStringLiteral()) {
              update(argument)
            }
          },
        })
      },
    },
  },
})
