import { execFileSync } from 'child_process'

const git = (cwd, args) => {
  try {
    return execFileSync('git', args, {
      cwd,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
  } catch {
    return ''
  }
}

const PR_PATTERN = /\(#(\d+)\)\s*$|Merge pull request #(\d+)/

export const prOf = (cwd, sha) => {
  if (!sha) return undefined
  const match = git(cwd, ['log', '-1', '--format=%s', sha]).match(PR_PATTERN)
  return match ? Number(match[1] ?? match[2]) : undefined
}

export const fullSha = (cwd, sha) =>
  git(cwd, ['rev-parse', '--verify', '--quiet', `${sha}^{commit}`]) || undefined

export const addedCommit = (cwd, file) =>
  git(cwd, ['log', '--diff-filter=A', '--format=%H', '-1', '--', file]) ||
  undefined

export const releaseDate = (cwd, packageName, version, changelogFile) => {
  const tagged = git(cwd, [
    'log',
    '-1',
    '--format=%cs',
    `${packageName}@${version}`,
  ])
  if (tagged) return tagged
  const dates = git(cwd, [
    'log',
    '--format=%cs',
    `-S## ${version}`,
    '--',
    changelogFile,
  ])
  return dates.split('\n').filter(Boolean).at(-1)
}

export const authorOf = (cwd, sha) => {
  if (!sha) return undefined
  const [name, email] = git(cwd, [
    'log',
    '-1',
    '--format=%an%x09%ae',
    sha,
  ]).split('\t')
  return name ? { name, email } : undefined
}

export const filesOf = (cwd, sha) =>
  sha
    ? git(cwd, ['show', '--name-only', '--format=', sha])
        .split('\n')
        .filter(Boolean)
    : []
