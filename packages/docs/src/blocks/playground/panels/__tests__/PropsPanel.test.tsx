import { render, screen } from '@testing-library/react'
import { PropsPanel } from '../PropsPanel'

const renderPanel = (summary: string) =>
  render(
    <PropsPanel
      args={{ label: 'x' }}
      initialArgs={{ label: 'x' }}
      argTypes={{
        label: {
          control: 'text',
          table: { defaultValue: { summary } },
        },
      }}
      onChange={jest.fn()}
      onReset={jest.fn()}
    />
  )

describe('PropsPanel', () => {
  it('shows a short default inline', () => {
    renderPanel("'primary'")
    expect(screen.getByText("'primary'").tagName).toBe('CODE')
    expect(
      screen.queryByRole('button', { name: /Default value of label/ })
    ).not.toBeInTheDocument()
  })

  it('truncates a long default and keeps the full value reachable', () => {
    const summary = '{\n  top: 8,\n  right: 16,\n  bottom: 8,\n  left: 16\n}'
    renderPanel(summary)
    const chip = screen.getByRole('button', {
      name: 'Default value of label: { top: 8, right: 16, bottom: 8, left: 16 }',
    })
    expect(chip).toHaveClass('truncate')
    expect(chip).toHaveTextContent('{ top: 8, right: 16, bottom: 8, left: 16 }')
  })
})
