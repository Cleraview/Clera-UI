'use client'

import { forwardRef } from 'react'
import {
  FiArchive,
  FiCheckCircle,
  FiFile,
  FiFileText,
  FiFilm,
  FiImage,
  FiMusic,
  FiRotateCw,
  FiX,
} from 'react-icons/fi'
import { cn } from '@/utils/tailwind/tailwind'
import { Progress } from '@/components/progress'
import { BorderTrace } from '@/components/progress/traces'
import {
  AttachmentAction,
  resolveConfirmation,
  type AttachmentConfirm,
  type AttachmentConfirmation,
} from './AttachmentAction'
import {
  AttachmentMedia,
  RADIUS_PX,
  type AttachmentCardOrientation,
  type AttachmentSize,
  type AttachmentRounded,
  type AttachmentShape,
} from './AttachmentMedia'
import { fileKind, formatFileSize, type FileKind } from './utils'
import { styles } from './styles'
import { useAttachmentGroup } from './groupContext'

export type AttachmentStatus = 'idle' | 'uploading' | 'success' | 'error'
export type AttachmentLayout = 'row' | 'card'
export type AttachmentProgressDisplay = 'border' | 'bar'
export type {
  AttachmentCardOrientation,
  AttachmentSize,
  AttachmentRounded,
  AttachmentShape,
  AttachmentConfirm,
  AttachmentConfirmation,
}

export interface AttachmentProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'children'
> {
  name: string
  fileSize?: number
  type?: string
  status?: AttachmentStatus
  progress?: number | null
  progressDisplay?: AttachmentProgressDisplay
  layout?: AttachmentLayout
  shape?: AttachmentShape
  rounded?: AttachmentRounded
  size?: AttachmentSize
  cardOrientation?: AttachmentCardOrientation
  error?: React.ReactNode
  href?: string
  previewUrl?: string
  icon?: React.ReactNode
  disabled?: boolean
  onRemove?: () => void | Promise<void>
  onRetry?: () => void | Promise<void>
  confirmRemove?: AttachmentConfirm
  confirmRetry?: AttachmentConfirm
  removeLabel?: string
  cancelLabel?: string
  retryLabel?: string
}

const KIND_ICONS: Record<FileKind, React.ComponentType> = {
  image: FiImage,
  video: FiFilm,
  audio: FiMusic,
  pdf: FiFileText,
  archive: FiArchive,
  document: FiFileText,
  file: FiFile,
}

export const Attachment = forwardRef<HTMLDivElement, AttachmentProps>(
  (
    {
      name,
      fileSize,
      type,
      status = 'idle',
      progress = null,
      progressDisplay = 'border',
      layout = 'row',
      shape = 'rounded',
      rounded = 'lg',
      size = 'md',
      cardOrientation = 'vertical',
      error,
      href,
      previewUrl,
      icon,
      disabled = false,
      onRemove,
      onRetry,
      confirmRemove,
      confirmRetry,
      removeLabel = 'Remove',
      cancelLabel = 'Cancel upload',
      retryLabel = 'Retry',
      className,
      ...props
    },
    ref
  ) => {
    const KindIcon = KIND_ICONS[fileKind(name, type)]
    const sizeText = fileSize !== undefined ? formatFileSize(fileSize) : ''
    const uploading = status === 'uploading'
    const failed = status === 'error'
    const card = layout === 'card'
    const { fluid } = useAttachmentGroup()
    const overlayActions = card && cardOrientation === 'vertical'
    const actionLayout = overlayActions ? 'card' : 'row'
    const showRetry = failed && Boolean(onRetry)
    const percent =
      progress === null || Number.isNaN(progress)
        ? null
        : Math.round(Math.min(Math.max(progress, 0), 100))

    const ringValue = uploading && progressDisplay === 'border' ? percent : null

    const actions = (onRemove || showRetry) && (
      <div
        className={
          overlayActions
            ? styles.cardActions
            : card
              ? styles.cardActionsHorizontal
              : styles.actions
        }
      >
        {showRetry && onRetry && (
          <AttachmentAction
            label={`${retryLabel} ${name}`}
            className={styles.action({ layout: actionLayout })}
            disabled={disabled}
            onAction={onRetry}
            confirmation={resolveConfirmation(confirmRetry, {
              title: 'Retry upload?',
              message: `${name} will be uploaded again.`,
              okText: retryLabel,
              cancelText: 'Cancel',
              okButtonVariant: 'primary',
              cancelButtonVariant: 'ghost',
            })}
          >
            <FiRotateCw aria-hidden="true" />
          </AttachmentAction>
        )}
        {onRemove && (
          <AttachmentAction
            label={`${uploading ? cancelLabel : removeLabel} ${name}`}
            className={styles.action({ layout: actionLayout })}
            disabled={disabled}
            onAction={onRemove}
            confirmation={resolveConfirmation(
              confirmRemove,
              uploading
                ? {
                    title: 'Cancel upload?',
                    message: `${name} will stop uploading and be removed from the list.`,
                    okText: cancelLabel,
                    cancelText: 'Keep uploading',
                    okButtonVariant: 'destructive',
                    cancelButtonVariant: 'ghost',
                  }
                : {
                    title: 'Remove file?',
                    message: `${name} will be removed from the list.`,
                    okText: removeLabel,
                    cancelText: 'Cancel',
                    okButtonVariant: 'destructive',
                    cancelButtonVariant: 'ghost',
                  }
            )}
          >
            <FiX aria-hidden="true" />
          </AttachmentAction>
        )}
      </div>
    )

    const meta = (sizeText || status === 'success' || uploading) && (
      <span className={styles.meta({ size })}>
        {sizeText && <span>{sizeText}</span>}
        {uploading && percent !== null && progressDisplay === 'border' && (
          <span className="tabular-nums">{percent}%</span>
        )}
        {status === 'success' && (
          <span className={styles.success}>
            <FiCheckCircle aria-hidden="true" className={styles.successIcon} />
            <span className={styles.successText}>Uploaded</span>
          </span>
        )}
      </span>
    )

    return (
      <div
        ref={ref}
        data-testid="attachment"
        data-status={status}
        data-layout={layout}
        data-orientation={card ? cardOrientation : undefined}
        aria-busy={uploading || undefined}
        className={cn(
          styles.root({
            layout,
            orientation: cardOrientation,
            rounded,
            size,
            error: failed,
          }),
          className
        )}
        {...props}
      >
        <AttachmentMedia
          shape={shape}
          rounded={rounded}
          layout={layout}
          size={size}
          orientation={cardOrientation}
          error={failed}
          uploading={uploading}
          ringValue={ringValue}
          previewUrl={previewUrl}
          icon={icon ?? <KindIcon />}
        >
          {overlayActions && actions}
        </AttachmentMedia>

        <div
          className={
            !card
              ? styles.body
              : overlayActions
                ? styles.cardBody
                : cn(styles.cardBodyHorizontal, fluid && styles.cardBodyFluid)
          }
        >
          <span className={styles.name({ size })} title={name}>
            {href ? (
              <a href={href} className={styles.link} download={name}>
                {name}
              </a>
            ) : (
              name
            )}
          </span>

          {meta}

          {uploading && (
            <Progress
              value={progress}
              size="xs"
              aria-label={`Uploading ${name}`}
              className={progressDisplay === 'border' ? 'sr-only' : undefined}
            />
          )}

          {failed && error && (
            <span
              role="alert"
              className={cn(
                styles.error({ size }),
                card && styles.errorTruncate
              )}
              title={card && typeof error === 'string' ? error : undefined}
            >
              {error}
            </span>
          )}
        </div>

        {!overlayActions && actions}

        {card && ringValue !== null && (
          <BorderTrace
            percent={ringValue}
            thickness={2}
            radius={RADIUS_PX[rounded]}
            className={cn(styles.ring, styles.cardRing)}
            testId="attachment-ring"
          />
        )}
      </div>
    )
  }
)

Attachment.displayName = 'Attachment'
