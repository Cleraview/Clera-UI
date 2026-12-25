export interface PreparedMetaLike {
  title?: string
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

export const readDocMeta = (context: unknown, currentId?: string | null) => {
  const docs = (context ?? {}) as DocsContextLike
  const entry = currentId
    ? docs.store?.storyIndex?.entries?.[currentId]
    : undefined
  const meta = attachedMeta(docs) ?? referencedMeta(docs, entry?.title)
  return { docs, entry, meta }
}
