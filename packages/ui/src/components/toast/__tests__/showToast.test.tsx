import { toast as sonnerToast } from 'sonner'
import { showSonnerToast } from '../showToast'

jest.mock('sonner', () => ({
  toast: Object.assign(jest.fn(), { custom: jest.fn(), dismiss: jest.fn() }),
}))

describe('showSonnerToast', () => {
  afterEach(() => jest.clearAllMocks())

  it('uses the plain sonner toast without a variant or icon', () => {
    showSonnerToast('Saved', { description: 'All good' })
    expect(sonnerToast).toHaveBeenCalledWith(
      'Saved',
      expect.objectContaining({ description: 'All good' })
    )
    expect(sonnerToast.custom).not.toHaveBeenCalled()
  })

  it('renders our Toast when a variant or icon is set', () => {
    showSonnerToast('Failed', { variant: 'destructive', duration: 3000 })
    expect(sonnerToast).not.toHaveBeenCalled()
    expect(sonnerToast.custom).toHaveBeenCalledWith(
      expect.any(Function),
      expect.objectContaining({ duration: 3000 })
    )
  })
})
