import {
  FiMessageCircle,
  FiPlus,
  FiShare2,
  FiSmile,
  FiThumbsUp,
  FiZap,
} from 'react-icons/fi'
import Like from '@clera/assets/emoji/like.webp'
import Love from '@clera/assets/emoji/love.webp'
import Haha from '@clera/assets/emoji/haha.webp'
import Wow from '@clera/assets/emoji/wow.webp'
import Sad from '@clera/assets/emoji/sad.webp'
import Thanks from '@clera/assets/emoji/thanks.webp'
import Fire from '@clera/assets/emoji/fire.gif'
import { Button } from '@/components/button'
import { DEFAULT_REACTIONS, type ReactionPickerOption } from '..'

const srcOf = (image: unknown) =>
  typeof image === 'string' ? image : (image as { src: string }).src

const animatedImages: Record<string, unknown> = {
  '👍': Like,
  '❤️': Love,
  '😂': Haha,
  '😮': Wow,
  '😢': Sad,
  '🙏': Thanks,
}

const animatedImage = (emoji: string) => (
  <img alt="" src={srcOf(animatedImages[emoji])} />
)

export const animatedReactions: ReactionPickerOption[] = DEFAULT_REACTIONS.map(
  option => ({ ...option, icon: animatedImage(option.emoji) })
)

const mixedReactions: ReactionPickerOption[] = [
  { emoji: '🔥', label: 'Fire, a GIF', icon: <img alt="" src={srcOf(Fire)} /> },
  { emoji: '❤️', label: 'Love, a WebP', icon: animatedImage('❤️') },
  {
    emoji: '⚡',
    label: 'Zap, an SVG icon',
    icon: <FiZap className="text-ds-warning" />,
  },
  { emoji: '🎉', label: 'Party, a native emoji' },
]

const customReactions: ReactionPickerOption[] = [
  { emoji: '🔥', label: 'Fire' },
  { emoji: '🚀', label: 'Rocket' },
  { emoji: '👀', label: 'Eyes' },
  { emoji: '✅', label: 'Done' },
]

export const reactionOptions = {
  default: undefined,
  animated: animatedReactions,
  mixed: mixedReactions,
  custom: customReactions,
}

export const triggers = {
  'like button': (
    <Button variant="ghost" size="sm" icon={<FiThumbsUp aria-hidden="true" />}>
      Like
    </Button>
  ),
  'icon button': (
    <Button
      variant="ghost"
      size="sm"
      aria-label="Add reaction"
      icon={<FiSmile aria-hidden="true" />}
    />
  ),
  'outlined button': (
    <Button variant="outlineSecondary" size="sm">
      React
    </Button>
  ),
}

export const moreButton = (
  <Button
    variant="ghost"
    size="sm"
    aria-label="More reactions"
    icon={<FiPlus aria-hidden="true" />}
  />
)

export const postActions = {
  comment: (
    <Button
      variant="ghost"
      size="sm"
      icon={<FiMessageCircle aria-hidden="true" />}
    >
      Comment
    </Button>
  ),
  share: (
    <Button variant="ghost" size="sm" icon={<FiShare2 aria-hidden="true" />}>
      Share
    </Button>
  ),
}

export const anchorBox: { current: HTMLDivElement | null } = { current: null }
