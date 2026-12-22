'use client'

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import {
  RiArrowDownSLine,
  RiArrowUpSLine,
  RiCheckLine,
  RiFileCopyLine,
} from 'react-icons/ri'
import { cn } from '@/utils/tailwind/tailwind'
import { dedent } from '@/utils/dedent'
import { useControllableState } from '@/hooks/utilities/use-controllable-state'
import { useIsomorphicLayoutEffect } from '@/hooks/utilities/use-isomorphic-layout-effect'
import { languageLabel, prismLanguage } from './languages'
import { styles, tokenTones, toneOf } from './styles'
import { tokenize } from './tokenize'

export interface CodeBlockItem {
  code: string
  label?: string
  value?: string
  language?: string
  icon?: ReactNode
  filename?: string
}

export type CodeBlockSlot =
  | 'root'
  | 'header'
  | 'title'
  | 'tabs'
  | 'tab'
  | 'copy'
  | 'body'
  | 'pre'
  | 'line'
  | 'lineNumber'
  | 'toggle'

export type CodeBlockClassNames = Partial<Record<CodeBlockSlot, string>>

export interface CodeBlockProps {
  code?: string
  language?: string
  items?: CodeBlockItem[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  title?: ReactNode
  icon?: ReactNode
  lineNumbers?: boolean
  startLineNumber?: number
  highlightLines?: number[]
  wrap?: boolean
  dedent?: boolean
  copyable?: boolean
  copyLabel?: string
  copiedLabel?: string
  onCopy?: (code: string, value: string) => void
  collapsible?: boolean
  collapsedHeight?: number
  expandLabel?: string
  collapseLabel?: string
  tabsLabel?: string
  className?: string
  classNames?: CodeBlockClassNames
}

interface ResolvedItem extends CodeBlockItem {
  value: string
  label: string
  language: string
  source: string
}

const COPY_RESET_MS = 2000
const COLLAPSE_TOLERANCE = 48

const resolveItems = (
  items: CodeBlockItem[] | undefined,
  code: string | undefined,
  language: string,
  shouldDedent: boolean
): ResolvedItem[] => {
  const list = items?.length ? items : [{ code: code ?? '', language }]
  return list.map((item, index) => {
    const lang = item.language ?? language
    return {
      ...item,
      value: item.value ?? item.label ?? String(index),
      label: item.label ?? languageLabel(lang),
      language: lang,
      source: shouldDedent ? dedent(item.code) : item.code,
    }
  })
}

const copyWithSelection = (text: string) => {
  if (typeof document === 'undefined' || !document.execCommand) return false
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  try {
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    area.remove()
  }
}

const writeClipboard = async (text: string) => {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      return copyWithSelection(text)
    }
  }
  return copyWithSelection(text)
}

export const CodeBlock = ({
  code,
  language = 'tsx',
  items,
  value: valueProp,
  defaultValue,
  onValueChange,
  title,
  icon,
  lineNumbers = true,
  startLineNumber = 1,
  highlightLines,
  wrap = false,
  dedent: shouldDedent = true,
  copyable = true,
  copyLabel = 'Copy code',
  copiedLabel = 'Copied!',
  onCopy,
  collapsible = false,
  collapsedHeight = 230,
  expandLabel = 'Show more',
  collapseLabel = 'Show less',
  tabsLabel = 'Code examples',
  className,
  classNames = {},
}: CodeBlockProps) => {
  const id = useId()
  const resolved = useMemo(
    () => resolveItems(items, code, language, shouldDedent),
    [items, code, language, shouldDedent]
  )
  const [selected, setSelected] = useControllableState({
    value: valueProp,
    defaultValue: defaultValue ?? resolved[0]?.value ?? '',
    onChange: onValueChange,
  })
  const activeIndex = Math.max(
    resolved.findIndex(item => item.value === selected),
    0
  )
  const active = resolved[activeIndex]
  const hasTabs = resolved.length > 1

  const [copied, setCopied] = useState(false)
  const copyTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(copyTimer.current), [])

  const [expanded, setExpanded] = useState(false)
  const [overflowing, setOverflowing] = useState(false)
  const contentRef = useRef<HTMLDivElement>(null)

  useIsomorphicLayoutEffect(() => {
    const content = contentRef.current
    if (!collapsible || !content) return
    const measure = () =>
      setOverflowing(
        content.scrollHeight > collapsedHeight + COLLAPSE_TOLERANCE
      )
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measure)
    observer.observe(content)
    return () => observer.disconnect()
  }, [collapsible, collapsedHeight, active?.source])

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const tokens = useMemo(
    () =>
      active ? tokenize(active.source, prismLanguage(active.language)) : [],
    [active]
  )
  const highlighted = useMemo(() => new Set(highlightLines), [highlightLines])

  if (!active) return null

  const tabId = (index: number) => `${id}-tab-${index}`
  const panelId = `${id}-panel`
  const collapsed = collapsible && overflowing && !expanded

  const handleCopy = async () => {
    const ok = await writeClipboard(active.source)
    if (!ok) return
    onCopy?.(active.source, active.value)
    setCopied(true)
    clearTimeout(copyTimer.current)
    copyTimer.current = setTimeout(() => setCopied(false), COPY_RESET_MS)
  }

  const selectTab = (index: number) => {
    const item = resolved[index]
    if (!item) return
    setSelected(item.value)
    tabRefs.current[index]?.focus()
  }

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = resolved.length - 1
    const rtl =
      getComputedStyle(event.currentTarget).direction === 'rtl' ? -1 : 1
    const moves: Record<string, number> = {
      ArrowRight: activeIndex + rtl,
      ArrowLeft: activeIndex - rtl,
      Home: 0,
      End: last,
    }
    if (!(event.key in moves)) return
    event.preventDefault()
    const next = moves[event.key]
    selectTab(next < 0 ? last : next > last ? 0 : next)
  }

  const heading = title ?? active.filename ?? (hasTabs ? null : active.label)
  const lineCount = active.source.split('\n').length
  const digits = String(startLineNumber + lineCount - 1).length

  return (
    <div
      data-code-block=""
      className={cn(styles.root, className, classNames.root)}
    >
      <div className={cn(styles.header, classNames.header)}>
        <div className={styles.start}>
          {icon && (
            <span aria-hidden="true" className={styles.icon}>
              {icon}
            </span>
          )}
          {hasTabs ? (
            <div
              role="tablist"
              aria-label={tabsLabel}
              className={cn(styles.tabs, classNames.tabs)}
              onKeyDown={handleTabKeyDown}
            >
              {resolved.map((item, index) => {
                const isActive = index === activeIndex
                return (
                  <button
                    key={item.value}
                    ref={node => {
                      tabRefs.current[index] = node
                    }}
                    id={tabId(index)}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={panelId}
                    tabIndex={isActive ? 0 : -1}
                    data-state={isActive ? 'active' : 'inactive'}
                    className={cn(
                      styles.tab({ active: isActive }),
                      classNames.tab
                    )}
                    onClick={() => setSelected(item.value)}
                  >
                    {item.icon && (
                      <span aria-hidden="true" className={styles.tabIcon}>
                        {item.icon}
                      </span>
                    )}
                    {item.label}
                  </button>
                )
              })}
            </div>
          ) : (
            heading && (
              <span className={cn(styles.title, classNames.title)}>
                {heading}
              </span>
            )
          )}
          {hasTabs && heading && (
            <span className={cn(styles.title, classNames.title)}>
              {heading}
            </span>
          )}
        </div>

        {copyable && (
          <button
            type="button"
            data-copied={copied || undefined}
            className={cn(styles.copy, classNames.copy)}
            onClick={handleCopy}
          >
            {copied ? copiedLabel : copyLabel}
            {copied ? (
              <RiCheckLine
                aria-hidden="true"
                className={styles.copyIcon({ copied: true })}
              />
            ) : (
              <RiFileCopyLine
                aria-hidden="true"
                className={styles.copyIcon({ copied: false })}
              />
            )}
          </button>
        )}
        <span role="status" className="sr-only">
          {copied ? copiedLabel : ''}
        </span>
      </div>

      <div
        className={cn(styles.body({ collapsed }), classNames.body)}
        style={collapsed ? { maxHeight: collapsedHeight } : undefined}
      >
        <div ref={contentRef}>
          <pre
            id={panelId}
            role={hasTabs ? 'tabpanel' : undefined}
            aria-labelledby={hasTabs ? tabId(activeIndex) : undefined}
            tabIndex={0}
            data-language={active.language}
            className={cn(styles.pre({ wrap }), classNames.pre)}
          >
            <code className={styles.code}>
              {tokens.map((line, lineIndex) => {
                const number = startLineNumber + lineIndex
                const isHighlighted = highlighted.has(number)
                return (
                  <span
                    key={lineIndex}
                    data-highlighted={isHighlighted || undefined}
                    className={cn(
                      styles.line({ highlighted: isHighlighted, wrap }),
                      classNames.line
                    )}
                  >
                    {lineNumbers && (
                      <span
                        aria-hidden="true"
                        className={cn(styles.lineNumber, classNames.lineNumber)}
                        style={{ minWidth: `${digits}ch` }}
                      >
                        {number}
                      </span>
                    )}
                    <span className={styles.lineContent}>
                      {line.every(token => token.empty || !token.content)
                        ? ' '
                        : line.map((token, tokenIndex) => (
                            <span
                              key={tokenIndex}
                              className={tokenTones[toneOf(token.types)]}
                            >
                              {token.content}
                            </span>
                          ))}
                    </span>
                  </span>
                )
              })}
            </code>
          </pre>
        </div>
        {collapsed && <div aria-hidden="true" className={styles.fade} />}
      </div>

      {collapsible && overflowing && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={panelId}
          className={cn(styles.toggle, classNames.toggle)}
          onClick={() => setExpanded(current => !current)}
        >
          {expanded ? collapseLabel : expandLabel}
          {expanded ? (
            <RiArrowUpSLine aria-hidden="true" className="size-4" />
          ) : (
            <RiArrowDownSLine aria-hidden="true" className="size-4" />
          )}
        </button>
      )}
    </div>
  )
}
