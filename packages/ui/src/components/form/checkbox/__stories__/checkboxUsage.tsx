import { Checkbox } from '@/components/form/checkbox'
import { CheckboxGroup } from '@/components/form/checkbox/CheckboxGroup'
import { Button } from '@/components/button'
import { Switch } from '@/components/form/switch'

export function TermsScene() {
  return (
    <div className="mx-auto flex max-w-sm flex-col gap-space-md rounded-md border border-ds-default p-space-lg">
      <span className="text-ds-heading-sm font-semibold text-ds-default">
        Almost done
      </span>
      <Checkbox label="I agree to the terms of service" checked />
      <Checkbox label="Send me product news, about once a month" />
      <Button fullWidth>Create account</Button>
    </div>
  )
}

export function NotificationsScene() {
  return (
    <div className="mx-auto flex max-w-sm flex-col gap-space-sm rounded-md border border-ds-default p-space-lg">
      <span className="text-ds-label-md font-semibold text-ds-default">
        Email me when
      </span>
      <CheckboxGroup
        defaultValue={['mention', 'assign']}
        options={[
          { value: 'mention', label: 'Someone mentions me' },
          { value: 'assign', label: 'A task is assigned to me' },
          { value: 'comment', label: 'Someone comments on my task' },
        ]}
      />
    </div>
  )
}

export function PositiveLabelPreview() {
  return <Checkbox label="Send me product news" />
}

export function NegativeLabelPreview() {
  return <Checkbox label="Do not stop sending me product news" />
}

export function CheckboxForFormPreview() {
  return (
    <div className="flex flex-col gap-space-sm">
      <Checkbox label="Remember me" checked />
      <Button size="sm">Sign in</Button>
    </div>
  )
}

export function SwitchForFormPreview() {
  return (
    <div className="flex flex-col gap-space-sm">
      <Switch checked label="Remember me" />
      <Button size="sm">Sign in</Button>
    </div>
  )
}
