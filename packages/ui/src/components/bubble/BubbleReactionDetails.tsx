'use client'

import { Avatar } from '@/components/avatar'
import { Popover } from '@/components/popover'
import {
  countOf,
  formatReactionCount,
  iconOf,
  nameOf,
  reactionKey,
  type BubbleReaction,
  type IndexedReaction,
} from './reactionUtils'
import { styles } from './styles'

export interface BubbleReactionDetailsProps {
  trigger: React.ReactElement
  items: IndexedReaction[]
  title: string
  side: 'start' | 'end'
  othersLabel: (count: number) => string
  onReactionClick?: (reaction: BubbleReaction, index: number) => void
}

const ReactionHead = ({
  reaction,
  index,
  onReactionClick,
}: IndexedReaction & {
  onReactionClick?: (reaction: BubbleReaction, index: number) => void
}) => {
  const selected = Boolean(reaction.selected)
  const content = (
    <>
      <span aria-hidden="true" className={styles.detailsEmoji}>
        {iconOf(reaction)}
      </span>
      <span className={styles.detailsName}>{nameOf(reaction)}</span>
      <span className={styles.detailsCount}>
        {formatReactionCount(countOf(reaction))}
      </span>
    </>
  )
  return onReactionClick ? (
    <button
      type="button"
      aria-pressed={selected}
      className={styles.detailsHead({ selected, interactive: true })}
      onClick={() => onReactionClick(reaction, index)}
    >
      {content}
    </button>
  ) : (
    <div className={styles.detailsHead({ selected, interactive: false })}>
      {content}
    </div>
  )
}

export const BubbleReactionDetails = ({
  trigger,
  items,
  title,
  side,
  othersLabel,
  onReactionClick,
}: BubbleReactionDetailsProps) => (
  <Popover
    trigger={trigger}
    title={title}
    side="bottom"
    align={side === 'end' ? 'end' : 'start'}
    data-testid="bubble-reaction-details"
    className={styles.details}
  >
    <ul className={styles.detailsList}>
      {items.map(({ reaction, index }) => {
        const users = reaction.users ?? []
        const others = users.length > 0 ? countOf(reaction) - users.length : 0
        return (
          <li
            key={reactionKey(reaction, index)}
            className={styles.detailsGroup}
          >
            <ReactionHead
              reaction={reaction}
              index={index}
              onReactionClick={onReactionClick}
            />
            {users.length > 0 && (
              <ul aria-label={nameOf(reaction)} className={styles.detailsUsers}>
                {users.map((user, userIndex) => (
                  <li
                    key={user.id ?? `${user.name}-${userIndex}`}
                    className={styles.detailsUser}
                  >
                    <Avatar
                      aria-hidden="true"
                      size="xs"
                      src={user.avatar}
                      name={user.name}
                    />
                    <span className={styles.detailsUserName}>{user.name}</span>
                    {user.time && (
                      <span className={styles.detailsTime}>{user.time}</span>
                    )}
                  </li>
                ))}
                {others > 0 && (
                  <li className={styles.detailsOthers}>
                    {othersLabel(others)}
                  </li>
                )}
              </ul>
            )}
          </li>
        )
      })}
    </ul>
  </Popover>
)
