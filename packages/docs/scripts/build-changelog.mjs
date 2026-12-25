import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import {
  buildComponentIndex,
  componentsInFiles,
  componentsInText,
} from './_utils/componentIndex.mjs'
import { contributorOf } from './_utils/contributors.mjs'
import {
  addedCommit,
  authorOf,
  filesOf,
  fullSha,
  prOf,
  releaseDate,
} from './_utils/gitInfo.mjs'
import { repoSlug, resolveGithubLogins } from './_utils/githubUsers.mjs'
import { markdownTree } from './_utils/markdownTree.mjs'
import { parseChangelog } from './_utils/parseChangelog.mjs'
import { parseChangeset } from './_utils/parseChangeset.mjs'
import { publishedPackages } from './_utils/publishedPackages.mjs'

const DOCS_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..'
)
const REPO_ROOT = path.resolve(
  process.env.CHANGELOG_REPO_ROOT ?? path.resolve(DOCS_ROOT, '../..')
)
const GENERATED_DIR = path.join(DOCS_ROOT, '.generated')
const MAX_COMPONENTS_FROM_FILES = 3

const unique = lists => [...new Set(lists.flat())]

const componentsOf = (indexes, packages, summary, commit) => {
  const scoped = packages.flatMap(name =>
    indexes[name] ? [indexes[name]] : []
  )
  const named = unique(scoped.map(index => componentsInText(summary, index)))
  if (named.length) return named
  const files = filesOf(REPO_ROOT, commit)
  const touched = unique(scoped.map(index => componentsInFiles(files, index)))
  return touched.length <= MAX_COMPONENTS_FROM_FILES ? touched : []
}

const contributorsOf = (handles, commit) => {
  if (handles?.length) return handles.map(handle => ({ handle }))
  const author = authorOf(REPO_ROOT, commit)
  const contributor = author && contributorOf(author.name, author.email)
  return contributor ? [contributor] : []
}

const withRefs = (indexes, entry, id) => {
  const commit = entry.commit
    ? (fullSha(REPO_ROOT, entry.commit) ?? entry.commit)
    : undefined
  return {
    id,
    type: entry.type,
    packages: entry.packages,
    components: componentsOf(indexes, entry.packages, entry.summary, commit),
    contributors: contributorsOf(entry.authors, commit),
    commit,
    pr: entry.pr ?? prOf(REPO_ROOT, commit),
    summary: markdownTree(entry.summary),
  }
}

const readReleases = indexes =>
  publishedPackages(REPO_ROOT)
    .flatMap(({ dir, name }) => {
      const file = path.join(REPO_ROOT, 'packages', dir, 'CHANGELOG.md')
      if (!fs.existsSync(file)) return []
      const releases = parseChangelog(fs.readFileSync(file, 'utf8'))
      return releases.map((release, releaseIndex) => {
        const id = `${name}@${release.version}`
        return {
          id,
          package: name,
          version: release.version,
          previous: releases[releaseIndex + 1]?.version,
          date:
            release.date ?? releaseDate(REPO_ROOT, name, release.version, file),
          entries: release.entries.map((entry, entryIndex) =>
            withRefs(
              indexes,
              { ...entry, packages: [name] },
              `${id}-${entryIndex}`
            )
          ),
        }
      })
    })
    .sort(
      (left, right) =>
        (right.date ?? '').localeCompare(left.date ?? '') ||
        left.package.localeCompare(right.package)
    )

const readUpcoming = indexes => {
  const dir = path.join(REPO_ROOT, '.changeset')
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter(file => file.endsWith('.md') && file !== 'README.md')
    .sort()
    .flatMap(file => {
      const changeset = parseChangeset(
        fs.readFileSync(path.join(dir, file), 'utf8')
      )
      if (!changeset) return []
      const commit =
        changeset.commit ??
        addedCommit(REPO_ROOT, path.join('.changeset', file))
      return [
        withRefs(
          indexes,
          { ...changeset, commit },
          `upcoming-${file.replace(/\.md$/, '')}`
        ),
      ]
    })
}

const allEntries = changelog => [
  ...changelog.upcoming,
  ...changelog.releases.flatMap(release => release.entries),
]

const withGithubLogins = async changelog => {
  const unnamed = allEntries(changelog).filter(
    entry =>
      entry.commit &&
      !entry.contributors.some(contributor => contributor.handle)
  )
  const loginOf = await resolveGithubLogins({
    repo: repoSlug(REPO_ROOT),
    shas: unnamed.map(entry => entry.commit),
    cacheFile: path.join(GENERATED_DIR, 'github-users.json'),
  })
  for (const entry of unnamed) {
    const login = loginOf(entry.commit)
    if (login) entry.contributors = [{ handle: login }]
  }
  return changelog
}

export const buildChangelog = async (
  file = path.join(GENERATED_DIR, 'changelog.json')
) => {
  const indexes = Object.fromEntries(
    publishedPackages(REPO_ROOT).map(({ dir, name }) => [
      name,
      buildComponentIndex(REPO_ROOT, [dir]),
    ])
  )
  const changelog = await withGithubLogins({
    components: Object.assign(
      {},
      ...Object.values(indexes).map(index => index.pages)
    ),
    upcoming: readUpcoming(indexes),
    releases: readReleases(indexes),
  })
  const content = `${JSON.stringify(changelog, null, 2)}\n`
  fs.mkdirSync(path.dirname(file), { recursive: true })
  if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== content)
    fs.writeFileSync(file, content)
  console.log(
    `docs changelog: ${changelog.upcoming.length} upcoming, ${changelog.releases.length} releases`
  )
  return changelog
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await buildChangelog()
