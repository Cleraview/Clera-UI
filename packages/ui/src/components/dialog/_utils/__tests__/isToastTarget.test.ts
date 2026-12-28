import { isToastTarget } from '..'

describe('isToastTarget', () => {
  it('spots elements inside a toaster', () => {
    const toaster = document.createElement('ol')
    toaster.setAttribute('data-sonner-toaster', '')
    const button = document.createElement('button')
    toaster.append(button)
    expect(isToastTarget(button)).toBe(true)
  })

  it('ignores everything else', () => {
    expect(isToastTarget(document.createElement('div'))).toBe(false)
    expect(isToastTarget(null)).toBe(false)
  })
})
