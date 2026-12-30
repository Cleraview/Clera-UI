import { TagInput } from '@/components/form/tag-input'
import { Select } from '@/components/form/select'
import { Button } from '@/components/button'

const labels = [
  { value: 'bug', label: 'Bug' },
  { value: 'design', label: 'Design' },
  { value: 'docs', label: 'Docs' },
  { value: 'performance', label: 'Performance' },
]

const isEmail = (tag: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(tag) || 'Enter a valid email address'

export function InviteScene() {
  return (
    <div className="mx-auto flex max-w-sm flex-col gap-space-md rounded-md border border-ds-default p-space-lg">
      <span className="text-ds-heading-sm font-semibold text-ds-default">
        Invite teammates
      </span>
      <TagInput
        label="Email addresses"
        placeholder="name@example.com"
        defaultValue={['daniela@example.com', 'james@example.com']}
        validate={isEmail}
        fullWidth
      />
      <Button>Send invites</Button>
    </div>
  )
}

export function IssueLabelsScene() {
  return (
    <div className="mx-auto flex max-w-sm flex-col gap-space-md rounded-md border border-ds-default p-space-lg">
      <span className="text-ds-heading-sm font-semibold text-ds-default">
        Issue details
      </span>
      <TagInput
        label="Labels"
        placeholder="Search labels"
        options={labels}
        defaultValue={['bug', 'performance']}
        fullWidth
      />
    </div>
  )
}

export function ListedPreview() {
  return (
    <TagInput
      label="Labels"
      options={labels}
      defaultValue={['design', 'docs']}
      fullWidth
    />
  )
}

export function FreeTypedLabelsPreview() {
  return (
    <TagInput
      label="Labels"
      defaultValue={['Design', 'desgin', 'design']}
      allowDuplicates
      fullWidth
    />
  )
}

export function SingleValuePreview() {
  return (
    <Select
      label="Priority"
      options={[
        { value: 'low', label: 'Low' },
        { value: 'high', label: 'High' },
      ]}
      defaultValue="high"
      fullWidth
    />
  )
}

export function SingleTagPreview() {
  return (
    <TagInput label="Priority" defaultValue={['high']} maxTags={1} fullWidth />
  )
}
