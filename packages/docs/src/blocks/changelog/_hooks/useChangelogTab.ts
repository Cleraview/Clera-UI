'use client'

import { useCallback, useEffect, useState } from 'react'
import {
  DEFAULT_TAB,
  toChangelogTab,
  type ChangelogTab,
} from '@/blocks/changelog/_utils/changelogTabs'
import {
  readSearchParam,
  writeSearchParams,
} from '@/blocks/changelog/_utils/searchParams'

const PARAM = 'tab'

export const useChangelogTab = () => {
  const [tab, setTab] = useState<ChangelogTab>(DEFAULT_TAB)

  useEffect(() => {
    setTab(toChangelogTab(readSearchParam(PARAM)))
  }, [])

  const select = useCallback((next: ChangelogTab) => {
    writeSearchParams({ [PARAM]: next === DEFAULT_TAB ? undefined : next })
    setTab(next)
  }, [])

  return { tab, select }
}
