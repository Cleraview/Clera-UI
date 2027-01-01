import { findFocusAfterRemoval } from '@/utils/focus'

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

  it('skips a dialog or menu that closes along with the removed element', () => {
    const removed = mount(
      '<button id="row">Row</button><div id="removed"></div><span data-radix-focus-guard tabindex="0"></span><div role="alertdialog"><button>Cancel</button></div><div role="menu"><button>Copy</button></div>'
    )
    expect(findFocusAfterRemoval(removed)?.id).toBe('row')
  })

  it('stays inside the dialog that holds the removed element', () => {
    const removed = mount(
      '<div role="dialog"><div id="removed"></div><button id="save">Save</button></div>'
    )
    expect(findFocusAfterRemoval(removed)?.id).toBe('save')
  })

  it('returns null when nothing else can take focus', () => {
    const removed = mount('<div id="removed"><button>Inside</button></div>')
    expect(findFocusAfterRemoval(removed)).toBeNull()
  })
})
