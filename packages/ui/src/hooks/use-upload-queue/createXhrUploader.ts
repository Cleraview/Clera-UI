import type { UploadQueueContext, UploadQueueUploadFn } from './types'

export interface XhrUploadTarget {
  url: string
  method?: 'PUT' | 'POST' | 'PATCH'
  headers?: Record<string, string>
  fields?: Record<string, string | Blob>
  fileField?: string
  withCredentials?: boolean
}

export interface XhrUploadResponse<TTarget extends XhrUploadTarget> {
  target: TTarget
  status: number
  body: unknown
  headers: Record<string, string>
}

export interface CreateXhrUploaderOptions<
  TTarget extends XhrUploadTarget,
  TResult,
> {
  getTarget: (file: File) => TTarget | Promise<TTarget>
  parseResponse?: (
    response: XhrUploadResponse<TTarget>,
    file: File
  ) => TResult | Promise<TResult>
}

export class XhrUploadError extends Error {
  status: number
  body: unknown

  constructor(message: string, status = 0, body: unknown = null) {
    super(message)
    this.name = 'XhrUploadError'
    this.status = status
    this.body = body
  }
}

const abortError = () => {
  const error = new Error('Upload aborted')
  error.name = 'AbortError'
  return error
}

const parseBody = (xhr: XMLHttpRequest) => {
  const text = xhr.responseText
  if (!text) return null
  try {
    return JSON.parse(text) as unknown
  } catch {
    return text
  }
}

const parseHeaders = (raw: string) =>
  raw
    .trim()
    .split(/[\r\n]+/)
    .filter(Boolean)
    .reduce<Record<string, string>>((headers, line) => {
      const index = line.indexOf(':')
      if (index > 0)
        headers[line.slice(0, index).trim().toLowerCase()] = line
          .slice(index + 1)
          .trim()
      return headers
    }, {})

const buildBody = (file: File, target: XhrUploadTarget) => {
  const method = target.method ?? 'PUT'
  if (method === 'PUT' && !target.fields) return file
  const form = new FormData()
  Object.entries(target.fields ?? {}).forEach(([key, value]) =>
    form.append(key, value)
  )
  form.append(target.fileField ?? 'file', file)
  return form
}

const send = <TTarget extends XhrUploadTarget>(
  file: File,
  target: TTarget,
  { signal, onProgress }: UploadQueueContext
) =>
  new Promise<XhrUploadResponse<TTarget>>((resolve, reject) => {
    if (signal.aborted) {
      reject(abortError())
      return
    }
    const xhr = new XMLHttpRequest()
    const body = buildBody(file, target)
    xhr.open(target.method ?? 'PUT', target.url)
    xhr.withCredentials = Boolean(target.withCredentials)
    const headers = { ...target.headers }
    const hasContentType = Object.keys(headers).some(
      key => key.toLowerCase() === 'content-type'
    )
    if (body === file && file.type && !hasContentType)
      headers['Content-Type'] = file.type
    Object.entries(headers).forEach(([key, value]) =>
      xhr.setRequestHeader(key, value)
    )

    const onAbort = () => xhr.abort()
    signal.addEventListener('abort', onAbort)
    const cleanup = () => signal.removeEventListener('abort', onAbort)

    xhr.upload.onprogress = event => {
      if (event.lengthComputable && event.total > 0)
        onProgress((event.loaded / event.total) * 100)
    }
    xhr.onload = () => {
      cleanup()
      const response = {
        target,
        status: xhr.status,
        body: parseBody(xhr),
        headers: parseHeaders(xhr.getAllResponseHeaders()),
      }
      if (xhr.status >= 200 && xhr.status < 300) {
        onProgress(100)
        resolve(response)
      } else {
        reject(
          new XhrUploadError(
            `Upload failed with status ${xhr.status}`,
            xhr.status,
            response.body
          )
        )
      }
    }
    xhr.onerror = () => {
      cleanup()
      reject(new XhrUploadError('Network error while uploading'))
    }
    xhr.onabort = () => {
      cleanup()
      reject(abortError())
    }
    xhr.send(body)
  })

export function createXhrUploader<
  TTarget extends XhrUploadTarget,
  TResult = XhrUploadResponse<TTarget>,
>(
  options: CreateXhrUploaderOptions<TTarget, TResult>
): UploadQueueUploadFn<TResult> {
  return async (file, context) => {
    const target = await options.getTarget(file)
    if (context.signal.aborted) throw abortError()
    const response = await send(file, target, context)
    return options.parseResponse
      ? options.parseResponse(response, file)
      : (response as unknown as TResult)
  }
}
