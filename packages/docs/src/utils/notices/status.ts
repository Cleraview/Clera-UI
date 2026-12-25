export type DocStatus =
  | 'new'
  | 'updated'
  | 'beta'
  | 'experimental'
  | 'deprecated'

export type DocStatusTone =
  | 'primary'
  | 'info'
  | 'warning'
  | 'light'
  | 'destructive'

export interface DocStatusDefinition {
  label: string
  tone: DocStatusTone
  title: string
  message: string
}

export const STATUS_TAG_PREFIX = 'status:'

export const DOC_STATUSES: Record<DocStatus, DocStatusDefinition> = {
  new: {
    label: 'New',
    tone: 'primary',
    title: 'New component',
    message:
      'This component was added recently. Share feedback while its API settles.',
  },
  updated: {
    label: 'Updated',
    tone: 'info',
    title: 'Recently updated',
    message:
      'This component changed recently. Check the changelog for what is new.',
  },
  beta: {
    label: 'Beta',
    tone: 'warning',
    title: 'Beta',
    message:
      'This component is in beta. Its API may still change in a minor release.',
  },
  experimental: {
    label: 'Experimental',
    tone: 'light',
    title: 'Experimental',
    message:
      'This component is experimental. Expect breaking changes and keep it out of production.',
  },
  deprecated: {
    label: 'Deprecated',
    tone: 'destructive',
    title: 'Deprecated',
    message:
      'This component is deprecated and will be removed in a future major release.',
  },
}

export const isDocStatus = (value: unknown): value is DocStatus =>
  typeof value === 'string' && value in DOC_STATUSES

export const statusFromTags = (
  tags: readonly string[] | undefined
): DocStatus | undefined => {
  for (const tag of tags ?? []) {
    if (!tag.startsWith(STATUS_TAG_PREFIX)) continue
    const status = tag.slice(STATUS_TAG_PREFIX.length)
    if (isDocStatus(status)) return status
  }
  return undefined
}
