import Calendar from '@/components/form/calendar'
import { Button } from '@/components/button'
import { Input } from '@/components/form/input'

export function BookingScene() {
  return (
    <div className="mx-auto flex max-w-sm flex-col gap-space-md rounded-md border border-ds-default p-space-lg">
      <span className="text-ds-heading-sm font-semibold text-ds-default">
        Book a demo
      </span>
      <Calendar label="Date" selected={new Date(2026, 5, 12)} fullWidth />
      <Button fullWidth>Book</Button>
    </div>
  )
}

export function PickerForFarPreview() {
  return (
    <Calendar label="Date of birth" selected={new Date(1990, 2, 4)} fullWidth />
  )
}

export function TypedFarPreview() {
  return (
    <Input
      label="Date of birth (DD/MM/YYYY)"
      defaultValue="04/03/1990"
      fullWidth
    />
  )
}
