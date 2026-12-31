import { act, render } from '@testing-library/react'
import { PlaygroundPreview } from '@/blocks/playground/preview/PlaygroundPreview'
import {
  previewApiOf,
  type PreviewHost,
} from '@/blocks/playground/preview/previewBridge'

jest.mock('axe-core', () => ({ run: jest.fn() }))

type Args = Record<string, unknown>

const setup = ({ fullBleed }: { fullBleed?: boolean } = {}) => {
  const argListeners = new Set<(args: Args) => void>()
  const emitArgs = (args: Args) =>
    argListeners.forEach(listener => listener(args))
  const onArgs = jest.fn((args: Args) => emitArgs(args))
  const subscribeArgs = (listener: (args: Args) => void) => {
    argListeners.add(listener)
    return () => argListeners.delete(listener)
  }
  const subscribeActions = () => () => undefined
  const view = render(
    <PlaygroundPreview
      fill={false}
      fullBleed={fullBleed}
      onArgs={onArgs}
      subscribeActions={subscribeActions}
      subscribeArgs={subscribeArgs}
    >
      <button type="button">Story</button>
    </PlaygroundPreview>
  )
  const api = previewApiOf(window)!
  const host: PreviewHost = { onAction: jest.fn(), onArgs: jest.fn() }
  api.host = host
  return { api, host, onArgs, emitArgs, view }
}

describe('PlaygroundPreview', () => {
  it('applies args from the docs page without echoing them back', () => {
    const { api, host, onArgs } = setup()
    act(() => api.setArgs({ open: true }))
    expect(onArgs).toHaveBeenCalledWith({ open: true })
    expect(host.onArgs).not.toHaveBeenCalled()
  })

  it('reports arg changes the story makes itself', () => {
    const { host, emitArgs } = setup()
    act(() => emitArgs({ open: false }))
    expect(host.onArgs).toHaveBeenCalledWith({ open: false })
  })

  it('leaves the margin out only for full-page stories', () => {
    const { view } = setup()
    expect(view.container.firstChild).toHaveClass('p-space-md')
    view.unmount()
    const fullPage = setup({ fullBleed: true })
    expect(fullPage.view.container.firstChild).not.toHaveClass('p-space-md')
  })

  it('applies the appearance to the preview root', () => {
    const { api, view } = setup()
    act(() =>
      api.setAppearance({
        theme: 'dark',
        direction: 'rtl',
        background: 'surface',
        outlines: false,
      })
    )
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(view.container.querySelector('[dir="rtl"]')).not.toBeNull()
    document.documentElement.removeAttribute('data-theme')
  })

  it('removes its api on unmount', () => {
    const { view } = setup()
    view.unmount()
    expect(previewApiOf(window)).toBeUndefined()
  })
})
