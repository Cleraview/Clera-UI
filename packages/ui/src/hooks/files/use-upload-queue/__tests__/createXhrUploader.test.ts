import { createXhrUploader, XhrUploadError } from '..'

class FakeXhr {
  static last: FakeXhr
  method = ''
  url = ''
  headers: Record<string, string> = {}
  body: unknown
  status = 0
  responseText = ''
  withCredentials = false
  aborted = false
  upload: { onprogress: ((event: Partial<ProgressEvent>) => void) | null } = {
    onprogress: null,
  }
  onload: (() => void) | null = null
  onerror: (() => void) | null = null
  onabort: (() => void) | null = null

  constructor() {
    FakeXhr.last = this
  }
  open(method: string, url: string) {
    this.method = method
    this.url = url
  }
  setRequestHeader(key: string, value: string) {
    this.headers[key] = value
  }
  getAllResponseHeaders() {
    return 'ETag: "abc"\r\nContent-Type: application/json'
  }
  send(body: unknown) {
    this.body = body
  }
  abort() {
    this.aborted = true
    this.onabort?.()
  }
  respond(status: number, text = '') {
    this.status = status
    this.responseText = text
    this.onload?.()
  }
}

const file = new File(['hello'], 'photo.png', { type: 'image/png' })
const tick = () => new Promise(resolve => setTimeout(resolve, 0))

beforeEach(() => {
  Object.assign(global, { XMLHttpRequest: FakeXhr })
})

const context = (controller = new AbortController()) => ({
  signal: controller.signal,
  onProgress: jest.fn(),
})

describe('hooks/createXhrUploader', () => {
  it('sends the raw file with PUT for presigned URLs and reports progress', async () => {
    const ctx = context()
    const upload = createXhrUploader({
      getTarget: async () => ({ url: 'https://bucket/key', key: 'key' }),
    })
    const request = upload(file, ctx)
    await tick()

    const xhr = FakeXhr.last
    expect(xhr.method).toBe('PUT')
    expect(xhr.url).toBe('https://bucket/key')
    expect(xhr.body).toBe(file)
    expect(xhr.headers['Content-Type']).toBe('image/png')

    xhr.upload.onprogress?.({ lengthComputable: true, loaded: 5, total: 10 })
    expect(ctx.onProgress).toHaveBeenCalledWith(50)

    xhr.respond(200)
    await expect(request).resolves.toMatchObject({
      status: 200,
      body: null,
      target: { key: 'key' },
      headers: { etag: '"abc"' },
    })
  })

  it('posts form data with fields before the file', async () => {
    const upload = createXhrUploader({
      getTarget: () => ({
        url: '/api/files',
        method: 'POST',
        fields: { folder: 'docs' },
        fileField: 'upload',
        headers: { Authorization: 'Bearer t' },
      }),
      parseResponse: response => response.body as { id: string },
    })
    const request = upload(file, context())
    await tick()

    const xhr = FakeXhr.last
    const form = xhr.body as FormData
    expect([...form.keys()]).toEqual(['folder', 'upload'])
    expect(xhr.headers).toEqual({ Authorization: 'Bearer t' })

    xhr.respond(201, '{"id":"f1"}')
    await expect(request).resolves.toEqual({ id: 'f1' })
  })

  it('rejects with the status for failed responses and network errors', async () => {
    const upload = createXhrUploader({ getTarget: () => ({ url: '/up' }) })

    const failed = upload(file, context())
    await tick()
    FakeXhr.last.respond(403, 'denied')
    await expect(failed).rejects.toMatchObject({
      name: 'XhrUploadError',
      status: 403,
      body: 'denied',
    })

    const offline = upload(file, context())
    await tick()
    FakeXhr.last.onerror?.()
    await expect(offline).rejects.toBeInstanceOf(XhrUploadError)
  })

  it('aborts the request when the signal fires', async () => {
    const controller = new AbortController()
    const upload = createXhrUploader({ getTarget: () => ({ url: '/up' }) })
    const request = upload(file, context(controller))
    await tick()

    controller.abort()
    expect(FakeXhr.last.aborted).toBe(true)
    await expect(request).rejects.toMatchObject({ name: 'AbortError' })
  })
})
