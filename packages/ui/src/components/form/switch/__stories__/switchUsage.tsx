import { Switch } from '@/components/form/switch'
import { Button } from '@/components/button'

const settings = [
  { label: 'Dark mode', hint: 'Use the dark theme on this device', on: true },
  {
    label: 'Desktop notifications',
    hint: 'Show new messages outside the app',
    on: false,
  },
  { label: 'Compact lists', hint: 'Fit more rows on the screen', on: true },
]

export function SettingsScene() {
  return (
    <ul className="mx-auto flex max-w-md flex-col divide-y divide-ds-default rounded-md border border-ds-default">
      {settings.map(setting => (
        <li
          key={setting.label}
          className="flex items-center justify-between gap-space-md px-space-md py-space-sm"
        >
          <span className="flex flex-col">
            <span className="text-label-md text-ds-default">
              {setting.label}
            </span>
            <span className="text-body-sm text-ds-subtle">{setting.hint}</span>
          </span>
          <Switch checked={setting.on} aria-label={setting.label} />
        </li>
      ))}
    </ul>
  )
}

export function InstantPreview() {
  return (
    <span className="flex items-center gap-space-sm text-body-md text-ds-default">
      <Switch checked aria-label="Dark mode" /> Dark mode
    </span>
  )
}

export function NeedsSavePreview() {
  return (
    <div className="flex flex-col items-start gap-space-sm">
      <span className="flex items-center gap-space-sm text-body-md text-ds-default">
        <Switch checked aria-label="Dark mode" /> Dark mode
      </span>
      <Button size="sm">Save to apply</Button>
    </div>
  )
}
