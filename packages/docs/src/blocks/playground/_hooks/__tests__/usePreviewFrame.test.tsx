import { act, renderHook } from '@testing-library/react'
import { usePreviewFrame } from '@/blocks/playground/_hooks/usePreviewFrame'
import {
  PREVIEW_READY_EVENT,
  type PreviewApi,
  type PreviewAppearance,
} from '@/blocks/playground/preview/previewBridge'

jest.mock('@storybook/addon-docs/blocks', () => ({
  DocsContext: { Provider: () => null },
  useOf: jest.fn(),
}))

const appearance: PreviewAppearance = {
  theme: 'dark',
  direction: 'ltr',
  background: 'surface',
  outlines: false,
}

const setup = (initialArgs: Record<string, unknown>) => {
  const iframe = document.createElement('iframe')
  document.body.appendChild(iframe)
  const frameWindow = iframe.contentWindow as Window & {
    cleraPlayground?: PreviewApi
  }
  const api: PreviewApi = {
    setArgs: jest.fn(),
    setAppearance: jest.fn(),
    runCheck: jest.fn().mockResolvedValue({ violations: [] }),
  }
  const channel = { on: jest.fn(), off: jest.fn(), emit: jest.fn() }
  const onArgs = jest.fn()
  const iframeRef = { current: iframe }
  const hook = renderHook(
    ({ args }) =>
      usePreviewFrame(iframeRef, {
        isEnabled: true,
        frameKey: 0,
        args,
        appearance,
        channel,
        onArgs,
      }),
    { initialProps: { args: initialArgs } }
  )
  const announce = () =>
    act(() => {
      frameWindow.cleraPlayground = api
      iframe.dispatchEvent(new Event(PREVIEW_READY_EVENT))
    })
  return { api, channel, onArgs, hook, announce, iframe }
}

describe('usePreviewFrame', () => {
  it('waits for the ready event before talking to the preview', () => {
    const { api, hook, announce } = setup({ label: 'Save' })
    expect(hook.result.current.isReady).toBe(false)
    expect(api.setArgs).not.toHaveBeenCalled()
    announce()
    expect(hook.result.current.isReady).toBe(true)
    expect(api.setArgs).toHaveBeenCalledWith({ label: 'Save' })
    expect(api.setAppearance).toHaveBeenCalledWith(appearance)
  })

  it('skips args the preview already has', () => {
    const { api, hook, announce } = setup({ label: 'Save' })
    announce()
    hook.rerender({ args: { label: 'Save' } })
    expect(api.setArgs).toHaveBeenCalledTimes(1)
    hook.rerender({ args: { label: 'Send' } })
    expect(api.setArgs).toHaveBeenLastCalledWith({ label: 'Send' })
  })

  it('forwards args and actions coming from the preview', () => {
    const { api, channel, onArgs, announce } = setup({ open: false })
    announce()
    act(() => api.host?.onArgs({ open: true }))
    expect(onArgs).toHaveBeenCalledWith({ open: true })
    act(() => api.host?.onAction({ data: { name: 'onClose' } }))
    expect(channel.emit).toHaveBeenCalledWith(
      'storybook/actions/action-event',
      { data: { name: 'onClose' } }
    )
  })

  it('runs the accessibility check inside the preview', async () => {
    const { api, hook, announce } = setup({})
    announce()
    await expect(hook.result.current.runCheck()).resolves.toEqual({
      violations: [],
    })
    expect(api.runCheck).toHaveBeenCalled()
  })
})
