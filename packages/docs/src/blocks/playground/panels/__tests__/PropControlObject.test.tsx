import React from 'react'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEventLib from '@testing-library/user-event'
import { ObjectControl, loadClassCatalog } from '@clera/editor'
import { PropControl } from '@/blocks/playground/panels/PropControl'

jest.setTimeout(20000)

const CATALOG_LOAD_MS = 60000

beforeAll(() => loadClassCatalog(), CATALOG_LOAD_MS)

const userEvent = userEventLib.setup({ delay: null })

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver
  Element.prototype.hasPointerCapture = () => false
  Element.prototype.releasePointerCapture = () => undefined
  Element.prototype.scrollIntoView = () => undefined
})

const choose = async (trigger: HTMLElement, option: string) => {
  await userEvent.click(trigger)
  await userEvent.click(screen.getByRole('option', { name: option }))
}

const pickType = async (trigger: HTMLElement, type: string) => {
  await userEvent.click(trigger)
  await userEvent.click(screen.getByRole('menuitemradio', { name: type }))
}

const FiHome = () => null
const noop = () => undefined
const icon = React.createElement(FiHome)

const pages = () => [
  { label: 'Home', href: '#home', icon, onClick: noop },
  { label: 'Docs', href: '#docs' },
  { label: 'Members' },
]

const renderPages = (onChange = jest.fn()) => {
  render(
    <ObjectControl
      name="items"
      value={pages()}
      typeSummary="BreadcrumbItem[]"
      args={{}}
      onChange={onChange}
    />
  )
  return onChange
}

const openDialog = async () => {
  await userEvent.click(screen.getByRole('button', { name: 'Edit items' }))
  return screen.getByRole('dialog', { name: 'Edit items' })
}

describe('ObjectControl', () => {
  it('dims the page without blurring it, so typing repaints stay cheap', async () => {
    renderPages()
    await openDialog()
    expect(
      document.querySelector('.backdrop-blur-ds-overlay')
    ).not.toBeInTheDocument()
  })

  it('summarizes the current value', () => {
    renderPages()
    expect(screen.getByText('3 items')).toBeInTheDocument()
    expect(screen.getByText('Home · Docs · Members')).toBeInTheDocument()
  })

  it('edits a field and applies the draft keeping JSX and functions', async () => {
    const onChange = renderPages()
    const dialog = await openDialog()

    const label = within(dialog).getByLabelText('label')
    await userEvent.clear(label)
    await userEvent.type(label, 'Start')
    expect(onChange).not.toHaveBeenCalled()

    expect(within(dialog).getByText('<FiHome />')).toBeInTheDocument()
    await userEvent.click(within(dialog).getByRole('button', { name: 'Apply' }))

    const [next] = onChange.mock.calls[0]
    expect(next[0]).toMatchObject({ label: 'Start', href: '#home' })
    expect(next[0].icon).toBe(icon)
    expect(next[0].onClick).toBe(noop)
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('throws the draft away on Cancel', async () => {
    const onChange = renderPages()
    const dialog = await openDialog()

    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Remove Home' })
    )
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Cancel' })
    )

    expect(onChange).not.toHaveBeenCalled()
  })

  it('adds, moves and removes items', async () => {
    const onChange = renderPages()
    const dialog = await openDialog()

    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Add item' })
    )
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Move Members up' })
    )
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Remove Docs' })
    )
    await userEvent.click(within(dialog).getByRole('button', { name: 'Apply' }))

    expect(
      onChange.mock.calls[0][0].map((item: { label: string }) => item.label)
    ).toEqual(['Home', 'Members', ''])
  })

  it('removes a field and adds it back from the known fields', async () => {
    const onChange = renderPages()
    const dialog = await openDialog()

    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Remove field href' })
    )
    expect(within(dialog).queryByLabelText('href')).toBeNull()

    await choose(
      within(dialog).getByRole('button', { name: 'Add field to item 1' }),
      'href (String)'
    )
    expect(within(dialog).getByLabelText('href')).toHaveValue('')
    expect(
      within(dialog).getByRole('button', { name: 'Add field to item 1' })
    ).toHaveFocus()

    await userEvent.click(within(dialog).getByRole('button', { name: 'Apply' }))
    expect(onChange.mock.calls[0][0][0]).toMatchObject({ href: '' })
  })

  it('offers listed values from the fields config', async () => {
    const onChange = jest.fn()
    render(
      <ObjectControl
        name="items"
        value={[{ type: 'item', label: 'Profile' }]}
        fields={{ type: { options: ['item', 'separator'] } }}
        args={{}}
        onChange={onChange}
      />
    )
    const dialog = await openDialog()

    await choose(within(dialog).getByLabelText('type'), 'separator')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Apply' }))

    expect(onChange).toHaveBeenCalledWith([
      { type: 'separator', label: 'Profile' },
    ])
  })
})

const openCode = async (dialog: HTMLElement) => {
  await userEvent.click(within(dialog).getByRole('tab', { name: /Code/ }))
  return within(dialog).getByRole('textbox', { name: /as JSON$/ })
}

const SLOT_FIELDS = {
  $keys: { options: ['header', 'title', 'content'], strict: true },
}

const renderSlots = (onChange = jest.fn()) => {
  render(
    <ObjectControl
      name="classNames"
      value={{ header: 'py-2' }}
      typeSummary="Partial<Record<CollapsibleSlot, string>>"
      fields={SLOT_FIELDS}
      args={{}}
      onChange={onChange}
    />
  )
  return onChange
}

const openSlots = async () => {
  await userEvent.click(screen.getByRole('button', { name: 'Edit classNames' }))
  return screen.getByRole('dialog', { name: 'Edit classNames' })
}

describe('ObjectControl code editing keys', () => {
  const typeAt = async (
    code: HTMLTextAreaElement,
    value: string,
    keys: string
  ) => {
    fireEvent.change(code, { target: { value } })
    act(() => code.focus())
    act(() => code.setSelectionRange(value.length, value.length))
    await userEvent.keyboard(keys)
  }

  it('keeps the indent of the current line on Enter', async () => {
    renderSlots()
    const code = (await openCode(await openSlots())) as HTMLTextAreaElement

    await typeAt(code, '{\n    "header": "py-2",', '{Enter}')
    expect(code.value).toBe('{\n    "header": "py-2",\n    ')
    expect(code.selectionStart).toBe(code.value.length)
  })

  it('indents with Tab and removes a level with Backspace', async () => {
    renderSlots()
    const code = (await openCode(await openSlots())) as HTMLTextAreaElement

    await typeAt(code, '{\n', '{Tab}{Tab}')
    expect(code.value).toBe('{\n    ')
    expect(code).toHaveFocus()

    await userEvent.keyboard('{Backspace}')
    expect(code.value).toBe('{\n  ')
  })

  it('closes brackets and quotes while typing', async () => {
    renderSlots()
    const code = (await openCode(await openSlots())) as HTMLTextAreaElement

    await typeAt(code, '', '{{"header": "py-2"}')
    expect(code.value).toBe('{"header": "py-2"}')

    await userEvent.keyboard('{Backspace}')
    expect(code.value).toBe('{"header": "py-2"')
  })

  it('suggests keys on Ctrl Space and fills in a full entry', async () => {
    renderSlots()
    const code = (await openCode(await openSlots())) as HTMLTextAreaElement

    await typeAt(
      code,
      '{\n  "header": "py-2",\n  ',
      '{Control>}[Space]{/Control}'
    )
    const listbox = await screen.findByRole('listbox', {
      name: 'Class suggestions',
    })
    const options = within(listbox).getAllByRole('option')
    expect(options.map(option => option.getAttribute('aria-label'))).toEqual([
      'content',
      'title',
    ])

    await userEvent.keyboard('{ArrowDown}{Enter}')
    expect(code.value).toBe('{\n  "header": "py-2",\n  "title": ""')
    expect(code.selectionStart).toBe(code.value.length - 1)
  })

  it('suggests keys after an opening quote and fills in the value', async () => {
    renderSlots()
    const code = (await openCode(await openSlots())) as HTMLTextAreaElement

    await typeAt(code, '{\n  "header": "py-2",\n  ', '"')
    expect(code.value).toBe('{\n  "header": "py-2",\n  ""')
    const listbox = await screen.findByRole('listbox', {
      name: 'Class suggestions',
    })
    expect(
      within(listbox)
        .getAllByRole('option')
        .map(option => option.getAttribute('aria-label'))
    ).toEqual(['content', 'title'])

    await userEvent.keyboard('{ArrowDown}{Enter}')
    expect(code.value).toBe('{\n  "header": "py-2",\n  "title": ""')
    expect(code.selectionStart).toBe(code.value.length - 1)
  })

  it('keeps the value when a quoted key is swapped', async () => {
    renderSlots()
    const code = (await openCode(await openSlots())) as HTMLTextAreaElement

    const text = '{\n  "header": "py-2",\n  "t": "p-4"'
    fireEvent.change(code, { target: { value: text } })
    act(() => code.focus())
    const caret = text.indexOf('"t"') + 2
    act(() => code.setSelectionRange(caret, caret))
    await userEvent.keyboard('{Control>}[Space]{/Control}')
    await screen.findByRole('listbox', { name: 'Class suggestions' })
    await userEvent.keyboard('{Enter}')
    expect(code.value).toBe('{\n  "header": "py-2",\n  "title": "p-4"')
  })

  it('keeps suggestions closed after a class is picked', async () => {
    renderSlots()
    const code = (await openCode(await openSlots())) as HTMLTextAreaElement

    const text = '{ "header": "" }'
    fireEvent.change(code, { target: { value: text } })
    act(() => code.focus())
    const caret = text.indexOf('""') + 1
    act(() => code.setSelectionRange(caret, caret))
    await userEvent.keyboard('bg-ds-')
    const listbox = await screen.findByRole('listbox', {
      name: 'Class suggestions',
    })
    const labels = within(listbox)
      .getAllByRole('option')
      .map(option => option.getAttribute('aria-label'))
    const brandIndex = labels.indexOf('bg-ds-brand')
    for (let step = 0; step < brandIndex; step++)
      await userEvent.keyboard('{ArrowDown}')
    await userEvent.keyboard('{Enter}')

    expect(code.value).toBe('{ "header": "bg-ds-brand" }')
    await act(() => new Promise(resolve => setTimeout(resolve, 400)))
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  const pickWithShortcut = async (
    code: HTMLTextAreaElement,
    caret: number,
    className: string
  ) => {
    act(() => code.focus())
    act(() => code.setSelectionRange(caret, caret))
    await userEvent.keyboard('{Control>}[Space]{/Control}')
    const listbox = await screen.findByRole(
      'listbox',
      { name: 'Class suggestions' },
      { timeout: 5000 }
    )
    const labels = within(listbox)
      .getAllByRole('option')
      .map(option => option.getAttribute('aria-label'))
    for (let step = 0; step < labels.indexOf(className); step++)
      await userEvent.keyboard('{ArrowDown}')
    await userEvent.keyboard('{Enter}')
  }

  it('puts the caret after a picked class that was already written', async () => {
    renderSlots()
    const code = (await openCode(await openSlots())) as HTMLTextAreaElement
    const text = '{ "header": "justify-self-auto flex" }'
    fireEvent.change(code, { target: { value: text } })

    await pickWithShortcut(code, text.indexOf('flex') + 2, 'flex')

    expect(code.value).toBe(text)
    expect(code.selectionStart).toBe(text.indexOf('flex') + 4)
  })

  it('keeps the caret in place when editing after picking the same class', async () => {
    renderSlots()
    const code = (await openCode(await openSlots())) as HTMLTextAreaElement
    const text = '{ "header": "justify-self-auto flex" }'
    fireEvent.change(code, { target: { value: text } })

    await pickWithShortcut(code, text.indexOf('flex') + 3, 'flex')
    code.setSelectionRange(text.indexOf('flex') + 3, text.indexOf('flex') + 3)
    await userEvent.keyboard('{Backspace}')

    expect(code.value).toBe('{ "header": "justify-self-auto flx" }')
    expect(code.selectionStart).toBe(text.indexOf('flex') + 2)
  })

  it('leaves out the class already written before the caret', async () => {
    renderSlots()
    const code = (await openCode(await openSlots())) as HTMLTextAreaElement
    const text = '{ "header": "flex" }'
    fireEvent.change(code, { target: { value: text } })
    act(() => code.focus())
    const caret = text.indexOf('flex') + 4
    act(() => code.setSelectionRange(caret, caret))
    await userEvent.keyboard('{Control>}[Space]{/Control}')

    const listbox = await screen.findByRole(
      'listbox',
      { name: 'Class suggestions' },
      { timeout: 5000 }
    )
    const labels = within(listbox)
      .getAllByRole('option')
      .map(option => option.getAttribute('aria-label'))
    expect(labels).toContain('flex-col')
    expect(labels).not.toContain('flex')
  })

  it('lists classes from A on Ctrl Space in an empty class value', async () => {
    renderSlots()
    const code = (await openCode(await openSlots())) as HTMLTextAreaElement

    await typeAt(code, '{ "header": "', '{Control>}[Space]{/Control}')
    const listbox = await screen.findByRole('listbox', {
      name: 'Class suggestions',
    })
    expect(within(listbox).getAllByRole('option')[0]).toHaveAttribute(
      'aria-label',
      'absolute'
    )
    expect(screen.getByText(/^Showing 40 of \d+ matches/)).toBeInTheDocument()
  })

  it('lets Tab leave the editor after Ctrl M', async () => {
    renderSlots()
    const dialog = await openSlots()
    const code = (await openCode(dialog)) as HTMLTextAreaElement

    await typeAt(code, '{', '{Control>}m{/Control}')
    expect(
      within(dialog).getByText(/to indent with Tab again/)
    ).toBeInTheDocument()

    await userEvent.keyboard('{Tab}')
    expect(code).not.toHaveFocus()
    expect(code.value).toBe('{')
  })
})

describe('ObjectControl JSON code', () => {
  it('shows story values as markers and keeps them when the code is applied', async () => {
    const onChange = renderPages()
    const dialog = await openDialog()
    const code = await openCode(dialog)

    expect((code as HTMLTextAreaElement).value).toContain('"$jsx <FiHome />"')
    const edited = (code as HTMLTextAreaElement).value.replace(
      '"Home"',
      '"Start"'
    )
    fireEvent.change(code, { target: { value: edited } })
    await userEvent.click(within(dialog).getByRole('button', { name: 'Apply' }))

    const [next] = onChange.mock.calls[0]
    expect(next[0]).toMatchObject({ label: 'Start', href: '#home' })
    expect(next[0].icon).toBe(icon)
    expect(next[0].onClick).toBe(noop)
  })

  it('lists problems with their line and blocks Apply', async () => {
    const onChange = renderSlots()
    const dialog = await openSlots()
    const code = await openCode(dialog)

    fireEvent.change(code, {
      target: { value: '{\n  "headr": "py-2",\n  "title": 4\n}' },
    })
    await userEvent.click(within(dialog).getByRole('button', { name: 'Apply' }))

    expect(onChange).not.toHaveBeenCalled()
    expect(code).toHaveAttribute('aria-invalid', 'true')
    expect(
      within(dialog).getByRole('button', {
        name: 'Line 2: "headr" is not a known key. Did you mean "header"?',
      })
    ).toBeInTheDocument()
    expect(
      within(dialog).getByRole('button', {
        name: 'Line 3: "title" must be a string, got a number',
      })
    ).toBeInTheDocument()
    expect(within(dialog).getByText('2 problems')).toBeInTheDocument()
    const toast = await screen.findByText("Can't apply classNames")
    expect(dialog).not.toContainElement(toast)
    expect(toast.closest('[data-sonner-toaster]')).toHaveAttribute(
      'data-y-position',
      'top'
    )
    expect(
      screen.getByText(
        'Fix 2 problems first. Each one is listed under the code.'
      )
    ).toBeInTheDocument()
  })

  it('folds a block in the code and keeps its hidden lines when editing around it', async () => {
    const onChange = jest.fn()
    render(
      <ObjectControl
        name="meta"
        value={{ rule: { left: 1, right: 2 }, title: 'Hi' }}
        args={{}}
        onChange={onChange}
      />
    )
    await userEvent.click(screen.getByRole('button', { name: 'Edit meta' }))
    const dialog = screen.getByRole('dialog', { name: 'Edit meta' })
    const code = (await openCode(dialog)) as HTMLTextAreaElement
    const fold = within(dialog).getByRole('button', { name: 'Lines 2 to 5' })

    expect(fold).toHaveAttribute('aria-expanded', 'true')
    await userEvent.click(fold)
    expect(fold).toHaveAttribute('aria-expanded', 'false')
    expect(code.value).toContain('"rule": {\u2026},')
    expect(code.value).not.toContain('"left"')

    fireEvent.change(code, {
      target: { value: code.value.replace('"Hi"', '"Hey"') },
    })
    await userEvent.click(within(dialog).getByRole('button', { name: 'Apply' }))
    expect(onChange).toHaveBeenCalledWith({
      rule: { left: 1, right: 2 },
      title: 'Hey',
    })
  })

  it('explains syntax errors', async () => {
    renderSlots()
    const dialog = await openSlots()
    const code = await openCode(dialog)

    fireEvent.change(code, { target: { value: '{ header: "py-2" }' } })
    await userEvent.click(within(dialog).getByRole('button', { name: 'Apply' }))

    expect(
      within(dialog).getByText(
        'Line 1: Put the key header in double quotes, like "header"'
      )
    ).toBeInTheDocument()
  })

  it('moves valid code into the fields', async () => {
    renderSlots()
    const dialog = await openSlots()
    const code = await openCode(dialog)

    fireEvent.change(code, {
      target: { value: '{ "header": "py-2", "title": "text-lg" }' },
    })
    await within(dialog).findByText('Valid JSON')
    await userEvent.click(within(dialog).getByRole('tab', { name: 'Fields' }))

    expect(await within(dialog).findByLabelText('title')).toHaveValue('text-lg')
  })
})

describe('ObjectControl key and type rules', () => {
  it('suggests only the allowed keys and adds a single type right away', async () => {
    const onChange = renderSlots()
    const dialog = await openSlots()

    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Add field' })
    )
    expect(screen.queryByRole('option', { name: /header/ })).toBeNull()
    await userEvent.type(screen.getByLabelText('Search Add field'), 'custom')
    expect(screen.queryByRole('option', { name: /Add key/ })).toBeNull()
    await userEvent.clear(screen.getByLabelText('Search Add field'))
    await userEvent.click(
      screen.getByRole('option', { name: 'title (String)' })
    )

    expect(within(dialog).getByLabelText('title')).toHaveValue('')
    expect(within(dialog).getAllByText('String')).toHaveLength(2)
    expect(
      within(dialog).queryByRole('combobox', { name: 'Type of title' })
    ).toBeNull()

    await userEvent.click(within(dialog).getByRole('button', { name: 'Apply' }))
    expect(onChange).toHaveBeenCalledWith({ header: 'py-2', title: '' })
  })

  it('offers a type choice when a key allows more than one', async () => {
    const onChange = jest.fn()
    render(
      <ObjectControl
        name="meta"
        value={{ badge: 'New' }}
        fields={{ badge: { types: ['string', 'number'] } }}
        args={{}}
        onChange={onChange}
      />
    )
    await userEvent.click(screen.getByRole('button', { name: 'Edit meta' }))
    const dialog = screen.getByRole('dialog', { name: 'Edit meta' })

    await pickType(
      within(dialog).getByRole('button', { name: 'Type of badge: String' }),
      'Number'
    )
    expect(within(dialog).getByLabelText('badge')).toHaveValue(0)

    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Add field' })
    )
    await userEvent.type(screen.getByLabelText('Search Add field'), 'count')
    await userEvent.click(
      screen.getByRole('option', { name: 'Add key "count"' })
    )
    await pickType(
      within(dialog).getByRole('button', { name: 'Type of count: String' }),
      'Boolean'
    )
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Add count' })
    )

    await userEvent.click(within(dialog).getByRole('button', { name: 'Apply' }))
    expect(onChange).toHaveBeenCalledWith({ badge: 0, count: false })
  })
})

describe('class name autocomplete', () => {
  it('suggests token classes in a field and fills the chosen one', async () => {
    const onChange = renderSlots()
    const dialog = await openSlots()
    const header = within(dialog).getByRole('combobox', { name: 'header' })

    await userEvent.clear(header)
    await userEvent.type(header, 'py-2 bg-ds-pri')
    const listbox = await screen.findByRole('listbox', {
      name: 'Class suggestions',
    })
    const [first] = within(listbox).getAllByRole('option')
    expect(first).toHaveTextContent(/^bg-ds-primary/)
    expect(header).toHaveAttribute('aria-activedescendant', first.id)

    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('listbox')).toBeNull()
    expect(
      screen.getByRole('dialog', { name: 'Edit classNames' })
    ).toBeVisible()

    await userEvent.type(header, 'y')
    await userEvent.keyboard('{Backspace}')
    await screen.findByRole('listbox', { name: 'Class suggestions' })
    await userEvent.keyboard('{Enter}')
    expect(screen.queryByRole('listbox')).toBeNull()
    const chosen = (header as HTMLInputElement).value
    expect(chosen).toMatch(/^py-2 bg-ds-primary/)

    await userEvent.click(within(dialog).getByRole('button', { name: 'Apply' }))
    expect(onChange).toHaveBeenCalledWith({ header: chosen })
  })

  it('suggests classes inside a class value in the code', async () => {
    renderSlots()
    const dialog = await openSlots()
    const code = (await openCode(dialog)) as HTMLTextAreaElement

    act(() => code.focus())
    fireEvent.change(code, { target: { value: '{ "header": "gap-space-s' } })
    const listbox = await screen.findByRole('listbox', {
      name: 'Class suggestions',
    })
    expect(within(listbox).getAllByRole('option')[0]).toHaveTextContent(
      'gap-space-sm'
    )

    await userEvent.keyboard('{Enter}')
    expect(code.value).toBe('{ "header": "gap-space-sm')
  })

  it('stays quiet on keys and on values that are not classes', async () => {
    render(
      <ObjectControl
        name="items"
        value={[{ label: 'Home' }]}
        args={{}}
        onChange={jest.fn()}
      />
    )
    const dialog = await openDialog()
    const code = (await openCode(dialog)) as HTMLTextAreaElement

    act(() => code.focus())
    fireEvent.change(code, { target: { value: '[{ "label": "bg-ds-pri' } })
    fireEvent.change(code, { target: { value: '[{ "bg-ds-pri' } })
    expect(screen.queryByRole('listbox')).toBeNull()
  })
})

describe('ObjectControl multi-line strings', () => {
  it('edits code in a textarea', async () => {
    const onChange = jest.fn()
    render(
      <ObjectControl
        name="items"
        value={[{ label: 'React', code: 'const a = 1\nconst b = 2' }]}
        args={{}}
        onChange={onChange}
      />
    )
    const dialog = await openDialog()
    const code = within(dialog).getByLabelText('code')

    expect(code.tagName).toBe('TEXTAREA')
    await userEvent.type(code, '\nconst c = 3')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Apply' }))

    expect(onChange.mock.calls[0][0][0].code).toBe(
      'const a = 1\nconst b = 2\nconst c = 3'
    )
  })
})

describe('PropControl json routing', () => {
  it('uses a tag input for lists of strings and numbers', async () => {
    const onChange = jest.fn()
    render(
      <PropControl
        name="highlightLines"
        kind="json"
        argType={{ table: { type: { summary: 'number[]' } } }}
        value={[1, 4]}
        onChange={onChange}
      />
    )

    await userEvent.type(screen.getByLabelText('highlightLines'), '7{Enter}')

    expect(onChange).toHaveBeenCalledWith([1, 4, 7])
  })

  it('limits a list to another arg when optionsFrom is set', async () => {
    render(
      <PropControl
        name="value"
        kind="json"
        argType={{ table: { type: { summary: 'string[]' } } }}
        value={['a']}
        fields={{ $self: { optionsFrom: 'options' } }}
        args={{
          options: [
            { value: 'a', label: 'Apple' },
            { value: 'b', label: 'Banana' },
          ],
        }}
        onChange={jest.fn()}
      />
    )

    expect(screen.getByRole('combobox', { name: 'value' })).toBeInTheDocument()
    expect(screen.getByText('Apple')).toBeInTheDocument()
  })

  it('suggests classes for a className prop', async () => {
    render(
      <PropControl
        name="className"
        kind="text"
        argType={{}}
        value=""
        onChange={jest.fn()}
      />
    )
    await userEvent.type(screen.getByRole('combobox'), 'rounded-ds-')
    expect(
      await screen.findByRole('option', { name: /rounded-ds-md/ })
    ).toBeInTheDocument()
  })

  it('uses the summary card for objects', () => {
    render(
      <PropControl
        name="classNames"
        kind="json"
        argType={{}}
        value={{ track: 'bg-a' }}
        onChange={jest.fn()}
      />
    )
    expect(screen.getByText('1 key set')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Edit classNames' })
    ).toBeInTheDocument()
  })
})

describe('class name format', () => {
  it('shows class format errors under the field and blocks Apply with a toast', async () => {
    const onChange = renderSlots()
    const dialog = await openSlots()
    const header = within(dialog).getByRole('combobox', { name: 'header' })

    fireEvent.change(header, { target: { value: 'py-2;' } })
    expect(header).toHaveAttribute('aria-invalid', 'true')
    expect(header).toHaveAccessibleDescription(
      '"py-2;" uses ";", which is not allowed in a class name'
    )

    await userEvent.click(within(dialog).getByRole('button', { name: 'Apply' }))
    expect(onChange).not.toHaveBeenCalled()
    expect(
      await screen.findByText("Can't apply classNames")
    ).toBeInTheDocument()

    fireEvent.change(header, {
      target: { value: 'py-2 data-[state=open]:bg-ds-neutral' },
    })
    expect(header).not.toHaveAttribute('aria-invalid')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Apply' }))
    expect(onChange).toHaveBeenCalledWith({
      header: 'py-2 data-[state=open]:bg-ds-neutral',
    })
  })

  it('keeps the fields editable when the code only breaks a rule', async () => {
    renderSlots()
    const dialog = await openSlots()
    const code = await openCode(dialog)

    fireEvent.change(code, { target: { value: '{ "header": "p-4," }' } })
    await userEvent.click(within(dialog).getByRole('tab', { name: 'Fields' }))
    await userEvent.click(within(dialog).getByRole('button', { name: 'Apply' }))

    expect(
      within(dialog).queryByText(/Fix the code to keep editing here/)
    ).not.toBeInTheDocument()
    expect(
      within(dialog).getByRole('combobox', { name: 'header' })
    ).toHaveAccessibleDescription(
      '"p-4," uses a comma. Separate classes with spaces'
    )
  })
})

describe('ObjectControl editor tools', () => {
  it('turns autocomplete off for the dialog', async () => {
    renderSlots()
    const dialog = await openSlots()
    const code = (await openCode(dialog)) as HTMLTextAreaElement
    await userEvent.click(
      within(dialog).getByRole('switch', { name: 'Autocomplete' })
    )
    expect(
      within(dialog).queryByText(/suggests keys and classes/)
    ).not.toBeInTheDocument()

    const text = '{ "header": "" }'
    fireEvent.change(code, { target: { value: text } })
    act(() => code.focus())
    const caret = text.indexOf('""') + 1
    act(() => code.setSelectionRange(caret, caret))
    await userEvent.keyboard('bg-ds-')
    await userEvent.keyboard('{Control>}[Space]{/Control}')
    await act(() => new Promise(resolve => setTimeout(resolve, 50)))
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  it('maximizes the code editor and restores it', async () => {
    renderSlots()
    const dialog = await openSlots()
    await openCode(dialog)
    const maximizeButton = () =>
      within(dialog).getByRole('button', { name: 'Maximize editor' })
    expect(maximizeButton()).toHaveAttribute('aria-pressed', 'false')

    await userEvent.click(maximizeButton())
    expect(maximizeButton()).toHaveAttribute('aria-pressed', 'true')
    expect(maximizeButton()).toHaveFocus()
    expect(
      within(dialog).getByRole('textbox', { name: /as JSON$/ })
    ).toBeInTheDocument()
    expect(
      within(dialog).queryByRole('heading', { name: 'Fields' })
    ).not.toBeInTheDocument()

    await userEvent.click(maximizeButton())
    expect(maximizeButton()).toHaveAttribute('aria-pressed', 'false')
    expect(maximizeButton()).toHaveFocus()
  })
})
