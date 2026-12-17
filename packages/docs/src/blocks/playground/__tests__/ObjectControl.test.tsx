import React from 'react'
import { render, screen, within } from '@testing-library/react'
import userEventLib from '@testing-library/user-event'
import { PropControl } from '../PropControl'
import { ObjectControl } from '../ObjectControl'

jest.setTimeout(20000)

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
      within(dialog).getByRole('combobox', { name: 'Add field' }),
      'href'
    )
    expect(within(dialog).getByLabelText('href')).toHaveValue('')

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
