import { FiMessageCircle, FiThumbsUp } from 'react-icons/fi'
import { DEFAULT_REACTIONS } from '@/components/reaction-picker'
import { MockPanel } from '@/components/_core/__stories__/mockSurfaces'

function Strip({
  emoji = DEFAULT_REACTIONS.map(option =>
    typeof option === 'string' ? option : option.emoji
  ),
}: {
  emoji?: React.ReactNode[]
}) {
  return (
    <MockPanel className="flex w-max gap-space-xs rounded-full px-space-sm py-space-xs text-ds-heading-sm">
      {emoji.map((item, index) => (
        <span key={index}>{item}</span>
      ))}
    </MockPanel>
  )
}

export function FeedPostScene() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-space-sm rounded-md border border-ds-default p-space-md">
      <span className="text-ds-label-md font-semibold text-ds-default">
        Daniela Moore
      </span>
      <span className="text-ds-body-md text-ds-default">
        We shipped the new onboarding today. Thanks everyone!
      </span>
      <div className="relative mt-space-3xl flex gap-space-lg text-ds-label-md text-ds-subtle">
        <div className="absolute -top-14 left-0">
          <Strip />
        </div>
        <span className="flex items-center gap-space-xs text-ds-selected">
          <FiThumbsUp aria-hidden /> Like
        </span>
        <span className="flex items-center gap-space-xs">
          <FiMessageCircle aria-hidden /> Comment
        </span>
      </div>
    </div>
  )
}

export function FewReactionsPreview() {
  return <Strip />
}

export function ManyReactionsPreview() {
  return (
    <div className="max-w-full overflow-hidden">
      <Strip
        emoji={[
          '👍',
          '❤️',
          '😂',
          '😮',
          '😢',
          '😡',
          '🎉',
          '🔥',
          '👀',
          '🙏',
          '💯',
          '🚀',
          '🤔',
          '👏',
        ]}
      />
    </div>
  )
}
