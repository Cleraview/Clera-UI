import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { TagInput, type TagInputOption } from '..'

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver
})

const tagsOf = (label = 'Topics') =>
  within(screen.getByRole('list', { name: `${label} tags` }))
    .queryAllByRole('listitem')
    .map(item => item.textContent)

const frameworks: TagInputOption[] = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'solid', label: 'Solid', disabled: true },
]

describe('components/form/TagInput', () => {
  it('hides the label from view but keeps it as the name', () => {
    render(<TagInput label="Topics" hideLabel placeholder="Add a topic" />)
    const input = screen.getByLabelText('Topics')
    const [labelText, ...outlineTexts] = screen.getAllByText('Topics')
    expect(labelText).toHaveClass('sr-only')
    expect(outlineTexts).toHaveLength(0)
    expect(input).toHaveClass('placeholder:text-ds-subtlest')
  })

  it('adds a tag on Enter and on comma', async () => {
    const onChange = jest.fn()
    render(<TagInput label="Topics" onChange={onChange} />)
    const input = screen.getByLabelText('Topics')

    await userEvent.type(input, 'design{Enter}tokens,')

    expect(tagsOf()).toEqual(['design', 'tokens'])
    expect(onChange).toHaveBeenLastCalledWith(['design', 'tokens'])
    expect(input).toHaveValue('')
  })

  it('ignores duplicates and says why', async () => {
    render(<TagInput label="Topics" defaultValue={['design']} />)

    await userEvent.type(screen.getByLabelText('Topics'), 'design{Enter}')

    expect(tagsOf()).toEqual(['design'])
    expect(screen.getByText('design is already added')).toBeInTheDocument()
    expect(screen.getByLabelText('Topics')).toHaveAttribute(
      'aria-invalid',
      'true'
    )
  })

  it('keeps duplicates when allowDuplicates is set', async () => {
    render(
      <TagInput label="Topics" defaultValue={['design']} allowDuplicates />
    )

    await userEvent.type(screen.getByLabelText('Topics'), 'design{Enter}')

    expect(tagsOf()).toEqual(['design', 'design'])
  })

  it('highlights the last tag on Backspace and removes it on the next press', async () => {
    render(<TagInput label="Topics" defaultValue={['a', 'b']} />)
    const input = screen.getByLabelText('Topics')

    await userEvent.click(input)
    await userEvent.keyboard('{Backspace}')
    expect(tagsOf()).toEqual(['a', 'b'])

    await userEvent.keyboard('{Backspace}')
    expect(tagsOf()).toEqual(['a'])
  })

  it('removes a tag with its remove button', async () => {
    const onChange = jest.fn()
    render(
      <TagInput label="Topics" defaultValue={['a', 'b']} onChange={onChange} />
    )

    await userEvent.click(screen.getByRole('button', { name: 'Remove a' }))

    expect(tagsOf()).toEqual(['b'])
    expect(onChange).toHaveBeenCalledWith(['b'])
  })

  it('splits pasted text into tags', () => {
    render(<TagInput label="Topics" />)

    fireEvent.paste(screen.getByLabelText('Topics'), {
      clipboardData: { getData: () => 'one, two\nthree' },
    })

    expect(tagsOf()).toEqual(['one', 'two', 'three'])
  })

  it('adds the typed text when the field loses focus', async () => {
    const onBlur = jest.fn()
    render(<TagInput label="Topics" onBlur={onBlur} />)

    await userEvent.type(screen.getByLabelText('Topics'), 'draft')
    act(() => screen.getByLabelText('Topics').blur())

    expect(tagsOf()).toEqual(['draft'])
    expect(onBlur).toHaveBeenCalled()
  })

  it('shows the validate message and keeps the text', async () => {
    render(
      <TagInput
        label="Emails"
        validate={tag => tag.includes('@') || 'Enter an email address'}
      />
    )
    const input = screen.getByLabelText('Emails')

    await userEvent.type(input, 'nope{Enter}')

    expect(tagsOf('Emails')).toEqual([])
    expect(screen.getByText('Enter an email address')).toBeInTheDocument()
    expect(input).toHaveValue('nope')
  })

  it('stops at maxTags', async () => {
    render(<TagInput label="Topics" defaultValue={['a']} maxTags={2} />)
    const input = screen.getByLabelText('Topics')

    await userEvent.type(input, 'b{Enter}')
    expect(tagsOf()).toEqual(['a', 'b'])
    expect(input).toHaveAttribute('readonly')
  })

  it('works controlled', async () => {
    const Controlled = () => {
      const [tags, setTags] = useState<string[]>(['a'])
      return (
        <>
          <TagInput label="Topics" value={tags} onChange={setTags} />
          <output>{tags.join('|')}</output>
        </>
      )
    }
    render(<Controlled />)

    await userEvent.type(screen.getByLabelText('Topics'), 'b{Enter}')

    expect(screen.getByRole('status')).toHaveTextContent('a|b')
  })

  it('treats a non-array value as no tags', () => {
    render(<TagInput label="Topics" value={'' as unknown as string[]} />)
    expect(tagsOf()).toEqual([])
  })

  it('announces added and removed tags', async () => {
    render(<TagInput label="Topics" />)

    await userEvent.type(screen.getByLabelText('Topics'), 'design{Enter}')
    expect(screen.getByText('Added design')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Remove design' }))
    expect(screen.getByText('Removed design')).toBeInTheDocument()
  })

  it('hides remove buttons when disabled or read only', () => {
    const { rerender } = render(
      <TagInput label="Topics" defaultValue={['a']} disabled />
    )
    expect(screen.queryByRole('button', { name: 'Remove a' })).toBeNull()

    rerender(<TagInput label="Topics" defaultValue={['a']} readOnly />)
    expect(screen.queryByRole('button', { name: 'Remove a' })).toBeNull()
  })

  describe('with options', () => {
    it('filters options as you type and picks with the keyboard', async () => {
      const onChange = jest.fn()
      render(
        <TagInput label="Stack" options={frameworks} onChange={onChange} />
      )
      const input = screen.getByRole('combobox', { name: 'Stack' })

      await userEvent.type(input, 'sv')
      const listbox = screen.getByRole('listbox', { name: 'Stack options' })
      expect(
        within(listbox)
          .getAllByRole('option')
          .map(option => option.textContent)
      ).toEqual(['Svelte'])
      expect(input).toHaveAttribute(
        'aria-activedescendant',
        within(listbox).getByRole('option').id
      )

      await userEvent.keyboard('{Enter}')

      expect(onChange).toHaveBeenCalledWith(['svelte'])
      expect(tagsOf('Stack')).toEqual(['Svelte'])
    })

    it('moves through options with the arrow keys and skips disabled ones', async () => {
      render(<TagInput label="Stack" options={frameworks} />)
      const input = screen.getByRole('combobox', { name: 'Stack' })

      await userEvent.click(input)
      await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}')
      const selected = screen.getByRole('option', { selected: true })
      expect(selected).toHaveTextContent('React')

      await userEvent.keyboard('{ArrowUp}')
      expect(screen.getByRole('option', { selected: true })).toHaveTextContent(
        'Svelte'
      )
    })

    it('picks an option on click and hides picked options', async () => {
      render(<TagInput label="Stack" options={frameworks} />)

      await userEvent.click(screen.getByRole('combobox', { name: 'Stack' }))
      await userEvent.click(screen.getByRole('option', { name: 'Vue' }))

      expect(tagsOf('Stack')).toEqual(['Vue'])
      expect(screen.queryByRole('option', { name: 'Vue' })).toBeNull()
    })

    it('rejects values that are not listed', async () => {
      render(<TagInput label="Stack" options={frameworks} />)

      await userEvent.type(
        screen.getByRole('combobox', { name: 'Stack' }),
        'angular{Enter}'
      )

      expect(tagsOf('Stack')).toEqual([])
      expect(screen.getByText('Pick a value from the list')).toBeInTheDocument()
    })

    it('accepts other values with allowCustom', async () => {
      render(<TagInput label="Stack" options={frameworks} allowCustom />)
      const input = screen.getByRole('combobox', { name: 'Stack' })

      await userEvent.type(input, 'angular')
      expect(
        screen.getByText('Press Enter to add "angular"')
      ).toBeInTheDocument()

      await userEvent.keyboard('{Enter}')
      expect(tagsOf('Stack')).toEqual(['angular'])
    })

    it('closes the list on Escape', async () => {
      render(<TagInput label="Stack" options={frameworks} />)

      await userEvent.click(screen.getByRole('combobox', { name: 'Stack' }))
      expect(screen.getByRole('listbox')).toBeInTheDocument()

      await userEvent.keyboard('{Escape}')
      expect(screen.queryByRole('listbox')).toBeNull()
    })
  })
})
