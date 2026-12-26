import {
  inferType,
  isChangeType,
} from '../../../../.changeset/change-types.mjs'
import { splitSummaryMeta } from './contributors.mjs'

const RANK = ['patch', 'minor', 'major']

export const parseChangeset = markdown => {
  const match = markdown.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/)
  if (!match) return null
  const bumps = [
    ...match[1].matchAll(
      /^\s*['"]?([^'":]+)['"]?\s*:\s*(major|minor|patch)\s*$/gm
    ),
  ].map(([, name, bump]) => ({ name: name.trim(), bump }))
  if (!bumps.length || !match[2].trim()) return null
  const top = bumps.reduce((a, b) =>
    RANK.indexOf(b.bump) > RANK.indexOf(a.bump) ? b : a
  )
  const { summary, authors, pr, commit, type } = splitSummaryMeta(
    match[2].trim()
  )
  return {
    packages: bumps.map(bump => bump.name),
    type: isChangeType(type) ? type : inferType(summary, top.bump),
    summary,
    authors,
    pr,
    commit,
  }
}
