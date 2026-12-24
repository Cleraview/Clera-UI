import { isValidElement } from 'react'
import { styles } from './styles'

export const renderBadge = (badge: React.ReactNode) => {
  if (badge == null || badge === false || badge === '') return null
  return isValidElement(badge) ? (
    <span className={styles.badgeSlot}>{badge}</span>
  ) : (
    <span className={styles.badge}>{badge}</span>
  )
}
