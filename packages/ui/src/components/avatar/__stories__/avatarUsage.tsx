import { Avatar, AvatarGroup } from '@/components/avatar'
import { people } from '@/components/_core/__stories__/samplePeople'

const { daniela, james, sarah, anthony, christina } = people

const comments = [
  {
    person: daniela,
    time: '2h',
    text: 'The new empty state reads much better.',
  },
  {
    person: james,
    time: '1h',
    text: 'Agreed. Can we reuse it on the billing page?',
  },
  {
    person: { name: 'Priya Nair' },
    time: '20m',
    text: 'I will add it to the backlog.',
  },
]

export function CommentThreadScene() {
  return (
    <ul className="mx-auto flex max-w-lg flex-col gap-space-md">
      {comments.map(({ person, time, text }) => (
        <li key={person.name} className="flex gap-space-sm">
          <Avatar {...person} size="sm" />
          <div className="flex flex-col">
            <span className="text-ds-label-md font-semibold text-ds-default">
              {person.name}{' '}
              <span className="font-normal text-ds-subtlest">{time}</span>
            </span>
            <span className="text-ds-body-md text-ds-default">{text}</span>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function ProjectHeaderScene() {
  return (
    <div className="mx-auto flex max-w-lg items-center justify-between gap-space-md rounded-md border border-ds-default p-space-md">
      <div className="flex flex-col">
        <span className="text-ds-label-md font-semibold text-ds-default">
          Website refresh
        </span>
        <span className="text-ds-body-sm text-ds-subtle">Updated today</span>
      </div>
      <AvatarGroup
        size="sm"
        max={3}
        items={[
          { id: 'd', ...daniela },
          { id: 'j', ...james },
          { id: 's', ...sarah },
          { id: 'a', ...anthony },
          { id: 'c', ...christina },
        ]}
      />
    </div>
  )
}

export function NamedAvatarsPreview() {
  return (
    <div className="flex gap-space-sm">
      <Avatar {...daniela} />
      <Avatar name="Priya Nair" />
      <Avatar name="Omar Haddad" />
    </div>
  )
}

export function UnnamedAvatarsPreview() {
  return (
    <div className="flex gap-space-sm">
      <Avatar src={daniela.src} />
      <Avatar />
      <Avatar />
    </div>
  )
}

export function GroupedAvatarsPreview() {
  return (
    <AvatarGroup
      max={3}
      items={[
        { id: 'd', ...daniela },
        { id: 'j', ...james },
        { id: 's', ...sarah },
        { id: 'a', ...anthony },
        { id: 'c', ...christina },
      ]}
    />
  )
}

export function LongRowPreview() {
  return (
    <div className="flex flex-wrap gap-space-xs">
      {[daniela, james, sarah, anthony, christina, daniela, james].map(
        (person, index) => (
          <Avatar key={index} {...person} size="sm" />
        )
      )}
    </div>
  )
}

export function SameSizePreview() {
  return (
    <div className="flex flex-col gap-space-sm">
      {[daniela, james, sarah].map(person => (
        <div key={person.name} className="flex items-center gap-space-sm">
          <Avatar {...person} size="sm" />
          <span className="text-ds-body-md text-ds-default">{person.name}</span>
        </div>
      ))}
    </div>
  )
}

export function MixedSizePreview() {
  return (
    <div className="flex flex-col gap-space-sm">
      <div className="flex items-center gap-space-sm">
        <Avatar {...daniela} size="lg" />
        <span className="text-ds-body-md text-ds-default">{daniela.name}</span>
      </div>
      <div className="flex items-center gap-space-sm">
        <Avatar {...james} size="xs" />
        <span className="text-ds-body-md text-ds-default">{james.name}</span>
      </div>
      <div className="flex items-center gap-space-sm">
        <Avatar {...sarah} size="md" />
        <span className="text-ds-body-md text-ds-default">{sarah.name}</span>
      </div>
    </div>
  )
}
