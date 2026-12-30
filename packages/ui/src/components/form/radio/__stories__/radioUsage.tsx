import { RadioGroup } from '@/components/form/radio'
import { Button } from '@/components/button'
import { Checkbox } from '@/components/form/checkbox'

const plans = [
  { value: 'free', label: 'Free, up to 3 projects' },
  { value: 'pro', label: 'Pro, $12 per member' },
  { value: 'team', label: 'Team, $24 per member' },
]

export function PlanScene() {
  return (
    <div className="mx-auto flex max-w-sm flex-col gap-space-md rounded-md border border-ds-default p-space-lg">
      <span className="text-ds-heading-sm font-semibold text-ds-default">
        Choose a plan
      </span>
      <RadioGroup defaultValue="pro" options={plans} />
      <Button fullWidth>Continue</Button>
    </div>
  )
}

export function DefaultChoicePreview() {
  return <RadioGroup defaultValue="pro" options={plans} />
}

export function NoDefaultPreview() {
  return <RadioGroup options={plans} />
}

export function SingleChoicePreview() {
  return (
    <RadioGroup
      defaultValue="email"
      options={[
        { value: 'email', label: 'Email' },
        { value: 'sms', label: 'Text message' },
      ]}
    />
  )
}

export function CheckboxesForOnePreview() {
  return (
    <div className="flex flex-col gap-space-sm">
      <Checkbox label="Email" checked />
      <Checkbox label="Text message" checked />
      <span className="text-ds-body-sm text-ds-subtle">
        Only one can be used
      </span>
    </div>
  )
}
