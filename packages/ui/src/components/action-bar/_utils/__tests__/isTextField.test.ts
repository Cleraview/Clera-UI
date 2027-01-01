import { isTextField } from '@/components/action-bar/_utils'

const createField = (html: string) => {
  const holder = document.createElement('div')
  holder.innerHTML = html
  return holder.firstElementChild
}

describe('isTextField', () => {
  it.each([
    '<input>',
    '<input type="search">',
    '<textarea></textarea>',
    '<select></select>',
    '<div contenteditable="true"></div>',
  ])('is true for %s', html => {
    expect(isTextField(createField(html))).toBe(true)
  })

  it.each([
    '<input type="checkbox">',
    '<input type="radio">',
    '<button></button>',
    '<div></div>',
  ])('is false for %s', html => {
    expect(isTextField(createField(html))).toBe(false)
  })

  it('is false without an element', () => {
    expect(isTextField(null)).toBe(false)
    expect(isTextField(document)).toBe(false)
  })
})
