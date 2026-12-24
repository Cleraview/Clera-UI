import config from '@ui/config/site'

const tag = (pkg: string, version: string) =>
  encodeURIComponent(`${pkg}@${version}`)

export const commitUrl = (sha: string, repo = config.repoUrl) =>
  `${repo}/commit/${sha}`

export const pullUrl = (pr: number, repo = config.repoUrl) =>
  `${repo}/pull/${pr}`

export const issueUrl = (issue: number, repo = config.repoUrl) =>
  `${repo}/issues/${issue}`

export const compareUrl = (
  pkg: string,
  from: string,
  to: string,
  repo = config.repoUrl
) => `${repo}/compare/${tag(pkg, from)}...${tag(pkg, to)}`

export const releaseUrl = (
  pkg: string,
  version: string,
  repo = config.repoUrl
) => `${repo}/releases/tag/${tag(pkg, version)}`

export const profileUrl = (handle: string) =>
  `https://github.com/${encodeURIComponent(handle)}`
