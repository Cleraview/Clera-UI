import fs from 'fs'
import path from 'path'
import { execFileSync } from 'child_process'

const API = 'https://api.github.com'
const TIMEOUT_MS = 5000

export const repoSlug = cwd => {
  try {
    const url = execFileSync('git', ['remote', 'get-url', 'origin'], {
      cwd,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
    return url.match(/github\.com[:/]([^/]+\/[^/.]+?)(?:\.git)?$/)?.[1]
  } catch {
    return undefined
  }
}

const readCache = file => {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'))
  } catch {
    return {}
  }
}

const fetchLogin = async (repo, sha, token) => {
  try {
    const response = await fetch(`${API}/repos/${repo}/commits/${sha}`, {
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
      },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    if (!response.ok) return undefined
    const commit = await response.json()
    return commit.author?.login ?? undefined
  } catch {
    return undefined
  }
}

export const resolveGithubLogins = async ({ repo, shas, cacheFile }) => {
  const cache = readCache(cacheFile)
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN
  const missing = [...new Set(shas)].filter(sha => sha && !cache[sha])
  if (token && repo && missing.length) {
    const logins = await Promise.all(
      missing.map(sha => fetchLogin(repo, sha, token))
    )
    missing.forEach((sha, index) => {
      if (logins[index]) cache[sha] = logins[index]
    })
    fs.mkdirSync(path.dirname(cacheFile), {
      recursive: true,
    })
    fs.writeFileSync(cacheFile, `${JSON.stringify(cache, null, 2)}\n`)
  }
  return sha => cache[sha]
}
