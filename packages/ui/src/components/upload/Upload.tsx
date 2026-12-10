'use client'

import { forwardRef, useId, useRef, useState } from 'react'
import { FiUploadCloud } from 'react-icons/fi'
import { cn } from '@/utils/tailwind/tailwind'
import {
  Attachment,
  AttachmentGroup,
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
import { validateFiles, type UploadRejection } from './validate'
import { styles } from './styles'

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
  layout?: 'list' | 'cards'
  progressDisplay?: AttachmentProgressDisplay
  rounded?: AttachmentRounded
  cardOrientation?: AttachmentCardOrientation
  orientation?: AttachmentGroupOrientation
  navigation?: AttachmentGroupNavigation
  listMaxHeight?: number | string
  itemsPerView?: number
  name?: string
  title?: React.ReactNode
  description?: React.ReactNode
  browseLabel?: string
  icon?: React.ReactNode
  items?: UploadItem[]
  onFilesAdded?: (files: File[]) => void
  onFilesRejected?: (rejections: UploadRejection[]) => void
  onRemove?: (item: UploadItem) => void | Promise<void>
  onRetry?: (item: UploadItem) => void | Promise<void>
  confirmRemove?: UploadConfirm
  confirmRetry?: UploadConfirm
  formatRejection?: (rejection: UploadRejection) => string
  children?: React.ReactNode
}

export const Upload = forwardRef<HTMLDivElement, UploadProps>(
  (
    {
      accept,
      multiple = true,
      maxSize,
      maxFiles,
      disabled = false,
      size = 'md',
      layout = 'list',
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
      items = [],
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
    const inputRef = useRef<HTMLInputElement>(null)
    const dragDepth = useRef(0)
    const [dragging, setDragging] = useState(false)
    const [rejections, setRejections] = useState<UploadRejection[]>([])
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

    const handleFiles = (list: FileList | File[] | null) => {
      if (disabled || !list) return
      const files = Array.from(list)
      if (files.length === 0) return
      const { accepted, rejected } = validateFiles(files, {
        accept,
        maxSize,
        maxFiles,
        multiple,
        currentCount: items.length,
      })
      setRejections(rejected)
      if (accepted.length > 0) onFilesAdded?.(accepted)
      if (rejected.length > 0) onFilesRejected?.(rejected)
    }

    const openPicker = () => {
      if (!disabled) inputRef.current?.click()
    }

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
      handleFiles(event.dataTransfer?.files ?? null)
    }

    const defaultTitle = (
      <>
        Drag and drop {multiple ? 'files' : 'a file'} here, or{' '}
        <button
          type="button"
          className={styles.browse}
          onClick={event => {
            event.stopPropagation()
            openPicker()
          }}
          disabled={disabled}
        >
          {browseLabel}
        </button>
      </>
    )

    const cards = layout === 'cards'
    const itemLayout = cards ? 'card' : 'row'
    const groupOrientation = orientation ?? (cards ? 'horizontal' : 'vertical')

    const renderItem = (item: UploadItem) => (
      <Attachment
        key={item.id}
        layout={itemLayout}
        cardOrientation={cardOrientation}
        progressDisplay={progressDisplay}
        rounded={rounded}
        size={size}
        name={item.name}
        fileSize={item.size}
        type={item.type}
        status={item.status}
        progress={item.progress}
        error={item.error}
        href={item.href}
        previewUrl={item.previewUrl}
        disabled={disabled}
        onRemove={onRemove ? () => onRemove(item) : undefined}
        onRetry={onRetry ? () => onRetry(item) : undefined}
        confirmRemove={
          typeof confirmRemove === 'function'
            ? confirmRemove(item)
            : confirmRemove
        }
        confirmRetry={
          typeof confirmRetry === 'function' ? confirmRetry(item) : confirmRetry
        }
      />
    )

    const hints = [
      maxSize !== undefined ? `Up to ${formatFileSize(maxSize)}` : null,
      multiple && maxFiles !== undefined ? `${maxFiles} files max` : null,
    ].filter(Boolean)
    const descriptionContent =
      description ?? (hints.length > 0 ? hints.join(' · ') : null)

    return (
      <div ref={ref} className={cn(styles.root, className)} {...props}>
        <div
          data-testid="upload-dropzone"
          data-dragging={dragging || undefined}
          aria-disabled={disabled || undefined}
          aria-describedby={
            [
              descriptionContent ? descriptionId : null,
              rejections.length > 0 ? errorsId : null,
            ]
              .filter(Boolean)
              .join(' ') || undefined
          }
          className={styles.dropzone({ size, dragging, disabled })}
          onClick={openPicker}
          onDragEnter={onDragEnter}
          onDragLeave={onDragLeave}
          onDragOver={onDragOver}
          onDrop={onDrop}
        >
          <span className={styles.icon} aria-hidden="true">
            {icon ?? <FiUploadCloud />}
          </span>
          <span className={styles.title}>{title ?? defaultTitle}</span>
          {descriptionContent && (
            <span id={descriptionId} className={styles.description}>
              {descriptionContent}
            </span>
          )}
          <input
            ref={inputRef}
            data-testid="upload-input"
            type="file"
            name={name}
            accept={accept}
            multiple={multiple}
            disabled={disabled}
            tabIndex={-1}
            className={styles.input}
            onClick={event => event.stopPropagation()}
            onChange={event => {
              handleFiles(event.target.files)
              event.target.value = ''
            }}
          />
        </div>

        {rejections.length > 0 && (
          <ul id={errorsId} role="alert" className={styles.errors}>
            {rejections.map((rejection, i) => (
              <li key={`${rejection.file.name}-${i}`}>
                {rejectionMessage(rejection)}
              </li>
            ))}
          </ul>
        )}

        {items.length > 0 && (
          <AttachmentGroup
            aria-label="Files"
            orientation={groupOrientation}
            navigation={navigation}
            maxHeight={listMaxHeight}
            itemsPerView={itemsPerView}
          >
            {items.map(renderItem)}
          </AttachmentGroup>
        )}

        {children}
      </div>
    )
  }
)

Upload.displayName = 'Upload'
