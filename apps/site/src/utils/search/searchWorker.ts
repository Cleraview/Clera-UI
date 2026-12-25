import {
  createEngine,
  type ContentIndex,
  type SearchGroup,
  type TitlesIndex,
} from '~/utils/search/searchEngine'

export type SearchStatus = 'idle' | 'loading' | 'partial' | 'ready' | 'error'

export type SearchRequest =
  | { type: 'load' }
  | { type: 'query'; id: number; query: string; expand?: string }

export type SearchResponse =
  | { type: 'status'; status: SearchStatus }
  | {
      type: 'results'
      id: number
      query: string
      groups: SearchGroup[]
      partial: boolean
    }

const scope = self as unknown as {
  postMessage: (message: SearchResponse) => void
  onmessage: ((event: MessageEvent<SearchRequest>) => void) | null
}

const engine = createEngine()
let status: SearchStatus = 'idle'
let hasTitles = false
let loading: Promise<void> | null = null
let latest: Extract<SearchRequest, { type: 'query' }> | null = null

const setStatus = (next: SearchStatus) => {
  status = next
  scope.postMessage({ type: 'status', status })
}

const fetchIndex = async <T>(name: string): Promise<T> => {
  const response = await fetch(`/search/${name}.json`, { cache: 'no-store' })
  if (!response.ok) throw new Error(`Search index ${name} failed to load`)
  return (await response.json()) as T
}

const answer = () => {
  if (!latest || !hasTitles) return
  scope.postMessage({
    type: 'results',
    id: latest.id,
    query: latest.query,
    groups: engine.search(latest.query, { expand: latest.expand }),
    partial: status !== 'ready',
  })
}

const load = () => {
  if (loading || status === 'ready') return
  loading = (async () => {
    setStatus(hasTitles ? 'partial' : 'loading')
    if (!hasTitles) {
      engine.loadTitles(await fetchIndex<TitlesIndex>('titles'))
      hasTitles = true
      setStatus('partial')
      answer()
    }
    engine.loadContent(await fetchIndex<ContentIndex>('content'))
    setStatus('ready')
    answer()
  })()
    .catch(() => setStatus('error'))
    .finally(() => {
      loading = null
    })
}

scope.onmessage = ({ data }) => {
  if (data.type === 'query') {
    latest = data
    answer()
  }
  load()
}
