import { readDocMeta } from '@/utils/stories/docMeta'

export interface DocPageSource {
  title?: string
  related?: unknown
}

export const readDocPage = (
  context: unknown,
  currentId?: string | null
): DocPageSource => {
  const { entry, meta } = readDocMeta(context, currentId)
  return {
    title: entry?.title ?? meta?.title,
    related: meta?.parameters?.related,
  }
}
