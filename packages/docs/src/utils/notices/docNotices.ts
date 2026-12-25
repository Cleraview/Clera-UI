import type { NoticeInput } from './notices'
import { readDocMeta } from '@/utils/stories/docMeta'

export type { DocsContextLike } from '@/utils/stories/docMeta'

export interface DocNoticeSource {
  notices: NoticeInput[]
  tags: string[]
}

const asNotices = (value: unknown): NoticeInput[] =>
  Array.isArray(value)
    ? value.filter(
        (item): item is NoticeInput =>
          typeof item === 'string' ||
          (typeof item === 'object' && item !== null)
      )
    : []

export const readDocNotices = (
  context: unknown,
  currentId?: string | null
): DocNoticeSource => {
  const { docs, entry, meta } = readDocMeta(context, currentId)
  const entryTags = entry?.tags
  const siteNotices = asNotices(
    docs.store?.projectAnnotations?.parameters?.siteNotices
  )

  return {
    notices: [...siteNotices, ...asNotices(meta?.parameters?.notices)],
    tags: entryTags ?? meta?.tags ?? [],
  }
}
