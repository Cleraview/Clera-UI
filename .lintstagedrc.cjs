const path = require('path')

const workspaceOf = file => {
  const parts = path.relative(process.cwd(), file).split(path.sep)
  return parts[0] === 'packages' || parts[0] === 'apps'
    ? `${parts[0]}/${parts[1]}`
    : null
}

const groupByWorkspace = files => {
  const groups = new Map()
  for (const file of files) {
    const dir = workspaceOf(file)
    if (!dir) continue
    if (!groups.has(dir)) groups.set(dir, [])
    groups.get(dir).push(file)
  }
  return groups
}

const hasScript = (dir, name) => {
  try {
    return Boolean(require(path.resolve(dir, 'package.json')).scripts?.[name])
  } catch {
    return false
  }
}

const packageName = dir => require(path.resolve(dir, 'package.json')).name

const quote = files => files.map(file => JSON.stringify(file)).join(' ')

module.exports = {
  'packages/*/src/**/*.{ts,tsx}': files => {
    const groups = groupByWorkspace(files)
    const filters = [...groups.keys()]
      .map(dir => `--filter=...${packageName(dir)}`)
      .join(' ')
    return [
      `pnpm turbo run type-check ${filters} --output-logs=errors-only`,
      ...[...groups].map(
        ([dir, dirFiles]) =>
          `pnpm --dir ${dir} exec jest --bail --findRelatedTests --passWithNoTests ${quote(dirFiles)}`
      ),
    ]
  },
  '**/*.{mjs,js,ts,tsx}': files =>
    [
      ...groupByWorkspace(
        files.filter(file => file.includes(`${path.sep}src${path.sep}`))
      ),
    ]
      .filter(([dir]) => hasScript(dir, 'lint'))
      .map(
        ([dir, dirFiles]) =>
          `pnpm --dir ${dir} exec eslint --cache --no-warn-ignored ${quote(dirFiles)}`
      ),
}
