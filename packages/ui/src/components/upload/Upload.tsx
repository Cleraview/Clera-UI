'use client'

import { forwardRef, useId, useRef, useState } from 'react'
import { FiUploadCloud } from 'react-icons/fi'
import { cn } from '@/utils/tailwind/tailwind'
import {
  AttachmentGroup,
  type AttachmentGroupItem,
  type AttachmentGroupNavigation,
  formatFileSize,
  type AttachmentProgressDisplay,
  type AttachmentSize,
  type AttachmentRounded,
  type AttachmentStatus,
  type AttachmentConfirm,
  type AttachmentCardOrientation,
  type AttachmentGroupOrientation,
} from '@/components/attachment'
import { Button } from '@/components/button'
import { useFilePicker, type FileRejection } from '@/hooks/use-file-picker'
import {
  useUploadQueue,
  type UploadQueue,
  type UploadQueueItem,
  type UploadQueueUploadFn,
  type UseUploadQueueOptions,
} from '@/hooks/use-upload-queue'
import { styles } from './styles'

export type UploadRejection = FileRejection

export interface UploadItem {
  id: string
  name: string
  size?: number
  type?: string
  status?: AttachmentStatus
  progress?: number | null
  error?: React.ReactNode
  href?: string
  previewUrl?: string
}

export type UploadConfirm =
  | AttachmentConfirm
  | ((item: UploadItem) => AttachmentConfirm)

export type UploadVariant = 'dashed' | 'solid' | 'ghost'

export type UploadSlot =
  | 'dropzone'
  | 'icon'
  | 'title'
  | 'description'
  | 'browse'
  | 'errors'
  | 'sources'

export type UploadClassNames = Partial<Record<UploadSlot, string>>

export type UploadItemsPlacement = 'top' | 'bottom' | 'start' | 'end'

export interface UploadSourceContext {
  addFiles: (files: FileList | File[]) => void
}

export interface UploadSource {
  id: string
  label: string
  icon?: React.ReactNode
  disabled?: boolean
  onSelect: (context: UploadSourceContext) => void
}

export type UploadOptions = Omit<
  UseUploadQueueOptions<unknown>,
  'upload' | 'onUploaded'
>

export interface UploadTitleContext {
  browse: React.ReactNode
  multiple: boolean
  disabled: boolean
}

export interface UploadProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'title' | 'children'
> {
  accept?: string
  multiple?: boolean
  maxSize?: number
  maxFiles?: number
  disabled?: boolean
  size?: AttachmentSize
  variant?: UploadVariant
  classNames?: UploadClassNames
  layout?: 'list' | 'cards'
  itemsPlacement?: UploadItemsPlacement
  sources?: UploadSource[]
  sourcesLabel?: React.ReactNode
  progressDisplay?: AttachmentProgressDisplay
  rounded?: AttachmentRounded
  cardOrientation?: AttachmentCardOrientation
  orientation?: AttachmentGroupOrientation
  navigation?: AttachmentGroupNavigation
  listMaxHeight?: number | string
  itemsPerView?: number
  name?: string
  title?: React.ReactNode | ((context: UploadTitleContext) => React.ReactNode)
  description?: React.ReactNode
  browseLabel?: string
  icon?: React.ReactNode
  items?: UploadItem[]
  upload?: UploadQueueUploadFn<unknown>
  uploadOptions?: UploadOptions
  onUploaded?: (result: unknown, item: UploadQueueItem<unknown>) => void
  queue?: UploadQueue<unknown>
  hideItems?: boolean
  onFilesAdded?: (files: File[]) => void
  onFilesRejected?: (rejections: UploadRejection[]) => void
  onRemove?: (item: UploadItem) => void | Promise<void>
  onRetry?: (item: UploadItem) => void | Promise<void>
  confirmRemove?: UploadConfirm
  confirmRetry?: UploadConfirm
  formatRejection?: (rejection: UploadRejection) => string
  children?: React.ReactNode
}

const noUpload: UploadQueueUploadFn<unknown> = () =>
  Promise.reject(new Error('Upload has no upload function'))

const fromQueue = (item: UploadQueueItem<unknown>): UploadItem => ({
  id: item.id,
  name: item.name,
  size: item.fileSize,
  type: item.type,
  status: item.status === 'queued' ? 'uploading' : item.status,
  progress: item.status === 'queued' ? null : item.progress,
  error: item.error,
  href: item.href,
  previewUrl: item.previewUrl,
})

export const Upload = forwardRef<HTMLDivElement, UploadProps>(
  (
    {
      accept,
      multiple = true,
      maxSize,
      maxFiles,
      disabled = false,
      size = 'md',
      variant = 'dashed',
      classNames,
      layout = 'list',
      itemsPlacement = 'bottom',
      sources = [],
      sourcesLabel = 'Or import from',
      progressDisplay = 'border',
      rounded = 'lg',
      cardOrientation = 'vertical',
      orientation,
      navigation = 'scroll',
      listMaxHeight = 320,
      itemsPerView,
      name,
      title,
      description,
      browseLabel = 'browse',
      icon,
      items: itemsProp,
      upload,
      uploadOptions,
      onUploaded,
      queue,
      hideItems = false,
      onFilesAdded,
      onFilesRejected,
      onRemove,
      onRetry,
      confirmRemove,
      confirmRetry,
      formatRejection,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const internalQueue = useUploadQueue<unknown>({
      ...uploadOptions,
      upload: upload ?? noUpload,
      onUploaded,
    })
    const activeQueue = queue ?? (upload ? internalQueue : undefined)
    const items =
      itemsProp ?? (activeQueue ? activeQueue.items.map(fromQueue) : [])
    const addFiles = onFilesAdded ?? activeQueue?.add
    const removeItem =
      onRemove ??
      (activeQueue
        ? (item: UploadItem) => activeQueue.remove(item.id)
        : undefined)
    const retryItem =
      onRetry ??
      (activeQueue
        ? (item: UploadItem) => activeQueue.retry(item.id)
        : undefined)
    const dragDepth = useRef(0)
    const [dragging, setDragging] = useState(false)
    const picker = useFilePicker({
      accept,
      multiple,
      maxSize,
      maxFiles,
      currentCount: items.length,
      disabled,
      name,
      onFilesAdded: addFiles,
      onFilesRejected,
    })
    const { rejections } = picker
    const titleId = useId()
    const descriptionId = useId()
    const errorsId = useId()

    const defaultRejectionMessage = (rejection: UploadRejection) => {
      const fileName = rejection.file.name
      if (rejection.reason === 'type')
        return `${fileName} is not an accepted file type.`
      if (rejection.reason === 'size')
        return `${fileName} is larger than ${formatFileSize(maxSize ?? 0)}.`
      return `${fileName} was not added. You can upload up to ${maxFiles} files.`
    }
    const rejectionMessage = formatRejection ?? defaultRejectionMessage

    const openPicker = picker.open

    const onDragEnter = (event: React.DragEvent) => {
      event.preventDefault()
      if (disabled) return
      dragDepth.current += 1
      setDragging(true)
    }

    const onDragLeave = (event: React.DragEvent) => {
      event.preventDefault()
      dragDepth.current = Math.max(0, dragDepth.current - 1)
      if (dragDepth.current === 0) setDragging(false)
    }

    const onDragOver = (event: React.DragEvent) => {
      event.preventDefault()
      if (event.dataTransfer)
        event.dataTransfer.dropEffect = disabled ? 'none' : 'copy'
    }

    const onDrop = (event: React.DragEvent) => {
      event.preventDefault()
      dragDepth.current = 0
      setDragging(false)
      picker.addFiles(event.dataTransfer?.files)
    }

    const onKeyDown = (event: React.KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return
      event.preventDefault()
      openPicker()
    }

    const browse = (
      <span className={cn(styles.browse, classNames?.browse)}>
        {browseLabel}
      </span>
    )

    const titleContent =
      typeof title === 'function'
        ? title({ browse, multiple, disabled })
        : (title ?? (
            <>
              Drag and drop {multiple ? 'files' : 'a file'} here, or {browse}
            </>
          ))

    const cards = layout === 'cards'
    const itemLayout = cards ? 'card' : 'row'
    const groupOrientation = orientation ?? (cards ? 'horizontal' : 'vertical')

    const attachmentItems = items.map<AttachmentGroupItem>(item => ({
      id: item.id,
      name: item.name,
      fileSize: item.size,
      type: item.type,
      status: item.status,
      progress: item.progress,
      error: item.error,
      href: item.href,
      previewUrl: item.previewUrl,
      onRemove: removeItem ? () => removeItem(item) : undefined,
      onRetry: retryItem ? () => retryItem(item) : undefined,
      confirmRemove:
        typeof confirmRemove === 'function'
          ? confirmRemove(item)
          : confirmRemove,
      confirmRetry:
        typeof confirmRetry === 'function' ? confirmRetry(item) : confirmRetry,
    }))

    const hints = [
      maxSize !== undefined ? `Up to ${formatFileSize(maxSize)}` : null,
      multiple && maxFiles !== undefined ? `${maxFiles} files max` : null,
    ].filter(Boolean)
    const descriptionContent =
      description ?? (hints.length > 0 ? hints.join(' · ') : null)

    const filesFirst = itemsPlacement === 'top' || itemsPlacement === 'start'
    const sideBySide = itemsPlacement === 'start' || itemsPlacement === 'end'

    const files = !hideItems && items.length > 0 && (
      <AttachmentGroup
        aria-label="Files"
        className={styles.files({ sideBySide })}
        orientation={groupOrientation}
        navigation={navigation}
        maxHeight={listMaxHeight}
        itemsPerView={itemsPerView}
        items={attachmentItems}
        layout={itemLayout}
        cardOrientation={cardOrientation}
        progressDisplay={progressDisplay}
        rounded={rounded}
        size={size}
        disabled={disabled}
      />
    )

    return (
      <div
        ref={ref}
        data-items-placement={itemsPlacement}
        className={cn(styles.root({ sideBySide }), className)}
        {...props}
      >
        {filesFirst && files}
        <div className={styles.main({ sideBySide })}>
          <div
            data-testid="upload-dropzone"
            role="button"
            tabIndex={disabled ? -1 : 0}
            data-dragging={dragging || undefined}
            data-disabled={disabled || undefined}
            aria-disabled={disabled || undefined}
            aria-labelledby={titleId}
            aria-describedby={
              [
                descriptionContent ? descriptionId : null,
                rejections.length > 0 ? errorsId : null,
              ]
                .filter(Boolean)
                .join(' ') || undefined
            }
            className={cn(
              styles.dropzone({ size, variant }),
              classNames?.dropzone
            )}
            onClick={openPicker}
            onKeyDown={onKeyDown}
            onDragEnter={onDragEnter}
            onDragLeave={onDragLeave}
            onDragOver={onDragOver}
            onDrop={onDrop}
          >
            <span
              className={cn(styles.icon, classNames?.icon)}
              aria-hidden="true"
            >
              {icon ?? <FiUploadCloud />}
            </span>
            <span
              id={titleId}
              className={cn(styles.title({ size }), classNames?.title)}
            >
              {titleContent}
            </span>
            {descriptionContent && (
              <span
                id={descriptionId}
                className={cn(
                  styles.description({ size }),
                  classNames?.description
                )}
              >
                {descriptionContent}
              </span>
            )}
            <input data-testid="upload-input" {...picker.inputProps} />
          </div>

          {sources.length > 0 && (
            <div
              data-testid="upload-sources"
              className={cn(styles.sources, classNames?.sources)}
            >
              <span className={styles.sourcesLabel}>{sourcesLabel}</span>
              <div className={styles.sourceList}>
                {sources.map(source => (
                  <Button
                    key={source.id}
                    type="button"
                    size="sm"
                    variant="outlineLight"
                    icon={source.icon}
                    disabled={disabled || source.disabled}
                    onClick={() =>
                      source.onSelect({ addFiles: picker.addFiles })
                    }
                  >
                    {source.label}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {rejections.length > 0 && (
            <ul
              id={errorsId}
              role="alert"
              className={cn(styles.errors, classNames?.errors)}
            >
              {rejections.map((rejection, i) => (
                <li key={`${rejection.file.name}-${i}`}>
                  {rejectionMessage(rejection)}
                </li>
              ))}
            </ul>
          )}
        </div>
        {!filesFirst && files}

        {children}
      </div>
    )
  }
)

Upload.displayName = 'Upload'
