import {
  isPlaygroundPreview,
  PREVIEW_READY_EVENT,
  previewApiOf,
  registerPreviewApi,
  type PreviewApi,
} from '@/blocks/playground/preview/previewBridge'

const createApi = (): PreviewApi => ({
  setArgs: jest.fn(),
  setAppearance: jest.fn(),
  runCheck: jest.fn(),
})

describe('previewBridge', () => {
  it('detects the playground preview query flag', () => {
    expect(isPlaygroundPreview('?story=a&clera-playground')).toBe(true)
    expect(isPlaygroundPreview('?story=a')).toBe(false)
  })

  it('exposes the api on the window and removes it on cleanup', () => {
    const api = createApi()
    const unregister = registerPreviewApi(api)
    expect(previewApiOf(window)).toBe(api)
    unregister()
    expect(previewApiOf(window)).toBeUndefined()
  })

  it('keeps a newer api when an older one unregisters', () => {
    const older = createApi()
    const newer = createApi()
    const unregisterOlder = registerPreviewApi(older)
    const unregisterNewer = registerPreviewApi(newer)
    unregisterOlder()
    expect(previewApiOf(window)).toBe(newer)
    unregisterNewer()
  })

  it('announces readiness on the hosting iframe element', () => {
    const iframe = document.createElement('iframe')
    document.body.appendChild(iframe)
    const onReady = jest.fn()
    iframe.addEventListener(PREVIEW_READY_EVENT, onReady)
    const frameElementSpy = jest
      .spyOn(window, 'frameElement', 'get')
      .mockReturnValue(iframe)
    const unregister = registerPreviewApi(createApi())
    expect(onReady).toHaveBeenCalledTimes(1)
    unregister()
    frameElementSpy.mockRestore()
    iframe.remove()
  })

  it('returns nothing for a missing window', () => {
    expect(previewApiOf(null)).toBeUndefined()
  })
})
