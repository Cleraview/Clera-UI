import { docsHref } from '@/utils/stories/docsLinks'
import type { LinkTarget } from '@/utils/notices/notices'

export const hrefOf = (target: LinkTarget) => {
  switch (target.kind) {
    case 'story':
      return docsHref(target.id)
    case 'anchor':
      return `#${target.id}`
    default:
      return target.href
  }
}
