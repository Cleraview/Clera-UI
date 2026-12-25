import type { NoticeInput } from './notices'

interface PreparedMetaLike {
  parameters?: Record<string, unknown>
  tags?: string[]
}

interface CsfFileLike {
  meta?: { title?: string }
}

export interface DocsContextLike {
  storyIdToCSFFile?: Map<string, CsfFileLike>
  resolveOf?: (
    moduleExportOrType: 'meta',
    validTypes?: string[]
  ) => { preparedMeta?: PreparedMetaLike }
  store?: {
    storyIndex?: {
      entries?: Record<string, { tags?: string[]; title?: string } | undefined>
    }
    projectAnnotations?: { parameters?: Record<string, unknown> }
    preparedMetaFromCSFFile?: (options: {
      csfFile: CsfFileLike
    }) => PreparedMetaLike | undefined
  }
}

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

const attachedMeta = (
  context: DocsContextLike
): PreparedMetaLike | undefined => {
  try {
    return context.resolveOf?.('meta', ['meta'])?.preparedMeta
  } catch {
    return undefined
  }
}

const referencedMeta = (
  context: DocsContextLike,
  title: string | undefined
): PreparedMetaLike | undefined => {
  const files = [...(context.storyIdToCSFFile?.values() ?? [])]
  const csfFile = title && files.find(file => file.meta?.title === title)
  if (!csfFile) return undefined
  try {
    return context.store?.preparedMetaFromCSFFile?.({ csfFile })
  } catch {
    return undefined
  }
}

export const readDocNotices = (
  context: unknown,
  currentId?: string | null
): DocNoticeSource => {
  const docs = (context ?? {}) as DocsContextLike
  const entry = currentId
    ? docs.store?.storyIndex?.entries?.[currentId]
    : undefined
  const meta = attachedMeta(docs) ?? referencedMeta(docs, entry?.title)
  const entryTags = entry?.tags
  const siteNotices = asNotices(
    docs.store?.projectAnnotations?.parameters?.siteNotices
  )

  return {
    notices: [...siteNotices, ...asNotices(meta?.parameters?.notices)],
    tags: entryTags ?? meta?.tags ?? [],
  }
}
