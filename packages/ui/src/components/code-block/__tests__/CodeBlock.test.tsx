import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { CodeBlock, type CodeBlockItem } from '../CodeBlock'

const items: CodeBlockItem[] = [
  { label: 'React', value: 'react', language: 'tsx', code: 'const a = 1' },
  { label: 'Next.js', value: 'next', language: 'tsx', code: 'const b = 2' },
  { label: 'JavaScript', value: 'js', language: 'js', code: 'let c = 3' },
]

const code = () => document.querySelector('pre') as HTMLPreElement
const lines = () => Array.from(code().querySelectorAll('code > span'))

const mockClipboard = () => {
  const writeText = jest.fn().mockResolvedValue(undefined)
  Object.defineProperty(navigator, 'clipboard', {
    value: { writeText },
    configurable: true,
  })
  return writeText
}

describe('CodeBlock', () => {
  afterEach(() => {
    delete (document as { execCommand?: unknown }).execCommand
  })

  it('renders code with line numbers and the language as the title', () => {
    render(<CodeBlock code={'const a = 1\nconst b = 2'} language="ts" />)
    expect(screen.getByText('TypeScript')).toBeInTheDocument()
    expect(lines()).toHaveLength(2)
    expect(lines()[0]).toHaveTextContent('1const a = 1')
    expect(lines()[1]).toHaveTextContent('2const b = 2')
    expect(code()).toHaveAttribute('data-language', 'ts')
  })

  it('removes the shared indent and surrounding blank lines', () => {
    render(
      <CodeBlock
        lineNumbers={false}
        code={`
          import { Bubble } from '@clera/ui'

          export function Message() {
            return null
          }
        `}
      />
    )
    expect(code().textContent).toBe(
      "import { Bubble } from '@clera/ui' export function Message() {  return null}"
    )
    expect(lines()).toHaveLength(5)
  })

  it('keeps the indent when dedent is off', () => {
    render(<CodeBlock dedent={false} lineNumbers={false} code="  let a" />)
    expect(code().textContent).toBe('  let a')
  })

  it('colors tokens with the code tokens', () => {
    render(<CodeBlock code="import { Bubble } from '@clera/ui'" />)
    expect(screen.getByText('import')).toHaveClass('text-ds-code-keyword')
    expect(screen.getByText("'@clera/ui'")).toHaveClass('text-ds-code-string')
    expect(screen.getByText('Bubble')).toHaveClass('text-ds-code-component')
  })

  it('colors JSX tags, attributes and values', () => {
    render(<CodeBlock code={'<div className="box" hidden={true} />'} />)
    expect(screen.getByText('div')).toHaveClass('text-ds-code-tag')
    expect(screen.getByText('className')).toHaveClass('text-ds-code-property')
    expect(screen.getByText('box')).toHaveClass('text-ds-code-string')
  })

  it('renders unknown languages as plain text', () => {
    render(<CodeBlock code="pnpm add @clera/ui" language="bash" />)
    expect(screen.getByText('Shell')).toBeInTheDocument()
    expect(screen.getByText('pnpm add @clera/ui')).toHaveClass('text-ds-code')
  })

  it('hides line numbers and starts from a given number', () => {
    const { rerender } = render(<CodeBlock code="a" lineNumbers={false} />)
    expect(lines()[0]).toHaveTextContent(/^a$/)
    rerender(<CodeBlock code={'a\nb'} startLineNumber={9} />)
    expect(lines()[0]).toHaveTextContent('9a')
    expect(lines()[1]).toHaveTextContent('10b')
  })

  it('highlights the given lines', () => {
    render(<CodeBlock code={'a\nb\nc'} highlightLines={[2]} />)
    expect(lines()[0]).not.toHaveAttribute('data-highlighted')
    expect(lines()[1]).toHaveAttribute('data-highlighted', 'true')
    expect(lines()[1]).toHaveClass('bg-ds-code-line-highlight')
  })

  it('shows a title or filename instead of the language', () => {
    const { rerender } = render(<CodeBlock code="a" title="Install" />)
    expect(screen.getByText('Install')).toBeInTheDocument()
    rerender(<CodeBlock items={[{ code: 'a', filename: 'app/page.tsx' }]} />)
    expect(screen.getByText('app/page.tsx')).toBeInTheDocument()
  })

  it('switches tabs on click', async () => {
    render(<CodeBlock items={items} />)
    const tabs = screen.getAllByRole('tab')
    expect(screen.getByRole('tablist', { name: 'Code examples' })).toBeVisible()
    expect(tabs.map(tab => tab.textContent)).toEqual([
      'React',
      'Next.js',
      'JavaScript',
    ])
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveAttribute(
      'aria-labelledby',
      tabs[0].id
    )

    await userEvent.click(tabs[1])
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true')
    expect(code()).toHaveTextContent('const b = 2')
  })

  it('moves between tabs with the arrow keys, Home and End', () => {
    render(<CodeBlock items={items} />)
    const tabs = screen.getAllByRole('tab')
    tabs[0].focus()

    fireEvent.keyDown(tabs[0], { key: 'ArrowRight' })
    expect(tabs[1]).toHaveFocus()
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true')

    fireEvent.keyDown(tabs[1], { key: 'End' })
    expect(tabs[2]).toHaveFocus()

    fireEvent.keyDown(tabs[2], { key: 'ArrowRight' })
    expect(tabs[0]).toHaveFocus()

    fireEvent.keyDown(tabs[0], { key: 'ArrowLeft' })
    expect(tabs[2]).toHaveFocus()

    fireEvent.keyDown(tabs[2], { key: 'Home' })
    expect(tabs[0]).toHaveFocus()
    expect(tabs[1]).toHaveAttribute('tabindex', '-1')
  })

  it('starts on the default tab and reports changes', async () => {
    const onValueChange = jest.fn()
    render(
      <CodeBlock
        items={items}
        defaultValue="js"
        onValueChange={onValueChange}
      />
    )
    expect(screen.getByRole('tab', { name: 'JavaScript' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
    await userEvent.click(screen.getByRole('tab', { name: 'React' }))
    expect(onValueChange).toHaveBeenCalledWith('react')
  })

  it('follows a controlled value', async () => {
    const Controlled = () => {
      const [value, setValue] = useState('next')
      return (
        <>
          <button onClick={() => setValue('js')}>Pick JavaScript</button>
          <CodeBlock items={items} value={value} onValueChange={setValue} />
        </>
      )
    }
    render(<Controlled />)
    expect(code()).toHaveTextContent('const b = 2')
    await userEvent.click(screen.getByText('Pick JavaScript'))
    expect(code()).toHaveTextContent('let c = 3')
  })

  it('uses the label as the value when no value is given', async () => {
    const onValueChange = jest.fn()
    render(
      <CodeBlock
        items={[
          { label: 'npm', code: 'npm i', language: 'bash' },
          { label: 'pnpm', code: 'pnpm add', language: 'bash' },
        ]}
        onValueChange={onValueChange}
      />
    )
    await userEvent.click(screen.getByRole('tab', { name: 'pnpm' }))
    expect(onValueChange).toHaveBeenCalledWith('pnpm')
  })

  it('copies the active code without line numbers', async () => {
    jest.useFakeTimers()
    const writeText = mockClipboard()
    const onCopy = jest.fn()
    render(<CodeBlock items={items} defaultValue="next" onCopy={onCopy} />)

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copy code' }))
    })
    expect(writeText).toHaveBeenCalledWith('const b = 2')
    expect(onCopy).toHaveBeenCalledWith('const b = 2', 'next')
    expect(screen.getByRole('button', { name: 'Copied!' })).toHaveAttribute(
      'data-copied',
      'true'
    )
    expect(screen.getByRole('status')).toHaveTextContent('Copied!')

    act(() => {
      jest.advanceTimersByTime(2000)
    })
    expect(screen.getByRole('button', { name: 'Copy code' })).toBeVisible()
    jest.useRealTimers()
  })

  it('uses custom copy labels and can hide the copy button', async () => {
    mockClipboard()
    const { rerender } = render(
      <CodeBlock code="a" copyLabel="Salin" copiedLabel="Tersalin" />
    )
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Salin' }))
    })
    expect(screen.getByRole('button', { name: 'Tersalin' })).toBeVisible()
    rerender(<CodeBlock code="a" copyable={false} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('falls back to a text selection copy without the clipboard API', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      value: undefined,
      configurable: true,
    })
    let copied = ''
    const execCommand = jest.fn(() => {
      copied = document.querySelector('textarea')?.value ?? ''
      return true
    })
    Object.defineProperty(document, 'execCommand', {
      value: execCommand,
      configurable: true,
    })
    const onCopy = jest.fn()
    render(<CodeBlock code="let a = 1" onCopy={onCopy} />)
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copy code' }))
    })
    expect(execCommand).toHaveBeenCalledWith('copy')
    expect(copied).toBe('let a = 1')
    expect(onCopy).toHaveBeenCalledWith('let a = 1', '0')
    expect(document.querySelector('textarea')).toBeNull()
  })

  it('stays quiet when no way to copy is available', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      value: undefined,
      configurable: true,
    })
    const onCopy = jest.fn()
    render(<CodeBlock code="a" onCopy={onCopy} />)
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copy code' }))
    })
    expect(onCopy).not.toHaveBeenCalled()
  })

  describe('collapsible', () => {
    const height = (value: number) =>
      jest
        .spyOn(HTMLElement.prototype, 'scrollHeight', 'get')
        .mockReturnValue(value)

    afterEach(() => jest.restoreAllMocks())

    it('collapses long code and expands on demand', async () => {
      height(600)
      render(<CodeBlock code="a" collapsible collapsedHeight={200} />)
      const toggle = screen.getByRole('button', { name: 'Show more' })
      expect(toggle).toHaveAttribute('aria-expanded', 'false')
      expect(code().parentElement?.parentElement).toHaveStyle({
        maxHeight: '200px',
      })

      await userEvent.click(toggle)
      expect(screen.getByRole('button', { name: 'Show less' })).toHaveAttribute(
        'aria-expanded',
        'true'
      )
      expect(code().parentElement?.parentElement).not.toHaveStyle({
        maxHeight: '200px',
      })
    })

    it('leaves short code open', () => {
      height(100)
      render(<CodeBlock code="a" collapsible />)
      expect(screen.queryByRole('button', { name: 'Show more' })).toBeNull()
    })
  })

  it('adds classes to each slot', () => {
    render(
      <CodeBlock
        items={items}
        className="root-class"
        classNames={{
          header: 'header-class',
          tab: 'tab-class',
          copy: 'copy-class',
          pre: 'pre-class',
          line: 'line-class',
          lineNumber: 'number-class',
        }}
      />
    )
    expect(document.querySelector('[data-code-block]')).toHaveClass(
      'root-class'
    )
    expect(screen.getAllByRole('tab')[0]).toHaveClass('tab-class')
    expect(screen.getByRole('button', { name: 'Copy code' })).toHaveClass(
      'copy-class'
    )
    expect(code()).toHaveClass('pre-class')
    expect(lines()[0]).toHaveClass('line-class')
    expect(lines()[0].firstElementChild).toHaveClass('number-class')
  })

  it('renders tab icons and a header icon', () => {
    render(
      <CodeBlock
        icon={<svg data-testid="header-icon" />}
        items={[
          { ...items[0], icon: <svg data-testid="react-icon" /> },
          items[1],
        ]}
      />
    )
    expect(screen.getByTestId('header-icon')).toBeInTheDocument()
    expect(screen.getByTestId('react-icon')).toBeInTheDocument()
  })
})
