import type { ReactNode } from 'react'

export type UploadQueueStatus = 'queued' | 'uploading' | 'success' | 'error'

export interface UploadQueueContext {
  onProgress: (percent: number) => void
  signal: AbortSignal
}

export type UploadQueueUploadFn<TResult> = (
  file: File,
  context: UploadQueueContext
) => Promise<TResult>

export interface UploadQueueDisplay {
  id?: string
  name?: string
  fileSize?: number
  type?: string
  href?: string
  previewUrl?: string
}

export interface UploadQueueItem<TResult = unknown> {
  id: string
  name: string
  fileSize?: number
  type?: string
  href?: string
  previewUrl?: string
  status: UploadQueueStatus
  progress: number | null
  error?: ReactNode
  cause?: unknown
  file?: File
  result?: TResult
}

export interface UploadQueueAttachment {
  id: string
  name: string
  fileSize?: number
  type?: string
  href?: string
  previewUrl?: string
  status: 'uploading' | 'success' | 'error' | 'idle'
  progress: number | null
  error?: ReactNode
  onRemove: () => Promise<void>
  onRetry?: () => void
}

export interface UseUploadQueueOptions<TResult> {
  upload: UploadQueueUploadFn<TResult>
  toAttachment?: (result: TResult, file?: File) => UploadQueueDisplay
  initial?: TResult[]
  concurrency?: number
  autoRetry?: number
  preview?: boolean
  formatError?: (error: unknown, item: UploadQueueItem<TResult>) => ReactNode
  onUploaded?: (result: TResult, item: UploadQueueItem<TResult>) => void
  onError?: (error: unknown, item: UploadQueueItem<TResult>) => void
  onSettled?: (items: UploadQueueItem<TResult>[]) => void
  onRemove?: (item: UploadQueueItem<TResult>) => void | Promise<void>
}

export interface UploadQueue<TResult = unknown> {
  items: UploadQueueItem<TResult>[]
  attachments: UploadQueueAttachment[]
  results: TResult[]
  isUploading: boolean
  hasErrors: boolean
  progress: number | null
  add: (files: FileList | File[] | null | undefined) => void
  retry: (id: string) => void
  retryAll: () => void
  cancel: (id: string) => void
  cancelAll: () => void
  remove: (id: string) => Promise<void>
  reset: () => void
  getAttachmentProps(item: UploadQueueItem<TResult>): UploadQueueAttachment
}
