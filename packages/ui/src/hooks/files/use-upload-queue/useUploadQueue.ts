'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useIsomorphicLayoutEffect } from '../../utilities/use-isomorphic-layout-effect'
import type {
  UploadQueue,
  UploadQueueAttachment,
  UploadQueueDisplay,
  UploadQueueItem,
  UseUploadQueueOptions,
} from './types'

const DEFAULT_CONCURRENCY = 3
const CANCELLED_MESSAGE = 'Upload cancelled'
const DISPLAY_KEYS = ['name', 'fileSize', 'type', 'href', 'previewUrl'] as const

let idCounter = 0
const createId = () => {
  idCounter += 1
  return `upload-${Date.now().toString(36)}-${idCounter}`
}

const clampPercent = (value: number) => Math.min(Math.max(value, 0), 100)

const defaultFormatError = (error: unknown) =>
  error instanceof Error && error.message ? error.message : 'Upload failed'

const canPreview = (file: File) =>
  file.type.startsWith('image/') &&
  typeof URL !== 'undefined' &&
  typeof URL.createObjectURL === 'function'

const revoke = (url: string) => {
  if (typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function')
    URL.revokeObjectURL(url)
}

const pickDisplay = (display: UploadQueueDisplay) => {
  const shown: Partial<Record<(typeof DISPLAY_KEYS)[number], unknown>> = {}
  DISPLAY_KEYS.forEach(key => {
    if (display[key] !== undefined) shown[key] = display[key]
  })
  return shown as Omit<UploadQueueDisplay, 'id'>
}

const isActive = (item: UploadQueueItem<unknown>) =>
  item.status === 'queued' || item.status === 'uploading'

function createInitialItems<TResult>(
  options: UseUploadQueueOptions<TResult>
): UploadQueueItem<TResult>[] {
  return (options.initial ?? []).map(result => {
    const display = options.toAttachment
      ? options.toAttachment(result)
      : (result as unknown as UploadQueueDisplay)
    return {
      ...pickDisplay(display),
      id: display.id ?? createId(),
      name: display.name ?? 'File',
      status: 'success',
      progress: 100,
      result,
    }
  })
}

export function useUploadQueue<TResult = unknown>(
  options: UseUploadQueueOptions<TResult>
): UploadQueue<TResult> {
  const optionsRef = useRef(options)
  useIsomorphicLayoutEffect(() => {
    optionsRef.current = options
  })

  const [items, setItems] = useState<UploadQueueItem<TResult>[]>(() =>
    createInitialItems(options)
  )
  const itemsRef = useRef(items)
  const controllers = useRef(new Map<string, AbortController>())
  const attempts = useRef(new Map<string, number>())
  const previews = useRef(new Set<string>())
  const mounted = useRef(false)

  const actions = useMemo(() => {
    const find = (id: string) => itemsRef.current.find(item => item.id === id)

    const commit = (
      update: (
        current: UploadQueueItem<TResult>[]
      ) => UploadQueueItem<TResult>[]
    ) => {
      const next = update(itemsRef.current)
      itemsRef.current = next
      if (mounted.current) setItems(next)
    }

    const patch = (id: string, changes: Partial<UploadQueueItem<TResult>>) =>
      commit(current =>
        current.map(item => (item.id === id ? { ...item, ...changes } : item))
      )

    const dropPreview = (url?: string) => {
      if (!url || !previews.current.has(url)) return
      previews.current.delete(url)
      revoke(url)
    }

    const finish = () => {
      pump()
      if (!itemsRef.current.some(isActive))
        optionsRef.current.onSettled?.(itemsRef.current)
    }

    const succeed = (id: string, file: File, result: TResult) => {
      attempts.current.delete(id)
      const display = optionsRef.current.toAttachment?.(result, file)
      const shown = display ? pickDisplay(display) : {}
      const previous = find(id)
      if (shown.previewUrl && shown.previewUrl !== previous?.previewUrl)
        dropPreview(previous?.previewUrl)
      patch(id, {
        ...shown,
        status: 'success',
        progress: 100,
        error: undefined,
        cause: undefined,
        result,
      })
      const done = find(id)
      if (done) optionsRef.current.onUploaded?.(result, done)
      finish()
    }

    const fail = (id: string, error: unknown) => {
      const tries = attempts.current.get(id) ?? 0
      if (tries < (optionsRef.current.autoRetry ?? 0)) {
        attempts.current.set(id, tries + 1)
        patch(id, { status: 'queued', progress: null })
        pump()
        return
      }
      attempts.current.delete(id)
      const current = find(id)
      if (!current) return
      const format = optionsRef.current.formatError ?? defaultFormatError
      patch(id, {
        status: 'error',
        progress: null,
        error: format(error, current),
        cause: error,
      })
      const failed = find(id)
      if (failed) optionsRef.current.onError?.(error, failed)
      finish()
    }

    const start = (id: string) => {
      const file = find(id)?.file
      if (!file) return
      const controller = new AbortController()
      controllers.current.set(id, controller)
      patch(id, {
        status: 'uploading',
        progress: 0,
        error: undefined,
        cause: undefined,
      })

      const owns = () => controllers.current.get(id) === controller
      const context = {
        signal: controller.signal,
        onProgress: (percent: number) => {
          if (owns() && Number.isFinite(percent))
            patch(id, { progress: clampPercent(percent) })
        },
      }

      let request: Promise<TResult>
      try {
        request = Promise.resolve(optionsRef.current.upload(file, context))
      } catch (error) {
        request = Promise.reject(error)
      }

      request.then(
        result => {
          if (!owns()) return
          controllers.current.delete(id)
          succeed(id, file, result)
        },
        error => {
          if (!owns()) return
          controllers.current.delete(id)
          fail(id, error)
        }
      )
    }

    const pump = () => {
      const limit = Math.max(
        1,
        optionsRef.current.concurrency ?? DEFAULT_CONCURRENCY
      )
      let running = itemsRef.current.filter(
        item => item.status === 'uploading'
      ).length
      const waiting = itemsRef.current.filter(item => item.status === 'queued')
      for (const item of waiting) {
        if (running >= limit) break
        start(item.id)
        running += 1
      }
    }

    const abort = (id: string) => {
      controllers.current.get(id)?.abort()
      controllers.current.delete(id)
      attempts.current.delete(id)
    }

    const cancelOne = (id: string) => {
      const item = find(id)
      if (!item || !isActive(item)) return false
      abort(id)
      patch(id, {
        status: 'error',
        progress: null,
        error: CANCELLED_MESSAGE,
        cause: undefined,
      })
      return true
    }

    const requeue = (id: string) => {
      const item = find(id)
      if (!item || item.status !== 'error' || !item.file) return false
      attempts.current.delete(id)
      patch(id, {
        status: 'queued',
        progress: null,
        error: undefined,
        cause: undefined,
      })
      return true
    }

    return {
      add: (files: FileList | File[] | null | undefined) => {
        const list = Array.from(files ?? [])
        if (list.length === 0) return
        const preview = optionsRef.current.preview ?? true
        const added = list.map<UploadQueueItem<TResult>>(file => {
          const previewUrl =
            preview && canPreview(file) ? URL.createObjectURL(file) : undefined
          if (previewUrl) previews.current.add(previewUrl)
          return {
            id: createId(),
            name: file.name,
            fileSize: file.size,
            type: file.type || undefined,
            previewUrl,
            status: 'queued',
            progress: null,
            file,
          }
        })
        commit(current => [...current, ...added])
        pump()
      },
      retry: (id: string) => {
        if (requeue(id)) pump()
      },
      retryAll: () => {
        const ids = itemsRef.current.map(item => item.id)
        if (ids.map(requeue).some(Boolean)) pump()
      },
      cancel: (id: string) => {
        if (cancelOne(id)) finish()
      },
      cancelAll: () => {
        const ids = itemsRef.current.filter(isActive).map(item => item.id)
        if (ids.map(cancelOne).some(Boolean)) finish()
      },
      remove: async (id: string) => {
        const item = find(id)
        if (!item) return
        if (item.status === 'success') await optionsRef.current.onRemove?.(item)
        const wasActive = isActive(item)
        abort(id)
        dropPreview(item.previewUrl)
        commit(current => current.filter(entry => entry.id !== id))
        if (wasActive) finish()
      },
      reset: () => {
        controllers.current.forEach(controller => controller.abort())
        controllers.current.clear()
        attempts.current.clear()
        previews.current.forEach(revoke)
        previews.current.clear()
        commit(() => [])
      },
    }
  }, [])

  useEffect(() => {
    mounted.current = true
    const activeControllers = controllers.current
    const activePreviews = previews.current
    return () => {
      mounted.current = false
      activeControllers.forEach(controller => controller.abort())
      activeControllers.clear()
      activePreviews.forEach(revoke)
      activePreviews.clear()
    }
  }, [])

  return useMemo(() => {
    const getAttachmentProps = (
      item: UploadQueueItem<TResult>
    ): UploadQueueAttachment => {
      const queued = item.status === 'queued'
      return {
        id: item.id,
        name: item.name,
        fileSize: item.fileSize,
        type: item.type,
        href: item.href,
        previewUrl: item.previewUrl,
        status: item.status === 'queued' ? 'uploading' : item.status,
        progress: queued ? null : item.progress,
        error: item.error,
        onRemove: () => actions.remove(item.id),
        onRetry:
          item.status === 'error' && item.file
            ? () => actions.retry(item.id)
            : undefined,
      }
    }

    const isUploading = items.some(isActive)
    const tracked = items.filter(item => item.file && item.status !== 'error')
    const progress =
      isUploading && tracked.length > 0
        ? Math.round(
            tracked.reduce(
              (total, item) =>
                total +
                (item.status === 'success' ? 100 : (item.progress ?? 0)),
              0
            ) / tracked.length
          )
        : null

    return {
      ...actions,
      items,
      attachments: items.map(getAttachmentProps),
      results: items
        .filter(item => item.status === 'success' && 'result' in item)
        .map(item => item.result as TResult),
      isUploading,
      hasErrors: items.some(item => item.status === 'error'),
      progress,
      getAttachmentProps,
    }
  }, [items, actions])
}
