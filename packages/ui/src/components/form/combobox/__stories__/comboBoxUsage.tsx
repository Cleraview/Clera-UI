import { ComboBox } from '@/components/form/combobox'
import { Select } from '@/components/form/select'

const timezones = [
  { value: 'berlin', label: '(UTC+01:00) Berlin', group: 'Europe' },
  { value: 'london', label: '(UTC+00:00) London', group: 'Europe' },
  { value: 'jakarta', label: '(UTC+07:00) Jakarta', group: 'Asia' },
  { value: 'tokyo', label: '(UTC+09:00) Tokyo', group: 'Asia' },
]

export function TimezoneScene() {
  return (
    <div className="mx-auto flex max-w-sm flex-col gap-space-md rounded-md border border-ds-default p-space-lg">
      <span className="text-ds-heading-sm font-semibold text-ds-default">
        Regional settings
      </span>
      <ComboBox
        label="Time zone"
        options={timezones}
        defaultValue="berlin"
        fullWidth
      />
    </div>
  )
}

export function AssigneeScene() {
  return (
    <div className="mx-auto flex max-w-sm flex-col gap-space-md rounded-md border border-ds-default p-space-lg">
      <span className="text-ds-heading-sm font-semibold text-ds-default">
        New task
      </span>
      <ComboBox
        label="Assignee"
        options={[
          { value: 'daniela', label: 'Daniela Moore' },
          { value: 'james', label: 'James Carter' },
        ]}
        defaultValue="daniela"
        fullWidth
      />
    </div>
  )
}

export function LongListPreview() {
  return (
    <ComboBox
      label="Time zone"
      options={timezones}
      defaultValue="jakarta"
      fullWidth
    />
  )
}

export function ShortListPreview() {
  return (
    <ComboBox
      label="Size"
      options={[
        { value: 's', label: 'Small' },
        { value: 'm', label: 'Medium' },
      ]}
      defaultValue="m"
      fullWidth
    />
  )
}

export function ShortListSelectPreview() {
  return (
    <Select
      label="Size"
      options={[
        { value: 's', label: 'Small' },
        { value: 'm', label: 'Medium' },
      ]}
      defaultValue="m"
      fullWidth
    />
  )
}
