import MiniSearch, { type SearchResult } from 'minisearch'

export interface TitleDoc {
  id: string
  g: number
  p: string
  h?: string
  u: string
  k?: string
}

export interface TitlesIndex {
  groups: string[]
  docs: TitleDoc[]
}

export interface ContentIndex {
  docs: { id: string; t: string }[]
}

export type Range = [number, number]

export interface SearchHit {
  id: string
  group: string
  page: string
  heading?: string
  href: string
  excerpt: string
  excerptMatches: Range[]
  pageMatches: Range[]
  headingMatches: Range[]
  terms: string[]
  score: number
}

export interface SearchGroup {
  group: string
  hits: SearchHit[]
  total: number
}

export const MAX_QUERY_LENGTH = 100
const EXCERPT_LENGTH = 140
const EXCERPT_LEAD = 40
const TITLE_WEIGHT = 3

const STOP_WORDS = new Set(
  'a an and are as at be but by for from how i in into is it of on or that the this to was what when where which with you your'.split(
    ' '
  )
)

const splitWords = (text: string) =>
  text
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)

const processTerm = (term: string): string | string[] | null => {
  const lower = term.toLowerCase()
  const parts = splitWords(term)
  const terms = [...new Set([lower, ...parts])].filter(
    part => part.length > 0 && !STOP_WORDS.has(part)
  )
  if (!terms.length) return null
  return terms.length === 1 ? terms[0] : terms
}

const fuzzy = (term: string) =>
  term.length >= 8 ? 2 : term.length >= 4 ? 1 : false

const queryTerm = (term: string) => term.toLowerCase()

const PREFIX_TYPED_LENGTH = 3

export const queryTerms = (query: string) => {
  const words = splitWords(query.slice(0, MAX_QUERY_LENGTH))
  const typing = /[\p{L}\p{N}]$/u.test(query.slice(0, MAX_QUERY_LENGTH))
  return [
    ...new Set(
      words.filter(
        (word, index) =>
          !STOP_WORDS.has(word) ||
          (typing &&
            index === words.length - 1 &&
            word.length >= PREFIX_TYPED_LENGTH)
      )
    ),
  ]
}

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export const matchRanges = (text: string, terms: string[]): Range[] => {
  if (!text || !terms.length) return []
  const pattern = new RegExp(
    `(?<![\\p{L}\\p{N}])(?:${terms
      .slice()
      .sort((left, right) => right.length - left.length)
      .map(escape)
      .join('|')})[\\p{L}\\p{N}]*`,
    'giu'
  )
  return [...text.matchAll(pattern)].map(match => [
    match.index,
    match.index + match[0].length,
  ])
}

export const buildExcerpt = (text: string, terms: string[]) => {
  if (!text) return { excerpt: '', excerptMatches: [] as Range[] }
  const first = matchRanges(text, terms)[0]?.[0] ?? 0
  let start = Math.max(0, first - EXCERPT_LEAD)
  if (start > 0) {
    const space = text.indexOf(' ', start)
    start = space >= 0 && space < first ? space + 1 : start
  }
  let end = Math.min(text.length, start + EXCERPT_LENGTH)
  if (end < text.length) {
    const space = text.lastIndexOf(' ', end)
    end = space > start + EXCERPT_LENGTH / 2 ? space : end
  }
  const lead = start > 0 ? '…' : ''
  const tail = end < text.length ? '…' : ''
  const excerpt = `${lead}${text.slice(start, end)}${tail}`
  return { excerpt, excerptMatches: matchRanges(excerpt, terms) }
}

interface Merged {
  id: string
  score: number
  queryTerms: Set<string>
  terms: Set<string>
}

export interface SearchOptions {
  perGroup?: number
  expand?: string
}

const PAGE_BONUS = 1.5
const pageOf = (href: string) => href.split('#')[0]
const namesPage = (page: string, words: string[]) => {
  const parts = splitWords(page)
  return words.every(word => parts.some(part => part.startsWith(word)))
}

export const createEngine = () => {
  const titles = new MiniSearch<TitleDoc>({
    fields: ['p', 'h', 'k'],
    processTerm,
    searchOptions: {
      boost: { p: 4, h: 3, k: 0.5 },
      processTerm: queryTerm,
      prefix: true,
      fuzzy,
    },
  })
  const content = new MiniSearch<{ id: string; t: string }>({
    fields: ['t'],
    processTerm,
    searchOptions: {
      processTerm: queryTerm,
      prefix: term => term.length >= 2,
      fuzzy,
    },
  })
  const docs = new Map<string, TitleDoc>()
  const texts = new Map<string, string>()
  let groups: string[] = []

  const loadTitles = (index: TitlesIndex) => {
    groups = index.groups
    titles.removeAll()
    docs.clear()
    for (const doc of index.docs) docs.set(doc.id, doc)
    titles.addAll(index.docs)
  }

  const loadContent = (index: ContentIndex) => {
    content.removeAll()
    texts.clear()
    for (const doc of index.docs) texts.set(doc.id, doc.t)
    content.addAll(index.docs)
  }

  const merge = (
    target: Map<string, Merged>,
    results: SearchResult[],
    weight: number
  ) => {
    for (const result of results) {
      const entry = target.get(result.id) ?? {
        id: result.id,
        score: 0,
        queryTerms: new Set<string>(),
        terms: new Set<string>(),
      }
      entry.score += result.score * weight
      result.queryTerms.forEach(term => entry.queryTerms.add(term))
      result.terms.forEach(term => entry.terms.add(term))
      target.set(result.id, entry)
    }
  }

  const toHit = (entry: Merged, words: string[]): SearchHit => {
    const doc = docs.get(entry.id)!
    const terms = [...new Set([...entry.terms, ...words])]
    const { excerpt, excerptMatches } = buildExcerpt(
      texts.get(entry.id) ?? '',
      terms
    )
    return {
      id: entry.id,
      group: groups[doc.g] ?? 'Guides',
      page: doc.p,
      heading: doc.h,
      href: doc.u,
      excerpt,
      excerptMatches,
      pageMatches: matchRanges(doc.p, terms),
      headingMatches: doc.h ? matchRanges(doc.h, terms) : [],
      terms: [...entry.terms],
      score: entry.score,
    }
  }

  const search = (
    query: string,
    { perGroup = 5, expand }: SearchOptions = {}
  ): SearchGroup[] => {
    const words = queryTerms(query)
    if (!words.length || !docs.size) return []
    const text = words.join(' ')
    const merged = new Map<string, Merged>()
    merge(merged, titles.search(text), TITLE_WEIGHT)
    if (texts.size && text.length >= 2) merge(merged, content.search(text), 1)

    const covered = (entry: Merged) =>
      words.filter(word => entry.queryTerms.has(word)).length
    const all = [...merged.values()]
    const best = Math.max(0, ...all.map(covered))
    const kept = all
      .filter(entry => covered(entry) === best)
      .map(entry => {
        const doc = docs.get(entry.id)!
        return {
          entry,
          page: pageOf(doc.u),
          group: groups[doc.g] ?? 'Guides',
          score:
            !doc.h && namesPage(doc.p, words)
              ? entry.score * PAGE_BONUS
              : entry.score,
        }
      })

    const pageBest = new Map<string, number>()
    for (const item of kept)
      pageBest.set(
        item.page,
        Math.max(pageBest.get(item.page) ?? 0, item.score)
      )

    const grouped = new Map<string, typeof kept>()
    for (const item of kept) {
      const list = grouped.get(item.group) ?? []
      list.push(item)
      grouped.set(item.group, list)
    }

    return [...grouped.entries()]
      .map(([group, list]) => {
        const ordered = list.sort(
          (left, right) =>
            pageBest.get(right.page)! - pageBest.get(left.page)! ||
            left.page.localeCompare(right.page) ||
            right.score - left.score
        )
        const shown = group === expand ? ordered : ordered.slice(0, perGroup)
        return {
          group,
          best: ordered.reduce((max, item) => Math.max(max, item.score), 0),
          hits: shown.map(item => ({
            ...toHit(item.entry, words),
            score: item.score,
          })),
          total: ordered.length,
        }
      })
      .sort(
        (left, right) =>
          right.best - left.best ||
          groups.indexOf(left.group) - groups.indexOf(right.group)
      )
      .map(({ group, hits, total }) => ({ group, hits, total }))
  }

  return {
    loadTitles,
    loadContent,
    search,
    hasContent: () => texts.size > 0,
  }
}

export type SearchEngine = ReturnType<typeof createEngine>
