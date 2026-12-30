import { useState } from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { ClassNameInput } from '../ClassNameInput'
import { loadClassCatalog } from '@editor/components/class-input/_utils/classes'

const CATALOG_LOAD_MS = 60000

beforeAll(() => loadClassCatalog(), CATALOG_LOAD_MS)

const renderInput = (value: string) =>
  render(
    <ClassNameInput
      id="classes"
      label="className"
      value={value}
      onChange={jest.fn()}
    />
  )

describe('ClassNameInput underlines', () => {
  it('underlines only the invalid classes', () => {
    renderInput('p-4 m-2; flex')
    const underlines = screen.getByTestId('class-underlines')
    expect(underlines).toHaveTextContent('p-4 m-2; flex')
    expect(underlines.querySelectorAll('[data-status="invalid"]')).toHaveLength(
      1
    )
    expect(
      underlines.querySelector('[data-status="invalid"]')
    ).toHaveTextContent('m-2;')
  })

  it('hides the underline layer from assistive tech', () => {
    renderInput('p-4;')
    expect(
      screen.getByTestId('class-underlines').parentElement
    ).toHaveAttribute('aria-hidden', 'true')
  })

  it('draws nothing when every class is valid', () => {
    renderInput('p-4 m-2 flex')
    expect(screen.queryByTestId('class-underlines')).not.toBeInTheDocument()
  })
})

const ControlledInput = ({
  onChange,
}: {
  onChange: (value: string) => void
}) => {
  const [value, setValue] = useState('')
  return (
    <ClassNameInput
      id="classes"
      label="className"
      value={value}
      onChange={next => {
        setValue(next)
        onChange(next)
      }}
    />
  )
}

describe('ClassNameInput suggestions', () => {
  it('inserts the real class for a short token alias', async () => {
    const onChange = jest.fn()
    render(<ControlledInput onChange={onChange} />)
    const input = screen.getByRole('combobox', { name: 'className' })
    act(() => input.focus())
    fireEvent.change(input, { target: { value: 'decoration-ds-destr' } })
    fireEvent.keyUp(input, { key: 'r' })
    const option = await screen.findByRole('option', {
      name: 'decoration-(--text-color-ds-destructive)',
    })
    expect(option).toBeInTheDocument()
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(onChange).toHaveBeenLastCalledWith(
      'decoration-(--text-color-ds-destructive)'
    )
  })
})

describe('ClassNameInput unknown classes', () => {
  it('warns about well formed classes that do not exist', async () => {
    renderInput('p-4 decoration-ds-destructive')
    const warning = await screen.findByText(
      '"decoration-ds-destructive" is not a known class'
    )
    expect(
      screen.getByRole('combobox', { name: 'className' })
    ).toHaveAccessibleDescription(warning.textContent ?? '')
    const underlines = screen.getByTestId('class-underlines')
    expect(
      underlines.querySelector('[data-status="unknown"]')
    ).toHaveTextContent('decoration-ds-destructive')
  })

  it('keeps the error description next to the warning', async () => {
    render(
      <>
        <ClassNameInput
          id="classes"
          label="className"
          value="m-2; flexx"
          errorId="classes-error"
          onChange={jest.fn()}
        />
        <p id="classes-error">Fix the class list</p>
      </>
    )
    await screen.findByText('"flexx" is not a known class')
    expect(
      screen.getByRole('combobox', { name: 'className' })
    ).toHaveAccessibleDescription(
      'Fix the class list "flexx" is not a known class'
    )
  })

  it('shows no warning when every class is known', async () => {
    renderInput('p-4 hover:bg-ds-neutral')
    await screen.findByRole('combobox', { name: 'className' })
    await act(() => new Promise(resolve => setTimeout(resolve, 0)))
    expect(screen.queryByText(/is not a known class/)).not.toBeInTheDocument()
  })
})

describe('ClassNameInput typing an unknown class', () => {
  it('does not flash the warning while the last class is edited', async () => {
    render(<ControlledInput onChange={jest.fn()} />)
    const input = screen.getByRole('combobox', { name: 'className' })
    act(() => input.focus())
    fireEvent.change(input, { target: { value: 'sddsd' } })
    fireEvent.change(input, { target: { value: 'sdds' } })
    await act(() => new Promise(resolve => setTimeout(resolve, 0)))
    expect(screen.queryByText(/is not a known class/)).not.toBeInTheDocument()

    fireEvent.change(input, { target: { value: 'sdds ' } })
    expect(
      await screen.findByText('"sdds" is not a known class')
    ).toBeInTheDocument()
  })
})

describe('ClassNameInput keyboard movement', () => {
  const openList = async (text: string) => {
    render(<ControlledInput onChange={jest.fn()} />)
    const input = screen.getByRole('combobox', { name: 'className' })
    act(() => input.focus())
    fireEvent.change(input, { target: { value: text } })
    await screen.findByRole('listbox', { name: 'Class suggestions' })
    return input
  }
  const activeLabel = () =>
    screen
      .getAllByRole('option')
      .find(option => option.getAttribute('aria-selected') === 'true')
      ?.getAttribute('aria-label')

  it('stays on the first item when moving up', async () => {
    const input = await openList('bg-ds-')
    const first = screen.getAllByRole('option')[0].getAttribute('aria-label')
    fireEvent.keyDown(input, { key: 'ArrowUp' })
    expect(activeLabel()).toBe(first)
  })

  it('stays on the last item when every match is shown', async () => {
    const input = await openList('items-c')
    const options = screen.getAllByRole('option')
    const last = options[options.length - 1].getAttribute('aria-label')
    for (let step = 0; step <= options.length; step++)
      fireEvent.keyDown(input, { key: 'ArrowDown' })
    expect(activeLabel()).toBe(last)
  })
})

describe('ClassNameInput deleting', () => {
  const typeThenDelete = async (typed: string, deleted: string) => {
    render(<ControlledInput onChange={jest.fn()} />)
    const input = screen.getByRole('combobox', { name: 'className' })
    act(() => input.focus())
    await screen.findByRole('combobox', { name: 'className' })
    await act(() => new Promise(resolve => setTimeout(resolve, 0)))
    fireEvent.change(input, { target: { value: typed } })
    fireEvent.keyDown(input, { key: 'Escape' })
    fireEvent.change(input, { target: { value: deleted } })
    await act(() => new Promise(resolve => setTimeout(resolve, 0)))
  }

  it('keeps the list closed when the class left is complete', async () => {
    await typeThenDelete('flex p-2 ', 'flex p-2')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('opens the list when the class left is unfinished', async () => {
    await typeThenDelete('bg-ds-brand', 'bg-ds-bran')
    expect(
      await screen.findByRole('listbox', { name: 'Class suggestions' })
    ).toBeInTheDocument()
  })

  it('keeps filtering an open list while deleting', async () => {
    render(<ControlledInput onChange={jest.fn()} />)
    const input = screen.getByRole('combobox', { name: 'className' })
    act(() => input.focus())
    fireEvent.change(input, { target: { value: 'p-2.' } })
    await screen.findByRole('listbox', { name: 'Class suggestions' })
    fireEvent.change(input, { target: { value: 'p-2' } })
    expect(
      await screen.findByRole('option', { name: 'p-2.5' })
    ).toBeInTheDocument()
  })
})

describe('ClassNameInput moving the caret', () => {
  const renderWritten = async () => {
    render(<ControlledInput onChange={jest.fn()} />)
    const input = screen.getByRole('combobox', {
      name: 'className',
    }) as HTMLInputElement
    act(() => input.focus())
    fireEvent.change(input, { target: { value: 'flex bg-ds-brand' } })
    await screen.findByRole('listbox', { name: 'Class suggestions' })
    fireEvent.keyDown(input, { key: 'Escape' })
    return input
  }
  const moveCaret = (input: HTMLInputElement, caret: number, key: string) => {
    act(() => input.setSelectionRange(caret, caret))
    fireEvent.keyUp(input, { key })
  }

  it('keeps the list closed when the arrows move through a class', async () => {
    const input = await renderWritten()
    moveCaret(input, 11, 'ArrowLeft')
    moveCaret(input, 2, 'Home')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('keeps the list closed when clicking into a class', async () => {
    const input = await renderWritten()
    act(() => input.setSelectionRange(8, 8))
    fireEvent.click(input)
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('filters an open list as the caret moves and closes it between classes', async () => {
    render(<ControlledInput onChange={jest.fn()} />)
    const input = screen.getByRole('combobox', {
      name: 'className',
    }) as HTMLInputElement
    act(() => input.focus())
    fireEvent.change(input, { target: { value: 'flex bg-ds-br' } })
    await screen.findByRole('option', { name: 'bg-ds-brand-bold' })

    moveCaret(input, 11, 'ArrowLeft')
    expect(
      await screen.findByRole('option', { name: 'bg-ds-info' })
    ).toBeInTheDocument()

    moveCaret(input, 5, 'ArrowLeft')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })
})

const SEARCH_WAIT_MS = 5000

describe('ClassNameInput matched letters', () => {
  it('bolds the typed part of each suggestion', async () => {
    render(<ControlledInput onChange={jest.fn()} />)
    const input = screen.getByRole('combobox', { name: 'className' })
    act(() => input.focus())
    fireEvent.change(input, { target: { value: 'bg-ds-bra' } })
    const option = await screen.findByRole('option', { name: 'bg-ds-brand' })
    const bold = option.querySelector('b')
    expect(bold).toHaveTextContent('bg-ds-bra')
    expect(bold?.nextSibling).toHaveTextContent('nd')
  })

  it('says when the list shows close matches', async () => {
    render(<ControlledInput onChange={jest.fn()} />)
    const input = screen.getByRole('combobox', { name: 'className' })
    act(() => input.focus())
    fireEvent.change(input, { target: { value: 'txtyll' } })
    expect(
      await screen.findByText(/^Close matches for "txtyll"/, undefined, {
        timeout: SEARCH_WAIT_MS,
      })
    ).toBeInTheDocument()
  })
  it('shows close matches only for the latest text when typing fast', async () => {
    render(<ControlledInput onChange={jest.fn()} />)
    const input = screen.getByRole('combobox', { name: 'className' })
    act(() => input.focus())
    for (const typed of ['txt', 'txty', 'txtyl', 'txtyll'])
      fireEvent.change(input, { target: { value: typed } })
    expect(
      await screen.findByText(/^Close matches for "txtyll"/, undefined, {
        timeout: SEARCH_WAIT_MS,
      })
    ).toBeInTheDocument()
    expect(screen.queryByText(/^Close matches for "txtyl"\./)).toBeNull()
  })

  it('drops a close match search once the caret moves away', async () => {
    render(<ControlledInput onChange={jest.fn()} />)
    const input = screen.getByRole<HTMLInputElement>('combobox', {
      name: 'className',
    })
    act(() => input.focus())
    fireEvent.change(input, { target: { value: 'txtyll' } })
    act(() => input.setSelectionRange(2, 2))
    await act(() => new Promise(resolve => setTimeout(resolve, 200)))
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })
})

describe('ClassNameInput with nothing to suggest', () => {
  const renderInput = () => {
    render(<ControlledInput onChange={jest.fn()} />)
    const input = screen.getByRole('combobox', {
      name: 'className',
    }) as HTMLInputElement
    act(() => input.focus())
    return input
  }
  const settle = () =>
    act(() => new Promise(resolve => setTimeout(resolve, 300)))
  const openWithShortcut = (input: HTMLInputElement) =>
    fireEvent.keyDown(input, { key: ' ', ctrlKey: true })
  const findNoSuggestions = () =>
    screen.findByRole('status', {}, { timeout: SEARCH_WAIT_MS })
  const moveCaret = (input: HTMLInputElement, caret: number, key: string) => {
    act(() => input.setSelectionRange(caret, caret))
    fireEvent.keyUp(input, { key })
  }

  it('keeps the last results while typing past them', async () => {
    const input = renderInput()
    fireEvent.change(input, { target: { value: 'bg-ds-bra' } })
    await screen.findByRole('option', { name: 'bg-ds-brand' })
    fireEvent.change(input, { target: { value: 'bg-ds-brazzqq' } })
    await settle()
    expect(screen.getByRole('option', { name: 'bg-ds-brand' })).toBeVisible()
  })

  it('says so when the shortcut finds nothing', async () => {
    const input = renderInput()
    fireEvent.change(input, { target: { value: 'zzqqzz' } })
    await settle()
    openWithShortcut(input)
    expect(await findNoSuggestions()).toHaveTextContent('No suggestions')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(input).toHaveAttribute('aria-expanded', 'false')
  })

  it('follows the caret between results and no results', async () => {
    const input = renderInput()
    fireEvent.change(input, { target: { value: 'flexzzqq' } })
    await settle()
    act(() => input.setSelectionRange(4, 4))
    openWithShortcut(input)
    await screen.findByRole('listbox', { name: 'Class suggestions' })
    moveCaret(input, 6, 'ArrowRight')
    expect(await findNoSuggestions()).toHaveTextContent('No suggestions')
    moveCaret(input, 4, 'ArrowLeft')
    expect(
      await screen.findByRole('listbox', { name: 'Class suggestions' })
    ).toBeInTheDocument()
  })

  it('lets Enter through while only saying there is nothing', async () => {
    const input = renderInput()
    fireEvent.change(input, { target: { value: 'zzqqzz' } })
    await settle()
    openWithShortcut(input)
    await findNoSuggestions()
    expect(fireEvent.keyDown(input, { key: 'Enter' })).toBe(true)
    expect(fireEvent.keyDown(input, { key: 'Escape' })).toBe(false)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('closes when the caret leaves the word', async () => {
    const input = renderInput()
    fireEvent.change(input, { target: { value: 'zzqqzz ' } })
    await settle()
    act(() => input.setSelectionRange(6, 6))
    openWithShortcut(input)
    await findNoSuggestions()
    moveCaret(input, 7, 'ArrowRight')
    await settle()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('keeps a class in the list while it is being typed', async () => {
    const input = renderInput()
    fireEvent.change(input, { target: { value: 'fle' } })
    await screen.findByRole('option', { name: 'flex' })
    fireEvent.change(input, { target: { value: 'flex' } })
    await settle()
    const options = screen.getAllByRole('option')
    expect(options[0]).toHaveAttribute('aria-label', 'flex')
  })

  it('leaves out a written class when coming back to it', async () => {
    const input = renderInput()
    fireEvent.change(input, { target: { value: 'flex' } })
    await settle()
    fireEvent.keyDown(input, { key: 'Escape' })
    openWithShortcut(input)
    await screen.findByRole('option', { name: 'flex-col' })
    expect(screen.queryByRole('option', { name: 'flex' })).toBeNull()
  })
})
