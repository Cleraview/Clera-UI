import { findFocusAfterRemoval } from '@/components/_core/message/_utils/findFocusAfterRemoval'

const mount = (markup: string) => {
  document.body.innerHTML = markup
  return document.getElementById('removed') as HTMLElement
}

describe('findFocusAfterRemoval', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('picks the first focusable element after the removed one', () => {
    const removed = mount(
      '<button id="before">Before</button><div id="removed"><button>Inside</button></div><a id="after" href="#x">After</a>'
    )
    expect(findFocusAfterRemoval(removed)?.id).toBe('after')
  })

  it('falls back to the last focusable element before it', () => {
    const removed = mount(
      '<button id="first">First</button><button id="before">Before</button><div id="removed"><button>Inside</button></div>'
    )
    expect(findFocusAfterRemoval(removed)?.id).toBe('before')
  })

  it('skips disabled, hidden from tab order and inert elements', () => {
    const removed = mount(
      '<div id="removed"></div><button disabled>Off</button><span tabindex="-1">Skip</span><div inert><button>Inert</button></div><input id="field" />'
    )
    expect(findFocusAfterRemoval(removed)?.id).toBe('field')
  })

  it('returns null when nothing else can take focus', () => {
    const removed = mount('<div id="removed"><button>Inside</button></div>')
    expect(findFocusAfterRemoval(removed)).toBeNull()
  })
})
