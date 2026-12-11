import { act, renderHook } from '@testing-library/react'
import {
  useUploadQueue,
  type UploadQueueContext,
  type UseUploadQueueOptions,
} from '..'

const makeFile = (name: string, type = 'text/plain') =>
  new File(['x'], name, { type })

interface Deferred<T> {
  resolve: (value: T) => void
  reject: (error: unknown) => void
  context: UploadQueueContext
  file: File
}

const controlledUpload = <T,>() => {
  const calls: Deferred<T>[] = []
  const upload = jest.fn(
    (file: File, context: UploadQueueContext) =>
      new Promise<T>((resolve, reject) => {
        calls.push({ resolve, reject, context, file })
      })
  )
  return { upload, calls }
}

const setup = <T,>(options: UseUploadQueueOptions<T>) =>
  renderHook(() => useUploadQueue<T>(options))

describe('hooks/useUploadQueue', () => {
  it('uploads added files and reports progress and results', async () => {
    const { upload, calls } = controlledUpload<{ key: string }>()
    const onUploaded = jest.fn()
    const onSettled = jest.fn()
    const { result } = setup({ upload, onUploaded, onSettled })

    act(() => result.current.add([makeFile('a.txt')]))
    expect(result.current.items[0]).toMatchObject({
      name: 'a.txt',
      status: 'uploading',
      progress: 0,
    })
    expect(result.current.isUploading).toBe(true)

    act(() => calls[0].context.onProgress(40))
    expect(result.current.items[0].progress).toBe(40)
    expect(result.current.progress).toBe(40)

    await act(async () => calls[0].resolve({ key: 'k1' }))
    expect(result.current.items[0]).toMatchObject({
      status: 'success',
      progress: 100,
      result: { key: 'k1' },
    })
    expect(result.current.results).toEqual([{ key: 'k1' }])
    expect(result.current.isUploading).toBe(false)
    expect(result.current.progress).toBeNull()
    expect(onUploaded).toHaveBeenCalledWith(
      { key: 'k1' },
      expect.objectContaining({ name: 'a.txt' })
    )
    expect(onSettled).toHaveBeenCalledTimes(1)
  })

  it('maps the response with toAttachment and keeps the item id', async () => {
    const { upload, calls } = controlledUpload<{
      fileId: string
      url: string
    }>()
    const { result } = setup({
      upload,
      toAttachment: record => ({
        id: record.fileId,
        name: 'renamed.txt',
        href: record.url,
      }),
    })

    act(() => result.current.add([makeFile('a.txt')]))
    const id = result.current.items[0].id
    await act(async () => calls[0].resolve({ fileId: 'f1', url: '/f1' }))

    expect(result.current.items[0]).toMatchObject({
      id,
      name: 'renamed.txt',
      href: '/f1',
      fileSize: 1,
    })
  })

  it('starts with saved records as uploaded items', () => {
    const { result } = setup({
      upload: jest.fn(),
      initial: [{ fileId: 'f1', fileName: 'saved.pdf' }],
      toAttachment: record => ({ id: record.fileId, name: record.fileName }),
    })
    expect(result.current.items).toEqual([
      expect.objectContaining({
        id: 'f1',
        name: 'saved.pdf',
        status: 'success',
      }),
    ])
    expect(result.current.results).toEqual([
      { fileId: 'f1', fileName: 'saved.pdf' },
    ])
  })

  it('runs at most the given number of uploads at once', async () => {
    const { upload, calls } = controlledUpload<string>()
    const { result } = setup({ upload, concurrency: 2 })

    act(() => result.current.add([makeFile('a'), makeFile('b'), makeFile('c')]))
    expect(upload).toHaveBeenCalledTimes(2)
    expect(result.current.items.map(item => item.status)).toEqual([
      'uploading',
      'uploading',
      'queued',
    ])
    expect(result.current.attachments[2]).toMatchObject({
      status: 'uploading',
      progress: null,
    })

    await act(async () => calls[0].resolve('a'))
    expect(upload).toHaveBeenCalledTimes(3)
    expect(calls[2].file.name).toBe('c')
  })

  it('marks failures, formats the error and retries on request', async () => {
    const { upload, calls } = controlledUpload<string>()
    const onError = jest.fn()
    const { result } = setup({ upload, onError })

    act(() => result.current.add([makeFile('a')]))
    await act(async () => calls[0].reject(new Error('Server said no')))

    expect(result.current.items[0]).toMatchObject({
      status: 'error',
      error: 'Server said no',
    })
    expect(result.current.hasErrors).toBe(true)
    expect(onError).toHaveBeenCalledTimes(1)
    expect(result.current.attachments[0].onRetry).toEqual(expect.any(Function))

    act(() => result.current.attachments[0].onRetry?.())
    expect(upload).toHaveBeenCalledTimes(2)
    await act(async () => calls[1].resolve('ok'))
    expect(result.current.items[0].status).toBe('success')
  })

  it('retries failed uploads automatically before showing an error', async () => {
    const { upload, calls } = controlledUpload<string>()
    const { result } = setup({ upload, autoRetry: 1 })

    act(() => result.current.add([makeFile('a')]))
    await act(async () => calls[0].reject(new Error('flaky')))
    expect(upload).toHaveBeenCalledTimes(2)
    expect(result.current.items[0].status).toBe('uploading')

    await act(async () => calls[1].reject(new Error('still down')))
    expect(result.current.items[0]).toMatchObject({
      status: 'error',
      error: 'still down',
    })
  })

  it('aborts an upload when it is cancelled or removed', async () => {
    const { upload, calls } = controlledUpload<string>()
    const { result } = setup({ upload })

    act(() => result.current.add([makeFile('a'), makeFile('b')]))
    act(() => result.current.cancel(result.current.items[0].id))
    expect(calls[0].context.signal.aborted).toBe(true)
    expect(result.current.items[0]).toMatchObject({
      status: 'error',
      error: 'Upload cancelled',
    })

    await act(() => result.current.attachments[1].onRemove())
    expect(calls[1].context.signal.aborted).toBe(true)
    expect(result.current.items).toHaveLength(1)

    await act(async () => calls[0].resolve('late'))
    expect(result.current.items[0].status).toBe('error')
  })

  it('cancels and retries everything at once', () => {
    const { upload, calls } = controlledUpload<string>()
    const { result } = setup({ upload, concurrency: 1 })

    act(() => result.current.add([makeFile('a'), makeFile('b')]))
    act(() => result.current.cancelAll())
    expect(upload).toHaveBeenCalledTimes(1)
    expect(calls[0].context.signal.aborted).toBe(true)
    expect(result.current.items.map(item => item.status)).toEqual([
      'error',
      'error',
    ])

    act(() => result.current.retryAll())
    expect(result.current.items.map(item => item.status)).toEqual([
      'uploading',
      'queued',
    ])
  })

  it('calls onRemove for uploaded files and keeps them when it fails', async () => {
    const onRemove = jest
      .fn()
      .mockRejectedValueOnce(new Error('cannot delete'))
      .mockResolvedValueOnce(undefined)
    const { result } = setup({
      upload: jest.fn(),
      initial: [{ id: 'f1', name: 'saved.pdf' }],
      onRemove,
    })

    await act(async () => {
      await expect(result.current.remove('f1')).rejects.toThrow('cannot delete')
    })
    expect(result.current.items).toHaveLength(1)

    await act(() => result.current.remove('f1'))
    expect(onRemove).toHaveBeenCalledTimes(2)
    expect(result.current.items).toHaveLength(0)
  })

  it('creates and revokes image previews', async () => {
    const createObjectURL = jest.fn(() => 'blob:preview')
    const revokeObjectURL = jest.fn()
    Object.assign(URL, { createObjectURL, revokeObjectURL })
    const { result, unmount } = setup({
      upload: jest.fn(() => new Promise(() => {})),
    })

    act(() =>
      result.current.add([
        makeFile('photo.png', 'image/png'),
        makeFile('a.txt'),
      ])
    )
    expect(createObjectURL).toHaveBeenCalledTimes(1)
    expect(result.current.items[0].previewUrl).toBe('blob:preview')
    expect(result.current.items[1].previewUrl).toBeUndefined()

    unmount()
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:preview')
  })

  it('clears everything on reset', () => {
    const { upload, calls } = controlledUpload<string>()
    const { result } = setup({ upload })
    act(() => result.current.add([makeFile('a')]))
    act(() => result.current.reset())
    expect(calls[0].context.signal.aborted).toBe(true)
    expect(result.current.items).toEqual([])
  })
})
