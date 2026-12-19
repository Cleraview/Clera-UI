import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { AccessibilityPanel, HIGHLIGHT_OUTLINE } from '../AccessibilityPanel'
import type { AccessibilityReport } from '../useAccessibilityCheck'

const report: AccessibilityReport = {
  passes: 12,
  incomplete: 1,
  violations: [
    {
      id: 'button-name',
      help: 'Buttons must have discernible text',
      helpUrl: 'https://example.com/button-name',
      impact: 'critical',
      nodes: [
        {
          target: '#unnamed',
          html: '<button id="unnamed"></button>',
          summary: 'Element does not have inner text',
        },
      ],
    },
  ],
}

describe('AccessibilityPanel', () => {
  it('summarizes the results and lists each violation', () => {
    render(
      <AccessibilityPanel status="done" report={report} onRerun={jest.fn()} />
    )
    expect(screen.getByRole('status')).toHaveTextContent(
      '1 violation, 12 passes, 1 to review'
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

  it('outlines the failing element while its target is hovered or focused', () => {
    const target = document.createElement('button')
    target.id = 'unnamed'
    target.style.outline = 'none'
    document.body.append(target)
    render(
      <AccessibilityPanel status="done" report={report} onRerun={jest.fn()} />
    )
    const item = screen.getByRole('button', {
      name: '<button id="unnamed"></button>',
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

  it('shows an empty state when nothing fails', () => {
    render(
      <AccessibilityPanel
        status="done"
        report={{ ...report, violations: [] }}
        onRerun={jest.fn()}
      />
    )
    expect(screen.getByText('No violations found')).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('0 violations')
  })

  it('shows progress and errors and runs again on request', () => {
    const onRerun = jest.fn()
    const { rerender } = render(
      <AccessibilityPanel status="running" onRerun={onRerun} />
    )
    expect(screen.getByRole('status')).toHaveTextContent('Checking the preview')
    expect(screen.getByRole('button', { name: 'Run again' })).toBeDisabled()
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
