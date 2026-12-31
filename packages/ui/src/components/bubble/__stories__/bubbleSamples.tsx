import {
  FiCornerUpLeft,
  FiMoreHorizontal,
  FiSmile,
  FiX,
  FiZap,
} from 'react-icons/fi'
import { FaHeart } from 'react-icons/fa'
import Daniela from '@clera/assets/photos/people/daniela-moore.jpg'
import James from '@clera/assets/photos/people/james-carter.jpg'
import Sarah from '@clera/assets/photos/people/sarah-corneli.jpg'
import Anthony from '@clera/assets/photos/people/anthony-white.jpg'
import TeamImage from '@clera/assets/photos/team/team-sharing.jpg'
import Collaboration from '@clera/assets/photos/team/collaboration.jpg'
import CatchUp from '@clera/assets/photos/team/catch-up-outside.jpg'
import Regrouping from '@clera/assets/photos/team/regrouping.jpg'
import Dedicated from '@clera/assets/photos/team/dedicated.jpg'
import Agile from '@clera/assets/photos/team/agile-methodology.jpg'
import { Avatar } from '@/components/avatar'
import { animatedReactions } from '../../reaction-picker/__stories__/reactionPickerSamples'
import { Button } from '@/components/button'
import {
  type BubbleQuickReaction,
  type BubbleReaction,
  type BubbleStatus,
} from '..'

export const urlOf = (image: unknown) =>
  typeof image === 'string' ? image : (image as { src: string }).src

export const danielaAvatar = (
  <Avatar name="Daniela Moore" src={urlOf(Daniela)} size="sm" />
)

export const animatedQuickReactions = animatedReactions

export const customQuickReactions: BubbleQuickReaction[] = [
  { emoji: '🔥', label: 'Fire' },
  { emoji: '🚀', label: 'Rocket' },
  { emoji: '👀', label: 'Eyes' },
  { emoji: '✅', label: 'Done' },
]

export const coloredQuickReactions: BubbleQuickReaction[] = [
  {
    emoji: '❤️',
    label: 'Love',
    icon: <FaHeart aria-hidden="true" />,
    color: 'destructive',
    variant: 'solid',
  },
  { emoji: '👍', label: 'Like', color: 'primary' },
  { emoji: '🎉', label: 'Party', color: 'success' },
  { emoji: '👀', label: 'Looking', color: 'info', variant: 'outline' },
  { emoji: '🙏', label: 'Thanks', variant: 'ghost' },
]

export const styledReactions: BubbleReaction[] = [
  {
    emoji: '❤️',
    icon: <FaHeart aria-hidden="true" />,
    count: 12,
    selected: true,
    label: 'Love',
    color: 'destructive',
    variant: 'solid',
  },
  { emoji: '🎉', count: 4, label: 'Party', color: 'success' },
  {
    emoji: '👀',
    count: 2,
    label: 'Looking',
    color: 'info',
    variant: 'outline',
  },
  { emoji: '🙏', count: 1, label: 'Thanks', variant: 'ghost' },
]

export const readAt = new Date(2026, 0, 5, 16, 32)

export const shortStatusTime = (
  time: Date,
  _status: BubbleStatus,
  label: string
) =>
  `${label} ${time.toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  })}`

export const initialReactions: BubbleReaction[] = [
  { emoji: '👍', count: 3, label: 'Thumbs up' },
  { emoji: '🎉', count: 1, selected: true, label: 'Party' },
  { emoji: '❤️', count: 2, label: 'Heart' },
]

export const incoming = [
  'Did you see the new build?',
  'The reactions feel so much better now',
  'Shipping it after lunch',
]

export const manyReactions: BubbleReaction[] = [
  { emoji: '👍', count: 24, label: 'Thumbs up' },
  { emoji: '❤️', count: 18, label: 'Heart' },
  { emoji: '😂', count: 9, label: 'Laugh' },
  { emoji: '🎉', count: 6, label: 'Party' },
  { emoji: '🔥', count: 4, label: 'Fire' },
  { emoji: '🙌', count: 3, label: 'Raised hands' },
  { emoji: '👀', count: 1, selected: true, label: 'Eyes' },
  { emoji: '🚀', count: 1, label: 'Rocket' },
]

const people = {
  daniela: { name: 'Daniela Moore', avatar: urlOf(Daniela) },
  james: { name: 'James Carter', avatar: urlOf(James) },
  sarah: { name: 'Sarah Corneli', avatar: urlOf(Sarah) },
  anthony: { name: 'Anthony White', avatar: urlOf(Anthony) },
}

export const detailedReactions: BubbleReaction[] = [
  {
    emoji: '👍',
    count: 5,
    label: 'Thumbs up',
    users: [
      { ...people.james, time: '9:43' },
      { ...people.sarah, time: '9:45' },
      { ...people.anthony, time: '10:02' },
    ],
  },
  {
    emoji: '❤️',
    count: 2,
    label: 'Heart',
    users: [
      { ...people.daniela, time: '9:44' },
      { name: 'Priya Nair', time: '9:50' },
    ],
  },
  {
    emoji: '🎉',
    count: 1,
    label: 'Party',
    users: [{ ...people.sarah, time: '9:46' }],
  },
]

export const shipIt: BubbleReaction = {
  id: 'ship-it',
  emoji: (
    <span className="inline-flex size-full items-center justify-center rounded-full bg-ds-primary-bold text-ds-inverse">
      <FiZap className="size-2" />
    </span>
  ),
  label: 'Ship it',
  count: 5,
  users: [
    { ...people.james, time: '9:43' },
    { ...people.sarah, time: '9:45' },
    { ...people.anthony, time: '10:02' },
    { ...people.daniela, time: '10:05' },
  ],
}

export const cancelButton = (
  <Button size="xs" variant="ghost" icon={<FiX />} aria-label="Cancel upload" />
)

export const toolbar = (
  <>
    <Button size="xs" variant="ghost" icon={<FiSmile />} aria-label="React" />
    <Button
      size="xs"
      variant="ghost"
      icon={<FiCornerUpLeft />}
      aria-label="Reply"
    />
    <Button
      size="xs"
      variant="ghost"
      icon={<FiMoreHorizontal />}
      aria-label="More actions"
    />
  </>
)

export const photos = [
  { src: urlOf(TeamImage), alt: 'Team sharing ideas' },
  { src: urlOf(Collaboration), alt: 'Collaboration at the desk' },
  { src: urlOf(CatchUp), alt: 'Catch up outside' },
  { src: urlOf(Regrouping), alt: 'Regrouping after lunch' },
  { src: urlOf(Dedicated), alt: 'Focused work' },
  { src: urlOf(Agile), alt: 'Sticky notes on the wall' },
]
