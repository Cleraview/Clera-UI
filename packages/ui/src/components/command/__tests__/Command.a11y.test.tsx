import { render, screen } from '@testing-library/react'
import { FiFile } from 'react-icons/fi'
import { Command, CommandMenu } from '@/components/command'
import { axe } from '@/test-utils/axe'

jest.setTimeout(20000)

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver
  Element.prototype.scrollIntoView = () => {}
})

afterAll(() => {
  delete (global as { ResizeObserver?: unknown }).ResizeObserver
})

const groups = [
  {
    id: 'files',
    heading: 'Files',
    items: [
      { id: 'new', label: 'New file', icon: FiFile, onSelect: () => {} },
      { id: 'open', label: 'Open file', onSelect: () => {} },
    ],
  },
  {
    id: 'view',
    heading: 'View',
    items: [{ id: 'zoom', label: 'Zoom in', onSelect: () => {} }],
  },
]

describe('components/command accessibility', () => {
  it('has no violations for a grouped menu with a separator', async () => {
    const { container } = render(
      <Command>
        <CommandMenu groups={groups} value="open" />
      </Command>
    )
    expect(screen.getByRole('listbox')).toBeInTheDocument()
    expect(screen.getAllByRole('option')).toHaveLength(3)
    expect(screen.queryByRole('separator')).not.toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })
})
