import { fireEvent, render, screen, within } from '@testing-library/react'
import { addDays } from 'date-fns'
import Calendar, { type CalendarProps } from '@/components/form/calendar'

const DUE_DATE = new Date(2026, 5, 12)

const openCalendar = (props: Partial<CalendarProps> = {}) => {
  render(<Calendar label="Due date" selected={DUE_DATE} {...props} />)
  fireEvent.keyDown(screen.getByRole('combobox', { name: 'Due date' }), {
    key: 'Enter',
  })
  return screen.getByRole('dialog', { name: 'Choose Due date' })
}

const dayCell = (dialog: HTMLElement, isoDate: string) =>
  dialog.querySelector(`[data-day="${isoDate}"]`)

describe('components/form/calendar', () => {
  it('styles the selected day without leftover default day classes', () => {
    const cell = dayCell(openCalendar(), '2026-06-12')
    expect(cell).toHaveAttribute('aria-selected', 'true')
    expect(cell).toHaveClass('bg-ds-primary-bold', 'text-ds-inverse')
    expect(cell).not.toHaveClass('text-ds-default')
    expect(cell).not.toHaveClass('hover:bg-ds-neutral-subtle-hovered')
  })

  it('keeps every built-in class replaceable', () => {
    const dialog = openCalendar({
      options: { disabled: { after: new Date(2026, 5, 20) } },
    })
    const importantClasses = [dialog, ...dialog.querySelectorAll('*')]
      .flatMap(element => [...element.classList])
      .filter(className => className.endsWith('!'))
    expect(importantClasses).toEqual([])
  })

  it('squares only the inner corners of a range', () => {
    const dialog = openCalendar({
      mode: 'range',
      selected: { from: DUE_DATE, to: new Date(2026, 5, 15) },
    })
    expect(dayCell(dialog, '2026-06-12')).toHaveClass('rounded-e-none')
    expect(dayCell(dialog, '2026-06-13')).toHaveClass('rounded-none')
    expect(dayCell(dialog, '2026-06-15')).toHaveClass('rounded-s-none')
  })

  it('keeps all corners round when a range covers one day', () => {
    const dialog = openCalendar({
      mode: 'range',
      selected: { from: DUE_DATE, to: DUE_DATE },
    })
    expect(dayCell(dialog, '2026-06-12')).toHaveClass('rounded-md')
    expect(dayCell(dialog, '2026-06-12')).not.toHaveClass('rounded-e-none')
    expect(dayCell(dialog, '2026-06-12')).not.toHaveClass('rounded-s-none')
  })

  it('keeps today bold with its dot when it is selected', () => {
    const today = new Date()
    const cell = openCalendar({ selected: today }).querySelector('[data-today]')
    expect(cell).toHaveClass('after:bg-current', 'font-bold', 'text-ds-inverse')
    expect(cell).not.toHaveClass('text-ds-primary')
  })

  it('keeps today bold when it starts a range', () => {
    const today = new Date()
    const cell = openCalendar({
      mode: 'range',
      selected: { from: today, to: addDays(today, 2) },
    }).querySelector('[data-today]')
    expect(cell).toHaveClass('font-bold', 'text-ds-inverse')
  })

  it('marks today with a dot and names it for screen readers', () => {
    const dialog = openCalendar({ selected: undefined })
    const cell = dialog.querySelector<HTMLElement>('[data-today]')
    expect(cell).toHaveClass('after:bg-current', 'font-bold')
    expect(
      within(dialog).getByRole('button', { name: /^Today, / })
    ).toBeInTheDocument()
  })

  it('shows a focus ring on the month arrows', () => {
    const dialog = openCalendar()
    const arrows = ['Go to the Previous Month', 'Go to the Next Month']
    arrows.forEach(name =>
      expect(within(dialog).getByRole('button', { name })).toHaveClass(
        'focus-visible:outline-2'
      )
    )
  })
})
