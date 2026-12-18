import React from 'react'
import {
  DOC_STATUSES,
  statusFromTags,
  type DocStatusTone,
} from '@clera/docs/status'

const TONE_ACCENT: Record<DocStatusTone, string> = {
  primary: 'violet',
  info: 'blue',
  warning: 'orange',
  light: 'gray',
  destructive: 'red',
}

export type SidebarItemProps = {
  tags: string[]
  type: string
  name: string
  children: string[]
  storiesImports: string[]
  id?: string
  parent?: string
  depth?: number
}

/**
 * Tags rows manager.css hides: the Charts Overview landing page, and a
 * group's own docs entry, which the group row opens instead (see
 * addons/group-docs). Anchoring to a class we emit here beats guessing
 * Storybook's `data-*` attributes.
 */
const labelClass = (id?: string, parent?: string) => {
  if (parent === 'charts' && id?.startsWith('charts-overview'))
    return 'clera-charts-overview'
  if (parent && id === `${parent}--docs`) return 'clera-group-docs'
  return undefined
}

const DISPLAY_NAMES: Record<string, string> = {
  'Hooks Index': 'Hooks',
}

const displayName = (name: string, type: string, parent?: string) => {
  if (type === 'root') return name
  return (!parent && DISPLAY_NAMES[name]) || name
}

const BADGE_TYPES = new Set(['docs', 'component', 'group'])

const SidebarItem = ({ tags, name, type, id, parent, depth }: SidebarItemProps) => {
  const className = labelClass(id, parent)
  const label = displayName(name, type, parent)
  const status = BADGE_TYPES.has(type) ? statusFromTags(tags) : undefined

  if (!status)
    return (
      <span className={className} data-sidebar-depth={depth}>
        {label}
      </span>
    )

  const { label: badge, tone } = DOC_STATUSES[status]

  return (
    <span
      className={['clera-sidebar-label', className].filter(Boolean).join(' ')}
      data-sidebar-depth={depth}
    >
      <span className="clera-sidebar-label-text">{label}</span>
      <span
        className="clera-status-badge"
        data-accent={TONE_ACCENT[tone]}
        title={`${badge} status`}
      >
        {badge}
      </span>
    </span>
  )
}

export const renderSidebarItem = (props: SidebarItemProps) => <SidebarItem {...props} />