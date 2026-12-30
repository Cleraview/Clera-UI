import { textareaCaretRect } from '..'

const FIELD_LEFT = 100
const FIELD_TOP = 50
const PROBE_CHARACTERS = 20

interface FieldLook {
  font: string
  lineHeight?: string
  paddingLeft?: string
  paddingTop?: string
  charWidth?: number
}

const createField = (value: string) => {
  const field = document.createElement('textarea')
  field.value = value
  document.body.appendChild(field)
  return field
}

const mockLook = ({
  font,
  lineHeight = '',
  paddingLeft = '',
  paddingTop = '',
  charWidth = 8,
}: FieldLook) => {
  jest.spyOn(window, 'getComputedStyle').mockReturnValue({
    font,
    lineHeight,
    paddingLeft,
    paddingTop,
  } as CSSStyleDeclaration)
  return jest
    .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
    .mockImplementation(function (this: HTMLElement) {
      const isProbe = this.tagName === 'SPAN'
      return {
        left: isProbe ? 0 : FIELD_LEFT,
        top: isProbe ? 0 : FIELD_TOP,
        width: isProbe ? charWidth * PROBE_CHARACTERS : 300,
        height: 20,
      } as DOMRect
    })
}

describe('textareaCaretRect', () => {
  afterEach(() => {
    jest.restoreAllMocks()
    document.body.innerHTML = ''
  })

  it('places the caret after the typed columns on the first line', () => {
    mockLook({
      font: '14px mono-first',
      lineHeight: '24px',
      paddingLeft: '8px',
      paddingTop: '4px',
    })
    const rect = textareaCaretRect(createField('bg-red'), 3)

    expect(rect).toMatchObject({
      left: FIELD_LEFT + 8 + 3 * 8,
      top: FIELD_TOP + 4,
      width: 1,
      height: 24,
    })
  })

  it('moves down one line height for every line break before the caret', () => {
    mockLook({ font: '14px mono-lines', lineHeight: '18px' })
    const rect = textareaCaretRect(createField('p-2\nm-4\ngap-1'), 10)

    expect(rect.top).toBe(FIELD_TOP + 2 * 18)
    expect(rect.left).toBe(FIELD_LEFT + 2 * 8)
  })

  it('falls back to a 20px line and no padding when styles are missing', () => {
    mockLook({ font: '14px mono-fallback' })
    const rect = textareaCaretRect(createField('p-2'), 0)

    expect(rect).toMatchObject({ left: FIELD_LEFT, top: FIELD_TOP, height: 20 })
  })

  it('measures each font once and reuses the width', () => {
    const measure = mockLook({ font: '14px mono-cached' })
    const field = createField('flex')
    textareaCaretRect(field, 1)
    textareaCaretRect(field, 2)

    const probeCalls = measure.mock.contexts.filter(
      context => (context as HTMLElement).tagName === 'SPAN'
    )
    expect(probeCalls).toHaveLength(1)
  })

  it('measures again when a font reported no width yet', () => {
    const measure = mockLook({ font: '14px mono-unloaded', charWidth: 0 })
    const field = createField('flex')
    textareaCaretRect(field, 2)
    textareaCaretRect(field, 2)

    const probeCalls = measure.mock.contexts.filter(
      context => (context as HTMLElement).tagName === 'SPAN'
    )
    expect(probeCalls).toHaveLength(2)
  })

  it('uses fallback sizes when the field has no window to read styles from', () => {
    mockLook({ font: 'unused' })
    const detachedDocument = document.implementation.createHTMLDocument()
    const field = detachedDocument.createElement('textarea')
    field.value = 'p-2\nm-4'
    detachedDocument.body.appendChild(field)

    expect(textareaCaretRect(field, 6)).toMatchObject({
      left: FIELD_LEFT + 2 * 8,
      top: FIELD_TOP + 20,
      height: 20,
    })
  })

  it('removes the measuring probe from the page', () => {
    mockLook({ font: '14px mono-cleanup' })
    textareaCaretRect(createField('flex'), 1)

    expect(document.querySelector('span')).toBeNull()
  })
})
