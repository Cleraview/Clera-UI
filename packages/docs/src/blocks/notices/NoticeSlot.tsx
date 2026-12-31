import React from 'react'
import { cn } from '@ui/utils/tailwind'
import { docsColumns } from '../layout'
import { slotKey, type NoticePlacement } from '@/utils/notices/notices'
import { DocNotice } from './DocNotice'
import { useNotices } from '@/contexts/notices/NoticesContext'

export interface NoticeSlotProps {
  placement: NoticePlacement
  fullWidth?: boolean
  className?: string
}

export const NoticeSlot: React.FC<NoticeSlotProps> = ({
  placement,
  fullWidth,
  className,
}) => {
  const { notices, dismiss } = useNotices(placement)
  if (!notices.length) return null
  return (
    <div
      data-notice-slot={slotKey(placement)}
      className={cn('flex flex-col gap-space-sm', className)}
    >
      {notices.map(notice => (
        <DocNotice
          key={notice.id}
          notice={notice}
          fullWidth={fullWidth}
          onDismiss={dismiss}
        />
      ))}
    </div>
  )
}

export const PageNotices: React.FC = () => {
  const { notices } = useNotices('page')
  if (!notices.length) return null
  return (
    <div className={cn(docsColumns.row, 'pb-space-2xl')}>
      <div
        className={cn(
          docsColumns.main,
          '[body:has([data-doc-tabs][data-wide])_&]:max-w-none'
        )}
      >
        <NoticeSlot placement="page" />
      </div>
      <div
        aria-hidden
        className={cn(
          docsColumns.side,
          '[body:has([data-doc-tabs][data-wide])_&]:hidden'
        )}
      />
    </div>
  )
}
