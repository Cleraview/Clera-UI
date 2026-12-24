'use client'

import { forwardRef, useEffect, useId, useMemo } from 'react'
import { FiChevronRight } from 'react-icons/fi'
import { cn } from '@/utils/tailwind/tailwind'
import { useControllableState } from '@/hooks/utilities/use-controllable-state'
import { styles } from './styles'
import { findTrail, normalizeHref } from './utils'

export interface TreeNavItem {
  id: string
  label: React.ReactNode
  href?: string
  badge?: React.ReactNode
  disabled?: boolean
  children?: TreeNavItem[]
}

export interface TreeNavSection {
  id: string
  label?: string
  href?: string
  collapsible?: boolean
  items: TreeNavItem[]
}

export interface TreeNavLinkProps {
  href: string
  className: string
  children: React.ReactNode
  'aria-current'?: 'page'
  onClick?: () => void
}

export interface TreeNavProps extends Omit<
  React.HTMLAttributes<HTMLElement>,
  'children'
> {
  sections: TreeNavSection[]
  currentHref?: string
  expanded?: string[]
  defaultExpanded?: string[]
  onExpandedChange?: (expanded: string[]) => void
  disabledHint?: string
  renderLink?: (item: TreeNavItem, props: TreeNavLinkProps) => React.ReactNode
}

const INDENT = 12
const BASE_PADDING = 4
const TOGGLE_CENTER = 12

const guideStyle = (depth: number) =>
  ({
    '--tree-guide': `${BASE_PADDING + depth * INDENT + TOGGLE_CENTER}px`,
  }) as React.CSSProperties

const defaultLink = (_item: TreeNavItem, props: TreeNavLinkProps) => (
  <a {...props} />
)

const isCurrent = (href: string | undefined, current: string | undefined) =>
  Boolean(href && current) && normalizeHref(href!) === normalizeHref(current!)

const labelText = (label: React.ReactNode) =>
  typeof label === 'string' || typeof label === 'number' ? String(label) : ''

interface ItemContext {
  current?: string
  open: Set<string>
  toggle: (id: string) => void
  expand: (id: string) => void
  renderLink: NonNullable<TreeNavProps['renderLink']>
  disabledHint: string
  baseId: string
}

const TreeNavRow: React.FC<{
  item: TreeNavItem
  depth: number
  context: ItemContext
}> = ({ item, depth, context }) => {
  const { current, open, toggle, expand, renderLink, disabledHint, baseId } =
    context
  const hasChildren = Boolean(item.children?.length)
  const expanded = hasChildren && open.has(item.id)
  const active = isCurrent(item.href, current)
  const listId = `${baseId}-${item.id}`
  const name = labelText(item.label)

  const content = (
    <>
      <span className={styles.label}>{item.label}</span>
      {item.badge && <span className={styles.badge}>{item.badge}</span>}
    </>
  )

  const hint = item.disabled ? (
    <span className="sr-only">{` (${disabledHint})`}</span>
  ) : null
  const chevron = (
    <FiChevronRight
      aria-hidden
      className={cn(styles.toggleIcon, expanded && 'rotate-90')}
    />
  )
  const linked = Boolean(item.href && !item.disabled)

  const row = (() => {
    if (hasChildren && !linked)
      return (
        <button
          type="button"
          className={styles.branchButton({ disabled: Boolean(item.disabled) })}
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => toggle(item.id)}
        >
          <span aria-hidden className={styles.toggleSlot}>
            {chevron}
          </span>
          {content}
          {hint}
        </button>
      )

    const toggleButton = hasChildren ? (
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={expanded}
        aria-controls={listId}
        aria-label={`${expanded ? 'Hide' : 'Show'} ${name} pages`}
        onClick={() => toggle(item.id)}
      >
        {chevron}
      </button>
    ) : (
      <span aria-hidden className={styles.spacer} />
    )

    const body = linked ? (
      renderLink(item, {
        href: item.href!,
        className: styles.link,
        'aria-current': active ? 'page' : undefined,
        onClick: hasChildren ? () => expand(item.id) : undefined,
        children: content,
      })
    ) : (
      <span className={styles.disabled}>
        {content}
        {hint}
      </span>
    )

    return (
      <>
        {toggleButton}
        {body}
      </>
    )
  })()

  return (
    <li>
      <div
        className={styles.row({ active })}
        style={{ paddingInlineStart: BASE_PADDING + depth * INDENT }}
      >
        {row}
      </div>
      {hasChildren && (
        <ul
          id={listId}
          hidden={!expanded}
          className={cn(styles.list, styles.branch)}
          style={guideStyle(depth)}
        >
          {item.children!.map(child => (
            <TreeNavRow
              key={child.id}
              item={child}
              depth={depth + 1}
              context={context}
            />
          ))}
        </ul>
      )}
    </li>
  )
}

const SectionHeading: React.FC<{
  section: TreeNavSection
  open: boolean
  listId: string
  context: ItemContext
}> = ({ section, open, listId, context }) => {
  const { current, toggle, expand, renderLink } = context
  const active = isCurrent(section.href, current)
  const label = section.label!

  const link = section.href
    ? renderLink(
        { id: section.id, label, href: section.href },
        {
          href: section.href,
          className: section.collapsible ? styles.link : styles.sectionLink,
          'aria-current': active ? 'page' : undefined,
          onClick: section.collapsible ? () => expand(section.id) : undefined,
          children: <span className={styles.label}>{label}</span>,
        }
      )
    : null

  if (!section.collapsible)
    return link ? (
      <h2
        className={cn(styles.sectionHeading, styles.sectionLinkRow({ active }))}
      >
        {link}
      </h2>
    ) : (
      <h2 className={cn(styles.sectionHeading, styles.sectionLabel)}>
        {label}
      </h2>
    )

  const chevron = (
    <FiChevronRight
      aria-hidden
      className={cn(styles.toggleIcon, open && 'rotate-90')}
    />
  )

  return (
    <h2
      className={cn(styles.sectionHeading, styles.sectionRow({ active }))}
      style={{ paddingInlineStart: BASE_PADDING }}
    >
      {link ? (
        <>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls={listId}
            aria-label={`${open ? 'Hide' : 'Show'} ${label} pages`}
            onClick={() => toggle(section.id)}
          >
            {chevron}
          </button>
          {link}
        </>
      ) : (
        <button
          type="button"
          className={styles.branchButton({ disabled: false })}
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => toggle(section.id)}
        >
          <span aria-hidden className={styles.toggleSlot}>
            {chevron}
          </span>
          <span className={styles.label}>{label}</span>
        </button>
      )}
    </h2>
  )
}

export const TreeNav = forwardRef<HTMLElement, TreeNavProps>(
  (
    {
      sections,
      currentHref,
      expanded: expandedProp,
      defaultExpanded,
      onExpandedChange,
      disabledHint = 'coming soon',
      renderLink = defaultLink,
      className,
      'aria-label': ariaLabel = 'Pages',
      ...props
    },
    ref
  ) => {
    const baseId = useId()
    const allItems = useMemo(
      () => sections.flatMap(section => section.items),
      [sections]
    )
    const trail = useMemo(
      () => findTrail(allItems, currentHref),
      [allItems, currentHref]
    )
    const activeSection = useMemo(
      () =>
        sections.find(
          section =>
            isCurrent(section.href, currentHref) ||
            findTrail(section.items, currentHref).length
        )?.id,
      [sections, currentHref]
    )

    const [expanded, setExpanded] = useControllableState<string[]>({
      value: expandedProp,
      defaultValue: defaultExpanded ?? [
        ...sections.map(section => section.id),
        ...trail.slice(0, -1),
      ],
      onChange: onExpandedChange,
    })

    useEffect(() => {
      const needed = [
        ...(activeSection ? [activeSection] : []),
        ...trail.slice(0, -1),
      ]
      setExpanded(previous =>
        needed.every(id => previous.includes(id))
          ? previous
          : [...new Set([...previous, ...needed])]
      )
    }, [trail, activeSection, setExpanded])

    const open = useMemo(() => new Set(expanded), [expanded])
    const toggle = (id: string) =>
      setExpanded(previous =>
        previous.includes(id)
          ? previous.filter(entry => entry !== id)
          : [...previous, id]
      )

    const expand = (id: string) =>
      setExpanded(previous =>
        previous.includes(id) ? previous : [...previous, id]
      )

    const context: ItemContext = {
      current: currentHref,
      open,
      toggle,
      expand,
      renderLink,
      disabledHint,
      baseId,
    }

    return (
      <nav
        ref={ref}
        aria-label={ariaLabel}
        className={cn(styles.root, className)}
        {...props}
      >
        {sections.map(section => {
          const sectionOpen = !section.collapsible || open.has(section.id)
          const listId = `${baseId}-section-${section.id}`
          return (
            <div key={section.id} className={styles.section}>
              {section.label && (
                <SectionHeading
                  section={section}
                  open={sectionOpen}
                  listId={listId}
                  context={context}
                />
              )}
              <ul
                id={listId}
                hidden={!sectionOpen}
                className={cn(
                  styles.list,
                  section.label && section.collapsible && styles.branch
                )}
                style={
                  section.label && section.collapsible
                    ? guideStyle(0)
                    : undefined
                }
              >
                {section.items.map(item => (
                  <TreeNavRow
                    key={item.id}
                    item={item}
                    depth={section.label && section.collapsible ? 1 : 0}
                    context={context}
                  />
                ))}
              </ul>
            </div>
          )
        })}
      </nav>
    )
  }
)

TreeNav.displayName = 'TreeNav'
