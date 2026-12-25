'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { toDialogGroups } from '~/components/search/_utils/toDialogGroups'
import type { SearchGroup } from '~/utils/search/searchEngine'
import type { SearchStatus } from '~/utils/search/searchWorker'
import {
  querySearch,
  searchStatus,
  subscribeSearch,
  warmSearch,
} from '~/utils/search/searchClient'

interface Answer {
  query: string
  groups: SearchGroup[]
}

export const useDocsSearch = () => {
  const [query, setQueryState] = useState('')
  const [expanded, setExpanded] = useState<string>()
  const [status, setStatus] = useState<SearchStatus>(searchStatus)
  const [answer, setAnswer] = useState<Answer | null>(null)
  const latest = useRef(0)

  useEffect(
    () =>
      subscribeSearch(message => {
        if (message.type === 'status') setStatus(message.status)
        else if (message.id === latest.current)
          setAnswer({ query: message.query, groups: message.groups })
      }),
    []
  )

  useEffect(() => {
    latest.current = query.trim() ? querySearch(query, expanded) : 0
  }, [query, expanded])

  const setQuery = useCallback((next: string) => {
    setQueryState(next)
    setExpanded(undefined)
  }, [])

  const active = query.trim() && answer ? answer : null

  const { groups, targets } = useMemo(
    () => toDialogGroups(active?.groups ?? []),
    [active]
  )

  return {
    query,
    setQuery,
    status,
    groups,
    resolve: (id: string) => targets.get(id),
    showAll: setExpanded,
    retry: warmSearch,
  }
}
