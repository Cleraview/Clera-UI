export type ChangeType =
  | 'breaking'
  | 'feature'
  | 'perf'
  | 'fix'
  | 'a11y'
  | 'style'
  | 'types'
  | 'deprecation'
  | 'dependencies'

export interface MarkdownNode {
  type: string
  value?: string
  url?: string
  depth?: number
  ordered?: boolean
  lang?: string
  children?: MarkdownNode[]
}

export interface Contributor {
  handle?: string
  name?: string
}

export interface ComponentPage {
  id: string
  title: string
  label: string
}

export interface ChangeEntry {
  id: string
  type: ChangeType
  packages: string[]
  components: string[]
  contributors: Contributor[]
  commit?: string
  pr?: number
  summary: MarkdownNode[]
}

export interface Release {
  id: string
  package: string
  version: string
  previous?: string
  date?: string
  entries: ChangeEntry[]
}

export interface Changelog {
  components: Record<string, ComponentPage>
  upcoming: ChangeEntry[]
  releases: Release[]
}

export const initialChangelog: Changelog | null = null

export const loadChangelog = async (): Promise<Changelog | null> => {
  const response = await fetch('./changelog.json', { cache: 'no-store' })
  return response.ok ? ((await response.json()) as Changelog) : null
}
