import { useOf } from '@storybook/addon-docs/blocks'
import { docIdOf } from '@/utils/stories/docId'

const readTitle = (resolve: () => unknown) => {
  try {
    const resolved = resolve() as { preparedMeta?: { title?: string } }
    return resolved.preparedMeta?.title
  } catch {
    return undefined
  }
}

export const useDocPageId = () => {
  const title = readTitle(() => useOf('meta', ['meta']))
  return title ? docIdOf(title) : undefined
}
