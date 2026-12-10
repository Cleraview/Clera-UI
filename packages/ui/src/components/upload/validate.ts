export type UploadRejectionReason = 'type' | 'size' | 'count'

export interface UploadRejection {
  file: File
  reason: UploadRejectionReason
}

export interface UploadRules {
  accept?: string
  maxSize?: number
  maxFiles?: number
  multiple?: boolean
  currentCount?: number
}

export function matchesAccept(file: File, accept?: string): boolean {
  if (!accept?.trim()) return true
  const name = file.name.toLowerCase()
  const type = (file.type || '').toLowerCase()
  return accept
    .split(',')
    .map(rule => rule.trim().toLowerCase())
    .filter(Boolean)
    .some(rule => {
      if (rule.startsWith('.')) return name.endsWith(rule)
      if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1))
      return type === rule
    })
}

export function validateFiles(
  files: File[],
  { accept, maxSize, maxFiles, multiple = true, currentCount = 0 }: UploadRules
): { accepted: File[]; rejected: UploadRejection[] } {
  const accepted: File[] = []
  const rejected: UploadRejection[] = []
  const limit = multiple ? (maxFiles ?? Number.POSITIVE_INFINITY) : 1
  const candidates = multiple ? files : files.slice(0, 1)

  candidates.forEach(file => {
    if (!matchesAccept(file, accept)) {
      rejected.push({ file, reason: 'type' })
    } else if (maxSize !== undefined && file.size > maxSize) {
      rejected.push({ file, reason: 'size' })
    } else if (currentCount + accepted.length >= limit && multiple) {
      rejected.push({ file, reason: 'count' })
    } else {
      accepted.push(file)
    }
  })

  return { accepted, rejected }
}
