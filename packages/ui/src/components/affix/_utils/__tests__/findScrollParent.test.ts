import { findScrollParent } from '@/components/affix/_utils'

const nest = (overflow: string) => {
  document.body.innerHTML = `<div id="outer" style="overflow-y:${overflow}"><p><span id="inner"></span></p></div>`
  return {
    outer: document.getElementById('outer'),
    inner: document.getElementById('inner') as HTMLElement,
  }
}

describe('findScrollParent', () => {
  it.each(['auto', 'scroll', 'hidden'])('finds a parent with %s', overflow => {
    const { outer, inner } = nest(overflow)
    expect(findScrollParent(inner)).toBe(outer)
  })

  it.each(['visible', 'clip'])('skips a parent with %s', overflow => {
    expect(findScrollParent(nest(overflow).inner)).toBeNull()
  })

  it('uses the page when the body scrolls', () => {
    const { inner } = nest('visible')
    document.body.style.overflowY = 'auto'
    expect(findScrollParent(inner)).toBeNull()
    document.body.style.overflowY = ''
  })
})
