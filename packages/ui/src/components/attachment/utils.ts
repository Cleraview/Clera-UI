export type FileKind =
  | 'image'
  | 'video'
  | 'audio'
  | 'pdf'
  | 'archive'
  | 'document'
  | 'file'

const UNITS = ['B', 'KB', 'MB', 'GB', 'TB']

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return ''
  if (bytes < 1024) return `${bytes} B`
  const exponent = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    UNITS.length - 1
  )
  const value = bytes / 1024 ** exponent
  return `${value >= 10 ? Math.round(value) : Number(value.toFixed(1))} ${UNITS[exponent]}`
}

const ARCHIVE = ['zip', 'rar', '7z', 'tar', 'gz']
const DOCUMENT = [
  'doc',
  'docx',
  'txt',
  'md',
  'rtf',
  'csv',
  'xls',
  'xlsx',
  'ppt',
  'pptx',
]

export function fileKind(name: string, type?: string): FileKind {
  const mime = type ?? ''
  const ext = name.includes('.') ? name.split('.').pop()!.toLowerCase() : ''
  if (mime.startsWith('image/')) return 'image'
  if (mime.startsWith('video/')) return 'video'
  if (mime.startsWith('audio/')) return 'audio'
  if (mime === 'application/pdf' || ext === 'pdf') return 'pdf'
  if (ARCHIVE.includes(ext) || /zip|compressed|tar/.test(mime)) return 'archive'
  if (DOCUMENT.includes(ext) || mime.startsWith('text/')) return 'document'
  return 'file'
}
