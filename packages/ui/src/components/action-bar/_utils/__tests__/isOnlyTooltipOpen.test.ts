import { isOnlyTooltipOpen } from '@/components/action-bar/_utils'

describe('isOnlyTooltipOpen', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('is true while a tooltip is open', () => {
    document.body.innerHTML = '<span role="tooltip">Clear</span>'
    expect(isOnlyTooltipOpen()).toBe(true)
  })

  it('is false when a dialog or menu is open too', () => {
    document.body.innerHTML =
      '<span role="tooltip">Clear</span><div role="menu"></div>'
    expect(isOnlyTooltipOpen()).toBe(false)
  })

  it('is false when nothing is open', () => {
    expect(isOnlyTooltipOpen()).toBe(false)
  })
})
