'use client'

import { useCallback, useMemo, useRef, useState } from 'react'
import { validateFiles, type FileRejection, type FileRules } from './validate'

export interface UseFilePickerOptions extends FileRules {
  disabled?: boolean
  name?: string
  onFilesAdded?: (files: File[]) => void
  onFilesRejected?: (rejections: FileRejection[]) => void
}

export interface FilePickerInputProps {
  ref: React.RefObject<HTMLInputElement | null>
  type: 'file'
  name?: string
  accept?: string
  multiple: boolean
  disabled?: boolean
  hidden: true
  tabIndex: -1
  onClick: (event: React.MouseEvent<HTMLInputElement>) => void
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}

export interface FilePicker {
  open: () => void
  addFiles: (list: FileList | File[] | null | undefined) => void
  inputProps: FilePickerInputProps
  rejections: FileRejection[]
  clearRejections: () => void
}

export function useFilePicker({
  accept,
  multiple = true,
  maxSize,
  maxFiles,
  currentCount = 0,
  disabled = false,
  name,
  onFilesAdded,
  onFilesRejected,
}: UseFilePickerOptions = {}): FilePicker {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [rejections, setRejections] = useState<FileRejection[]>([])

  const addFiles = useCallback(
    (list: FileList | File[] | null | undefined) => {
      if (disabled || !list) return
      const files = Array.from(list)
      if (files.length === 0) return
      const { accepted, rejected } = validateFiles(files, {
        accept,
        maxSize,
        maxFiles,
        multiple,
        currentCount,
      })
      setRejections(rejected)
      if (accepted.length > 0) onFilesAdded?.(accepted)
      if (rejected.length > 0) onFilesRejected?.(rejected)
    },
    [
      accept,
      currentCount,
      disabled,
      maxFiles,
      maxSize,
      multiple,
      onFilesAdded,
      onFilesRejected,
    ]
  )

  const open = useCallback(() => {
    if (!disabled) inputRef.current?.click()
  }, [disabled])

  const clearRejections = useCallback(() => setRejections([]), [])

  const inputProps = useMemo<FilePickerInputProps>(
    () => ({
      ref: inputRef,
      type: 'file',
      name,
      accept,
      multiple,
      disabled,
      hidden: true,
      tabIndex: -1,
      onClick: event => event.stopPropagation(),
      onChange: event => {
        addFiles(event.target.files)
        event.target.value = ''
      },
    }),
    [accept, addFiles, disabled, multiple, name]
  )

  return { open, addFiles, inputProps, rejections, clearRejections }
}
