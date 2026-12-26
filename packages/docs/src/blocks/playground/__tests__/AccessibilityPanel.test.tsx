import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { AccessibilityPanel, HIGHLIGHT_OUTLINE } from '../AccessibilityPanel'
import type {
  AccessibilityReport,
  AccessibilityRule,
} from '@/blocks/playground/_hooks/useAccessibilityCheck'

const rule = (
  id: string,
  help: string,
  impact?: AccessibilityRule['impact']
): AccessibilityRule => ({
  id,
  help,
  impact,
  helpUrl: `https://example.com/${id}`,
  nodes: [
    {
      target: `#${id}-target`,
      html: `<button id="${id}-target"></button>`,
      summary: impact ? `Fix ${id}` : '',
    },
  ],
})

const report: AccessibilityReport = {
  violations: [
    rule('button-name', 'Buttons must have discernible text', 'critical'),
  ],
  passes: [
    rule('aria-roles', 'ARIA roles used must conform to valid values'),
    rule('image-alt', 'Images must have alternative text'),
  ],
  incomplete: [
    rule('color-contrast', 'Elements must meet color contrast', 'serious'),
  ],
}

const renderPanel = (
  props: Partial<React.ComponentProps<typeof AccessibilityPanel>> = {}
) =>
  render(
    <AccessibilityPanel
      status="done"
      report={report}
      onRerun={jest.fn()}
      {...props}
    />
  )

describe('AccessibilityPanel', () => {
  it('announces a summary and opens on the violations tab', () => {
    renderPanel()
    expect(screen.getByRole('status')).toHaveTextContent(
      '1 violation, 2 passes, 1 to review'
    )
    expect(screen.getByRole('tab', { name: /Violations/ })).toHaveAttribute(
      'aria-selected',
      'true'
    )
    expect(screen.getByRole('tab', { name: /Violations/ })).toHaveTextContent(
      'Violations1'
    )
    expect(screen.getByRole('tab', { name: /Passes/ })).toHaveTextContent(
      'Passes2'
    )
    expect(screen.getByRole('tab', { name: /Inconclusive/ })).toHaveTextContent(
      'Inconclusive1'
    )
    expect(
      screen.getByText('Buttons must have discernible text')
    ).toBeInTheDocument()
    expect(screen.getByText('critical')).toBeInTheDocument()
    expect(screen.getByLabelText('1 element')).toHaveTextContent('1')
    expect(
      screen.getByRole('link', { name: /Learn more about button-name/ })
    ).toHaveAttribute('href', 'https://example.com/button-name')
  })

  it('switches between violations, passes and inconclusive results', () => {
    renderPanel()
    fireEvent.click(screen.getByRole('tab', { name: /Passes/ }))
    expect(screen.getByRole('tabpanel')).toHaveAttribute(
      'aria-labelledby',
      screen.getByRole('tab', { name: /Passes/ }).id
    )
    expect(
      screen.getByText('Images must have alternative text')
    ).toBeInTheDocument()
    expect(
      screen.queryByText('Buttons must have discernible text')
    ).not.toBeInTheDocument()

    const passes = screen.getByRole('tab', { name: /Passes/ })
    passes.focus()
    fireEvent.keyDown(passes, { key: 'ArrowRight' })
    const inconclusive = screen.getByRole('tab', { name: /Inconclusive/ })
    expect(inconclusive).toHaveAttribute('aria-selected', 'true')
    expect(inconclusive).toHaveFocus()
    expect(
      screen.getByText('Elements must meet color contrast')
    ).toBeInTheDocument()

    fireEvent.keyDown(inconclusive, { key: 'Home' })
    expect(screen.getByRole('tab', { name: /Violations/ })).toHaveFocus()
  })

  it('outlines the element while its row is hovered or focused', () => {
    const target = document.createElement('button')
    target.id = 'button-name-target'
    target.style.outline = 'none'
    document.body.append(target)
    renderPanel()
    const item = screen.getByRole('button', {
      name: '<button id="button-name-target"></button>',
    })
    fireEvent.mouseEnter(item)
    expect(target.style.outline).toBe(HIGHLIGHT_OUTLINE)
    fireEvent.mouseLeave(item)
    expect(target.style.outline).toBe('none')
    fireEvent.focus(item)
    expect(target.style.outline).toBe(HIGHLIGHT_OUTLINE)
    fireEvent.blur(item)
    expect(target.style.outline).toBe('none')
    target.remove()
  })

  it('shows an empty state for a tab without results', () => {
    renderPanel({ report: { ...report, violations: [], incomplete: [] } })
    expect(screen.getByText('No violations found')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('tab', { name: /Inconclusive/ }))
    expect(screen.getByText('Nothing to review')).toBeInTheDocument()
  })

  it('keeps the last results dimmed while a new check runs', () => {
    renderPanel({ status: 'running' })
    expect(screen.getByRole('status')).toHaveTextContent('Checking the preview')
    expect(screen.getByRole('tabpanel')).toHaveClass('opacity-60')
    expect(
      screen.getByText('Buttons must have discernible text')
    ).toBeInTheDocument()
  })

  it('shows progress and errors and runs again on request', () => {
    const onRerun = jest.fn()
    const { rerender } = renderPanel({
      status: 'running',
      report: undefined,
      onRerun,
    })
    expect(screen.getByRole('status')).toHaveTextContent('Checking the preview')
    const checking = screen.getByRole('button', { name: 'Checking' })
    expect(checking).toHaveAttribute('aria-disabled', 'true')
    fireEvent.click(checking)
    expect(onRerun).not.toHaveBeenCalled()
    expect(
      screen.getByTestId('accessibility-spinner').getAttribute('class')
    ).toContain('animate-spin')
    expect(screen.getByRole('tabpanel')).toHaveAttribute('aria-busy', 'true')
    rerender(
      <AccessibilityPanel
        status="error"
        error="Error: boom"
        onRerun={onRerun}
      />
    )
    expect(screen.getByRole('status')).toHaveTextContent(
      'The check could not run'
    )
    expect(screen.getByText('Error: boom')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Run again' }))
    expect(onRerun).toHaveBeenCalled()
  })
})
