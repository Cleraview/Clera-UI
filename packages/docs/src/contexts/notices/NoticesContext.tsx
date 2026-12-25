import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'
import {
  noticesForSlot,
  readDismissedNotices,
  resolveNotices,
  slotKey,
  type NoticeInput,
  type NoticePlacement,
  type ResolvedNotice,
  writeDismissedNotices,
} from '@/utils/notices/notices'
import { statusFromTags, type DocStatus } from '@/utils/notices/status'

interface NoticesContextValue {
  status?: DocStatus
  notices: ResolvedNotice[]
  dismiss: (id: string) => void
  navigate?: (storyId: string) => void
}

const NoticesContext = createContext<NoticesContextValue>({
  notices: [],
  dismiss: () => undefined,
})

export interface NoticesProviderProps {
  notices?: readonly NoticeInput[]
  tags?: readonly string[]
  navigate?: (storyId: string) => void
  children: React.ReactNode
}

export const NoticesProvider: React.FC<NoticesProviderProps> = ({
  notices,
  tags,
  navigate,
  children,
}) => {
  const [dismissed, setDismissed] = useState(readDismissedNotices)
  const status = statusFromTags(tags)

  const resolved = useMemo(
    () => resolveNotices(notices, { status, dismissed }),
    [notices, status, dismissed]
  )

  const dismiss = useCallback((id: string) => {
    setDismissed(previous => {
      const next = new Set(previous).add(id)
      writeDismissedNotices(next)
      return next
    })
  }, [])

  const value = useMemo(
    () => ({ status, notices: resolved, dismiss, navigate }),
    [status, resolved, dismiss, navigate]
  )

  return (
    <NoticesContext.Provider value={value}>{children}</NoticesContext.Provider>
  )
}

export const useNotices = (placement: NoticePlacement) => {
  const { notices, dismiss } = useContext(NoticesContext)
  const slot = slotKey(placement)
  return {
    notices: useMemo(() => noticesForSlot(notices, slot), [notices, slot]),
    dismiss,
  }
}

export const useDocStatus = () => useContext(NoticesContext).status

export const useNoticeNavigate = () => useContext(NoticesContext).navigate
