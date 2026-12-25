import React from 'react'
import type { IconType } from 'react-icons'
import {
  RiBookOpenLine,
  RiErrorWarningLine,
  RiFlaskLine,
  RiForbidLine,
  RiInformationLine,
  RiLightbulbLine,
  RiMegaphoneLine,
  RiRefreshLine,
  RiRocketLine,
  RiSparklingLine,
  RiTestTubeLine,
} from 'react-icons/ri'
import type { NoticeIconName, ResolvedNotice } from './notices'

export const NOTICE_ICONS: Record<NoticeIconName, IconType> = {
  info: RiInformationLine,
  tip: RiLightbulbLine,
  warning: RiErrorWarningLine,
  danger: RiForbidLine,
  new: RiSparklingLine,
  updated: RiRefreshLine,
  beta: RiTestTubeLine,
  experimental: RiFlaskLine,
  deprecated: RiForbidLine,
  rocket: RiRocketLine,
  megaphone: RiMegaphoneLine,
  book: RiBookOpenLine,
}

const isIconName = (icon: unknown): icon is NoticeIconName =>
  typeof icon === 'string' && icon in NOTICE_ICONS

export const renderNoticeIcon = (
  icon: ResolvedNotice['icon'],
  className?: string
): React.ReactNode => {
  if (icon === false || icon === null || icon === undefined) return undefined
  if (isIconName(icon)) {
    const Icon = NOTICE_ICONS[icon]
    return <Icon className={className} aria-hidden />
  }
  return icon
}
