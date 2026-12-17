import React from 'react'

type TagTypes = 'status:new' | 'status:beta' | 'status:stable' | 'status:deprecated' | 'status:experimental'
type Badge = {
  [key in TagTypes]: {
    label: string
    style: {
      [key in 'color' | 'backgroundColor' | 'borderColor']: string
    }
  }
}

const badges: Badge  = {
  'status:new': {
    label: 'New',
    style: {
      color: 'var(--text-color-ds-brand)', 
      backgroundColor: 'var(--background-color-ds-brand-subtlest)',
      borderColor: 'var(--border-color-ds-brand)',
    },
  },
  'status:beta': {
    label: 'Beta',
    style: {
      color: 'var(--text-color-ds-warning)', 
      backgroundColor: 'var(--background-color-ds-warning)', 
      borderColor: 'var(--border-color-ds-warning)',
    },
  },
  'status:stable': {
    label: 'Stable',
    style: {
      color: 'var(--text-color-ds-success)', 
      backgroundColor: 'var(--background-color-ds-success)',
      borderColor: 'var(--border-color-ds-success)',
    },
  },
  'status:deprecated': {
    label: 'Deprecated',
    style: {
      color: 'var(--text-color-ds-destructive)', 
      backgroundColor: 'var(--background-color-ds-danger)',
      borderColor: 'var(--border-color-ds-danger)',
    },
  },
  'status:experimental': {
    label: 'Experimental',
    style: {
      color: 'var(--text-color-ds-info)', 
      backgroundColor: 'var(--background-color-ds-info)',
      borderColor: 'var(--border-color-ds-info)',
    },
  },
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

const ROOT_NAMES: Record<string, string> = {
  UI: 'Component',
}

const displayName = (name: string, type: string, parent?: string) => {
  if (type === 'root') return ROOT_NAMES[name] ?? name
  return (!parent && DISPLAY_NAMES[name]) || name
}

const SidebarItem = ({
  tags,
  children,
  name,
  storiesImports,
  type,
  id,
  parent,
  depth,
}: SidebarItemProps) => {
  let statusBadge = null
  const className = labelClass(id, parent)
  const label = displayName(name, type, parent)

  if (tags) {
    for (const tag of tags) {
      if (/^v\d/.test(tag)) {
        statusBadge = badges['status:stable']
        statusBadge['label'] = tag
        break
      }
      
      if (badges[tag as TagTypes]) {
        statusBadge = badges[tag as TagTypes]
        break 
      }
    }
  }
  
  if (
    !statusBadge ||
    (['story', 'group', 'root'].includes(type)) ||
    ((type === 'component' && !children?.length)) ||
    ((type === 'docs') && storiesImports?.length)
  ) {
    // console.log(item, children, (type === 'component' && !children?.length))
    return (
      <span className={className} data-sidebar-depth={depth}>
        {label}
      </span>
    )
  }

  return (
    <div
      className={className}
      data-sidebar-depth={depth}
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        gap: '8px',
      }}
    >
      <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis' }}>
        {label}
      </span>

      <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
        {statusBadge && (
          <span
            style={{
              ...statusBadge.style,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2px 6px',
              marginRight: '6px',
              fontSize: '10px',
              fontWeight: '600',
              lineHeight: '1',
              textTransform: 'uppercase',
              borderRadius: '4px',
              borderWidth: '1px',
              borderStyle: 'solid',
              whiteSpace: 'nowrap',
            }}
          >
            {statusBadge.label}
          </span>
        )}
      </div>
    </div>
  )
}

export const renderSidebarItem = (props: SidebarItemProps) => <SidebarItem {...props} />