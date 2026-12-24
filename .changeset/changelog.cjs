const { execFileSync } = require('child_process')
const {
  getInfo,
  getInfoFromPullRequest,
} = require('@changesets/get-github-info')

const SHORT_SHA = 7
const PR_IN_SUBJECT = /\(#(\d+)\)\s*$|Merge pull request #(\d+)/
const NOREPLY = /^(?:\d+\+)?([^@]+)@users\.noreply\.github\.com$/i

const git = args => {
  try {
    return execFileSync('git', args, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
  } catch {
    return ''
  }
}

const repoOf = options =>
  options?.repo ??
  git(['remote', 'get-url', 'origin']).match(
    /github\.com[:/]([^/]+\/[^/.]+?)(?:\.git)?$/
  )?.[1]

const hasToken = () => {
  if (!process.env.GITHUB_TOKEN && process.env.GH_TOKEN)
    process.env.GITHUB_TOKEN = process.env.GH_TOKEN
  return Boolean(process.env.GITHUB_TOKEN)
}

const commitLink = (repo, sha) =>
  repo
    ? `[\`${sha.slice(0, SHORT_SHA)}\`](https://github.com/${repo}/commit/${sha})`
    : `\`${sha.slice(0, SHORT_SHA)}\``

const pullLink = (repo, pr) =>
  repo ? `[#${pr}](https://github.com/${repo}/pull/${pr})` : `#${pr}`

const userLink = handle => `[@${handle}](https://github.com/${handle})`

const readOverrides = summary => {
  const overrides = { users: [] }
  const text = summary
    .replace(/^\s*(?:pr|pull|pull request):\s*#?(\d+)\s*$/gim, (_, pr) => {
      overrides.pr = Number(pr)
      return ''
    })
    .replace(/^\s*commit:\s*([0-9a-f]{7,40})\s*$/gim, (_, sha) => {
      overrides.commit = sha
      return ''
    })
    .replace(/^\s*type:\s*([a-z0-9]+)\s*$/gim, (_, type) => {
      overrides.type = type.toLowerCase()
      return ''
    })
    .replace(/^\s*(?:author|authors|user):\s*(.+)$/gim, (_, list) => {
      overrides.users.push(
        ...[...list.matchAll(/@?([A-Za-z0-9][A-Za-z0-9-]{0,38})/g)].map(
          ([, user]) => user
        )
      )
      return ''
    })
    .trim()
  return { text, ...overrides }
}

const githubLinks = async (repo, pr, commit) => {
  if (!repo || !hasToken()) return {}
  try {
    if (pr) return (await getInfoFromPullRequest({ repo, pull: pr })).links
    if (commit) return (await getInfo({ repo, commit })).links
  } catch (error) {
    console.warn(`changelog: GitHub lookup failed, ${error.message}`)
  }
  return {}
}

const localPr = sha => {
  if (!sha) return undefined
  const match = git(['log', '-1', '--format=%s', sha]).match(PR_IN_SUBJECT)
  return match ? Number(match[1] ?? match[2]) : undefined
}

const localHandle = sha => {
  if (!sha) return undefined
  return git(['log', '-1', '--format=%ae', sha]).match(NOREPLY)?.[1]
}

const getReleaseLine = async (changeset, bump, options) => {
  const { inferType, isChangeType, emojiOf } =
    await import('./change-types.mjs')
  const repo = repoOf(options)
  const { text, pr, commit, users, type } = readOverrides(changeset.summary)
  const sha = commit ?? changeset.commit
  const links = await githubLinks(repo, pr, sha)
  const prNumber = pr ?? localPr(sha)
  const pull = links.pull ?? (prNumber ? pullLink(repo, prNumber) : null)
  const handle = users.length ? null : localHandle(sha)
  const refs = [
    pull ?? (sha ? commitLink(repo, sha) : null),
    users.length
      ? users.map(userLink).join(' ')
      : (links.user ?? (handle ? userLink(handle) : null)),
  ].filter(Boolean)
  const changeType = isChangeType(type) ? type : inferType(text, bump)
  const [first, ...rest] = text.split('\n').map(line => line.trimEnd())
  const body = rest.map(line => (line ? `  ${line}` : '')).join('\n')
  const head = `- ${emojiOf(changeType)} ${first}${refs.length ? ` ${refs.join(' ')}` : ''}`
  return `\n\n${head}${body.trim() ? `\n${body}` : ''}`
}

const getDependencyReleaseLine = async (changesets, dependenciesUpdated) => {
  if (dependenciesUpdated.length === 0) return ''
  const { emojiOf } = await import('./change-types.mjs')
  return [
    `- ${emojiOf('dependencies')} Updated dependencies`,
    ...dependenciesUpdated.map(
      dependency => `  - ${dependency.name}@${dependency.newVersion}`
    ),
  ].join('\n')
}

module.exports = {
  default: { getReleaseLine, getDependencyReleaseLine },
  getReleaseLine,
  getDependencyReleaseLine,
}
