import { pathOf } from '~/content/links'
import type {
  SearchRequest,
  SearchResponse,
  SearchStatus,
} from '~/utils/search/searchWorker'

type Listener = (message: SearchResponse) => void

export interface SearchHandoff {
  path: string
  terms: string[]
  nonce: number
}

let worker: Worker | null = null
let status: SearchStatus = 'idle'
let sequence = 0
let handoff: SearchHandoff | null = null
const listeners = new Set<Listener>()
const handoffListeners = new Set<() => void>()

const notifyHandoff = () => handoffListeners.forEach(listener => listener())

const post = (request: SearchRequest) => worker?.postMessage(request)

const broadcast = (message: SearchResponse) => {
  if (message.type === 'status') status = message.status
  listeners.forEach(listener => listener(message))
}

export const warmSearch = () => {
  if (typeof window === 'undefined' || typeof Worker === 'undefined') return
  if (!worker) {
    worker = new Worker(new URL('./searchWorker.ts', import.meta.url))
    worker.onmessage = (event: MessageEvent<SearchResponse>) =>
      broadcast(event.data)
    worker.onerror = () => broadcast({ type: 'status', status: 'error' })
  }
  post({ type: 'load' })
}

export const querySearch = (query: string, expand?: string) => {
  warmSearch()
  sequence += 1
  post({ type: 'query', id: sequence, query, expand })
  return sequence
}

export const subscribeSearch = (listener: Listener) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const searchStatus = () => status

export const handOffHighlight = (href: string, terms: string[]) => {
  handoff = { path: pathOf(href), terms, nonce: (handoff?.nonce ?? 0) + 1 }
  notifyHandoff()
}

export const clearHighlight = () => {
  if (!handoff) return
  handoff = null
  notifyHandoff()
}

export const subscribeHighlight = (listener: () => void) => {
  handoffListeners.add(listener)
  return () => {
    handoffListeners.delete(listener)
  }
}

export const highlightSnapshot = () => handoff
