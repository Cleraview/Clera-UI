'use client'

import { forwardRef } from 'react'
import { FiDownload } from 'react-icons/fi'
import { fileKind, formatFileSize } from '@/components/attachment'
import { KIND_ICONS } from '@/components/attachment/kindIcons'
import { cn } from '@/utils/tailwind/tailwind'
import { partStyles as styles } from './styles'

export interface BubbleFileIcons {
  file?: React.ReactNode
  download?: React.ReactNode
}

export interface BubbleFileProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string
  size?: number
  type?: string
  href?: string
  icons?: BubbleFileIcons
  downloadLabel?: string
}

export const BubbleFile = forwardRef<HTMLDivElement, BubbleFileProps>(
  (
    {
      name,
      size,
      type,
      href,
      icons,
      downloadLabel = 'Download',
      className,
      ...props
    },
    ref
  ) => {
    const KindIcon = KIND_ICONS[fileKind(name, type)]
    const extension = name.includes('.')
      ? name.split('.').pop()!.toUpperCase()
      : ''
    const meta = [size !== undefined ? formatFileSize(size) : '', extension]
      .filter(Boolean)
      .join(' · ')

    return (
      <div ref={ref} className={cn(styles.file, className)} {...props}>
        <span aria-hidden="true" className={styles.fileIcon}>
          {icons?.file ?? <KindIcon />}
        </span>
        <span className={styles.fileText}>
          <span className={styles.fileName} title={name}>
            {name}
          </span>
          {meta && (
            <span className={cn(styles.fileMeta, styles.secondary)}>
              {meta}
            </span>
          )}
        </span>
        {href && (
          <a
            href={href}
            download={name}
            aria-label={`${downloadLabel} ${name}`}
            className={styles.fileAction}
          >
            {icons?.download ?? <FiDownload aria-hidden="true" />}
          </a>
        )}
      </div>
    )
  }
)

BubbleFile.displayName = 'BubbleFile'
