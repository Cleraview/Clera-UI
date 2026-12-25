import type { ReactNode } from 'react'
import {
  DOC_STATUSES,
  isDocStatus,
  type DocStatus,
  type DocStatusTone,
} from './status'

export type NoticeType = DocStatus | 'info' | 'tip' | 'warning'

export type NoticeTone = DocStatusTone | 'success'

export type NoticeIconName =
  | 'info'
  | 'tip'
  | 'warning'
  | 'danger'
  | 'new'
  | 'updated'
  | 'beta'
  | 'experimental'
  | 'deprecated'
  | 'rocket'
  | 'megaphone'
  | 'book'

export type NoticePlacement =
  | 'header'
  | 'page'
  | 'subtitle'
  | { tab: string }
  | { section: string }

export type NoticeLayout = 'inline' | 'banner' | 'compact'

export type NoticeVariant = 'solid' | 'outline'

export interface NoticeLink {
  label: string
  href: string
}

export interface NoticeAction {
  label: string
  href?: string
  to?: string
  variant?: 'primary' | 'secondary' | 'link'
}

export interface Notice {
  id?: string
  type?: NoticeType
  placement?: NoticePlacement
  layout?: NoticeLayout
  variant?: NoticeVariant
  tone?: NoticeTone
  icon?: NoticeIconName | ReactNode | false
  title?: ReactNode
  message?: ReactNode
  link?: NoticeLink
  actions?: NoticeAction[]
  actionPlacement?: 'side' | 'bottom'
  closable?: boolean
  until?: string
  render?: () => ReactNode
}

export type NoticeInput = Notice | string

export interface ResolvedAction {
  label: string
  variant: 'primary' | 'secondary' | 'link'
  target: LinkTarget
}

export interface ResolvedNotice {
  id: string
  type: NoticeType
  slot: string
  layout: NoticeLayout
  variant: NoticeVariant
  tone: NoticeTone
  icon: NoticeIconName | ReactNode | false
  title?: ReactNode
  message?: ReactNode
  link?: { label: string; target: LinkTarget }
  actions: ResolvedAction[]
  actionPlacement: 'side' | 'bottom'
  closable: boolean
  render?: () => ReactNode
}

export type LinkTarget =
  | { kind: 'story'; id: string }
  | { kind: 'anchor'; id: string }
  | { kind: 'external'; href: string }
  | { kind: 'relative'; href: string }

export type InlineToken =
  | { kind: 'text'; value: string }
  | { kind: 'code'; value: string }
  | { kind: 'link'; label: string; target: LinkTarget }

const TYPE_PRESETS: Record<
  'info' | 'tip' | 'warning',
  { tone: NoticeTone; title: string }
> = {
  info: { tone: 'info', title: 'Note' },
  tip: { tone: 'success', title: 'Tip' },
  warning: { tone: 'warning', title: 'Heads up' },
}

const MAX_ACTIONS = 2

export const DISMISSED_NOTICES_KEY = 'clera:dismissed-notices'

export const readDismissedNotices = (): Set<string> => {
  try {
    const stored = JSON.parse(
      window.localStorage.getItem(DISMISSED_NOTICES_KEY) ?? '[]'
    )
    return new Set(Array.isArray(stored) ? stored.map(String) : [])
  } catch {
    return new Set()
  }
}

export const writeDismissedNotices = (ids: ReadonlySet<string>) => {
  try {
    window.localStorage.setItem(DISMISSED_NOTICES_KEY, JSON.stringify([...ids]))
  } catch {
    return
  }
}

const typePreset = (type: NoticeType) =>
  isDocStatus(type) ? DOC_STATUSES[type] : TYPE_PRESETS[type]

export const slotKey = (placement: NoticePlacement = 'subtitle'): string => {
  if (typeof placement === 'string') return placement
  if ('tab' in placement) return `tab:${placement.tab}`
  return `section:${placement.section}`
}

const STORY_PATH = /[?&]path=\/(?:docs|story)\/([^&#]+)/

export const classifyHref = (href: string): LinkTarget => {
  const trimmed = href.trim()
  if (trimmed.startsWith('#'))
    return { kind: 'anchor', id: decodeURIComponent(trimmed.slice(1)) }
  const story = trimmed.match(STORY_PATH)
  if (story) return { kind: 'story', id: decodeURIComponent(story[1]) }
  if (/^(https?:)?\/\//i.test(trimmed) || /^mailto:/i.test(trimmed))
    return { kind: 'external', href: trimmed }
  return { kind: 'relative', href: trimmed }
}

const INLINE_PATTERN = /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g

export const parseInline = (text: string): InlineToken[] => {
  const tokens: InlineToken[] = []
  let cursor = 0
  for (const match of text.matchAll(INLINE_PATTERN)) {
    const start = match.index ?? 0
    if (start > cursor)
      tokens.push({ kind: 'text', value: text.slice(cursor, start) })
    if (match[1] !== undefined) tokens.push({ kind: 'code', value: match[1] })
    else
      tokens.push({
        kind: 'link',
        label: match[2],
        target: classifyHref(match[3]),
      })
    cursor = start + match[0].length
  }
  if (cursor < text.length)
    tokens.push({ kind: 'text', value: text.slice(cursor) })
  return tokens
}

const hashString = (value: string) => {
  let hash = 0
  for (let index = 0; index < value.length; index += 1)
    hash = (Math.imul(31, hash) + value.charCodeAt(index)) | 0
  return (hash >>> 0).toString(36)
}

const textOf = (value: ReactNode) =>
  typeof value === 'string' || typeof value === 'number' ? String(value) : ''

export const noticeId = (notice: Notice, slot: string) =>
  notice.id ??
  `${slot}-${hashString(
    `${notice.type ?? ''}|${textOf(notice.title)}|${textOf(notice.message)}`
  )}`

const isExpired = (until: string | undefined, now: Date) => {
  if (!until) return false
  const end = new Date(until)
  return !Number.isNaN(end.getTime()) && now.getTime() > end.getTime()
}

const resolveActions = (actions: NoticeAction[] = []): ResolvedAction[] =>
  actions
    .filter(action => action.href || action.to)
    .slice(0, MAX_ACTIONS)
    .map((action, index) => ({
      label: action.label,
      variant: action.variant ?? (index === 0 ? 'primary' : 'link'),
      target: action.to
        ? { kind: 'story', id: action.to }
        : classifyHref(action.href ?? ''),
    }))

export const statusNotice = (status: DocStatus): Notice => ({
  id: `status-${status}`,
  type: status,
  placement: status === 'deprecated' ? 'page' : 'subtitle',
  layout: status === 'deprecated' ? 'banner' : 'inline',
})

const toNotice = (input: NoticeInput): Notice =>
  typeof input === 'string' ? { message: input } : input

export interface ResolveNoticesOptions {
  status?: DocStatus
  now?: Date
  dismissed?: ReadonlySet<string>
}

export const resolveNotices = (
  inputs: readonly NoticeInput[] | undefined,
  {
    status,
    now = new Date(),
    dismissed = new Set(),
  }: ResolveNoticesOptions = {}
): ResolvedNotice[] => {
  const notices = (inputs ?? []).map(toNotice)
  const ownsStatus = notices.some(notice => notice.type === status)
  const all =
    status && !ownsStatus ? [statusNotice(status), ...notices] : notices

  return all.flatMap(notice => {
    const type = notice.type ?? 'info'
    const slot = slotKey(notice.placement)
    const id = noticeId(notice, slot)
    if (isExpired(notice.until, now) || dismissed.has(id)) return []
    const preset = typePreset(type)
    const header = slot === 'header'
    const layout =
      notice.layout ?? (header || slot === 'page' ? 'banner' : 'inline')
    const actions = resolveActions(notice.actions)
    const message =
      notice.message ??
      (isDocStatus(type) && !notice.render
        ? DOC_STATUSES[type].message
        : undefined)

    return [
      {
        id,
        type,
        slot,
        layout,
        variant: notice.variant ?? (layout === 'banner' ? 'solid' : 'outline'),
        tone: notice.tone ?? preset.tone,
        icon: notice.icon ?? type,
        title:
          layout === 'compact'
            ? (notice.title ?? message)
            : header
              ? notice.title
              : (notice.title ?? preset.title),
        message: layout === 'compact' ? undefined : message,
        link: notice.link && {
          label: notice.link.label,
          target: classifyHref(notice.link.href),
        },
        actions,
        actionPlacement:
          notice.actionPlacement ?? (actions.length > 1 ? 'bottom' : 'side'),
        closable: Boolean(notice.closable),
        render: notice.render,
      },
    ]
  })
}

export const noticesForSlot = (
  notices: readonly ResolvedNotice[],
  slot: string
) => notices.filter(notice => notice.slot === slot)
