export { DocNotice, type DocNoticeProps } from './DocNotice'
export { NoticeHeading, NoticeTitle } from './NoticeHeading'
export { StatusBadge } from './StatusBadge'
export { NoticeLink, type NoticeLinkProps } from './NoticeLink'
export { NoticeSlot, PageNotices, type NoticeSlotProps } from './NoticeSlot'
export {
  NoticesProvider,
  useDocStatus,
  useNoticeNavigate,
  useNotices,
  type NoticesProviderProps,
} from '@/contexts/notices/NoticesContext'
export { readDocNotices } from '@/utils/notices/docNotices'
export type {
  Notice,
  NoticeAction,
  NoticeIconName,
  NoticeInput,
  NoticeLayout,
  NoticeLink as NoticeLinkConfig,
  NoticePlacement,
  NoticeTone,
  NoticeType,
} from '@/utils/notices/notices'
export {
  DOC_STATUSES,
  statusFromTags,
  type DocStatus,
} from '@/utils/notices/status'
