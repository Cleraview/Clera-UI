import { toast as sonnerToast } from 'sonner'
import {
  MAX_ACTIONS,
  dismissingButton,
  limitActions,
  toSonnerOptions,
} from '../toastOptions'

jest.mock('sonner', () => ({ toast: { dismiss: jest.fn() } }))

describe('toSonnerOptions', () => {
  it('keeps set options and waits for actions when no duration is given', () => {
    expect(
      toSonnerOptions({
        id: 'saved',
        toasterId: 'editor',
        position: 'top-right',
        action: { label: 'Undo' },
      })
    ).toEqual({
      id: 'saved',
      toasterId: 'editor',
      position: 'top-right',
      duration: Infinity,
    })
    expect(toSonnerOptions({ duration: 2000 })).toEqual({ duration: 2000 })
  })
})

describe('limitActions', () => {
  it('wraps a single action and caps the list', () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined)
    expect(limitActions({ label: 'Undo' })).toEqual([{ label: 'Undo' }])
    expect(limitActions(undefined)).toEqual([])
    const many = Array.from({ length: MAX_ACTIONS + 1 }, (_, index) => ({
      label: `Action ${index}`,
    }))
    expect(limitActions(many)).toHaveLength(MAX_ACTIONS)
    expect(warn).toHaveBeenCalledTimes(1)
    warn.mockRestore()
  })
})

describe('dismissingButton', () => {
  it('runs the click and dismisses the toast', () => {
    const onClick = jest.fn()
    dismissingButton({ label: 'Close', onClick }, 'saved')?.onClick()
    expect(onClick).toHaveBeenCalled()
    expect(sonnerToast.dismiss).toHaveBeenCalledWith('saved')
    expect(dismissingButton(null, 'saved')).toBeUndefined()
  })
})
