'use client'

import { useCallback, useEffect, useState } from 'react'
import type { ChangeType } from '@/utils/changelog/changelogData'
import type { ChangelogFilter } from '@/blocks/changelog/_utils/filterChangelog'
import { CHANGE_TYPES } from '@/blocks/changelog/_utils/changeTypes'
import {
  readSearchParam,
  writeSearchParams,
} from '@/blocks/changelog/_utils/searchParams'

const PARAMS = {
  pkg: 'package',
  type: 'type',
  query: 'q',
  version: 'version',
  component: 'component',
} as const

const readFilter = (): ChangelogFilter => {
  const type = readSearchParam(PARAMS.type)
  return {
    pkg: readSearchParam(PARAMS.pkg),
    type: CHANGE_TYPES.some(info => info.type === type)
      ? (type as ChangeType)
      : undefined,
    query: readSearchParam(PARAMS.query),
    version: readSearchParam(PARAMS.version),
    component: readSearchParam(PARAMS.component),
  }
}

const writeFilter = (filter: ChangelogFilter) =>
  writeSearchParams({
    [PARAMS.pkg]: filter.pkg,
    [PARAMS.type]: filter.type,
    [PARAMS.query]: filter.query,
    [PARAMS.version]: filter.version,
    [PARAMS.component]: filter.component,
  })

export const useChangelogFilters = () => {
  const [filter, setFilter] = useState<ChangelogFilter>({})

  useEffect(() => {
    setFilter(readFilter())
  }, [])

  const update = useCallback(
    (next: Partial<ChangelogFilter>) => {
      const merged = { ...filter, ...next }
      writeFilter(merged)
      setFilter(merged)
    },
    [filter]
  )

  const reset = useCallback(() => {
    writeFilter({})
    setFilter({})
  }, [])

  return { filter, update, reset }
}
