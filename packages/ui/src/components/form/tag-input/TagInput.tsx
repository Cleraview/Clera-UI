'use client'

import {
  forwardRef,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ClipboardEvent,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react'
import * as Popover from '@radix-ui/react-popover'
import { FiX } from 'react-icons/fi'
import type { FieldSize } from '@/components/_core/field-config'
import { cn } from '@/utils/tailwind'
import {
  fieldset as fieldsetClass,
  labelClass,
  legendClass,
  root as rootClass,
} from '../styles'
import { styles } from './styles'

export type TagInputOption = {
  value: string
  label: string
  disabled?: boolean
}

export type TagInputProps = {
  id?: string
  name?: string
  label: string
  hideLabel?: boolean
  value?: string[]
  defaultValue?: string[]
  onChange?: (tags: string[]) => void
  onBlur?: () => void
  options?: TagInputOption[]
  allowCustom?: boolean
  placeholder?: string
  maxTags?: number
  separators?: string[]
  allowDuplicates?: boolean
  validate?: (tag: string) => true | string
  emptyMessage?: string
  inputSize?: FieldSize
  fullWidth?: boolean
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  hasError?: boolean
  className?: string
}

const DEFAULT_SEPARATORS = ['Enter', ',']

const toTags = (value: unknown): string[] =>
  Array.isArray(value) ? value.map(String) : []

const escapeRegExp = (text: string) =>
  text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export const TagInput = forwardRef<HTMLInputElement, TagInputProps>(
  (
    {
      id: idProp,
      name,
      label,
      hideLabel = false,
      value,
      defaultValue,
      onChange,
      onBlur,
      options,
      allowCustom,
      placeholder,
      maxTags,
      separators = DEFAULT_SEPARATORS,
      allowDuplicates = false,
      validate,
      emptyMessage = 'No matching options',
      inputSize = 'md',
      fullWidth,
      disabled,
      readOnly,
      required,
      hasError,
      className,
    },
    ref
  ) => {
    const autoId = useId()
    const inputId = idProp ?? autoId
    const messageId = `${inputId}-message`
    const listId = `${inputId}-list`
    const isControlled = value !== undefined
    const [internal, setInternal] = useState<string[]>(() =>
      toTags(defaultValue)
    )
    const tags = isControlled ? toTags(value) : internal
    const [draft, setDraft] = useState('')
    const [focused, setFocused] = useState(false)
    const [open, setOpen] = useState(false)
    const [highlighted, setHighlighted] = useState<number | null>(null)
    const [message, setMessage] = useState<string | null>(null)
    const [activeIndex, setActiveIndex] = useState(0)
    const [announcement, setAnnouncement] = useState('')
    const inputRef = useRef<HTMLInputElement | null>(null)
    const fieldRef = useRef<HTMLDivElement | null>(null)

    const listed = Boolean(options)
    const custom = allowCustom ?? !listed
    const locked = Boolean(disabled || readOnly)
    const full = maxTags !== undefined && tags.length >= maxTags
    const charSeparators = separators.filter(key => key.length === 1)

    const labels = useMemo(
      () =>
        new Map((options ?? []).map(option => [option.value, option.label])),
      [options]
    )
    const labelOf = (tag: string) => labels.get(tag) ?? tag

    const suggestions = useMemo(() => {
      if (!options) return []
      const query = draft.trim().toLowerCase()
      return options.filter(
        option =>
          (allowDuplicates || !tags.includes(option.value)) &&
          (!query || option.label.toLowerCase().includes(query))
      )
    }, [options, draft, tags, allowDuplicates])

    const optionId = (index: number) => `${listId}-${index}`

    useEffect(() => {
      setActiveIndex(0)
    }, [draft, tags.length])

    useEffect(() => {
      if (!open) return
      document
        .getElementById(optionId(activeIndex))
        ?.scrollIntoView?.({ block: 'nearest' })
    })

    const moveActive = (step: 1 | -1) => {
      const count = suggestions.length
      if (!count) return
      let next = activeIndex
      for (let i = 0; i < count; i++) {
        next = (next + step + count) % count
        if (!suggestions[next]?.disabled) break
      }
      setActiveIndex(next)
    }

    const showList = listed && open && focused && !locked && !full

    const commit = (next: string[], spoken: string) => {
      if (!isControlled) setInternal(next)
      onChange?.(next)
      setAnnouncement(spoken)
    }

    const accept = (raw: string, current: string[]) => {
      const tag = raw.trim()
      if (!tag) return { ok: false as const }
      if (maxTags !== undefined && current.length >= maxTags)
        return { ok: false as const, reason: `Up to ${maxTags} tags` }
      if (!allowDuplicates && current.includes(tag))
        return {
          ok: false as const,
          reason: `${labelOf(tag)} is already added`,
        }
      if (listed && !custom && !labels.has(tag))
        return { ok: false as const, reason: 'Pick a value from the list' }
      const result = validate?.(tag) ?? true
      if (result !== true) return { ok: false as const, reason: result }
      return { ok: true as const, tag }
    }

    const addMany = (raws: string[]) => {
      let next = tags
      let reason: string | undefined
      const added: string[] = []
      for (const raw of raws) {
        const outcome = accept(raw, next)
        if (outcome.ok) {
          next = [...next, outcome.tag]
          added.push(labelOf(outcome.tag))
        } else if (outcome.reason) {
          reason = outcome.reason
        }
      }
      setMessage(reason ?? null)
      if (added.length) commit(next, `Added ${added.join(', ')}`)
      return added.length > 0 && !reason
    }

    const removeAt = (index: number) => {
      const tag = tags[index]
      if (tag === undefined) return
      commit(
        tags.filter((_, i) => i !== index),
        `Removed ${labelOf(tag)}`
      )
      setHighlighted(null)
      setMessage(null)
      inputRef.current?.focus()
    }

    const addDraft = () => {
      if (!draft.trim()) return
      if (addMany([draft])) setDraft('')
    }

    const pick = (optionValue: string) => {
      if (addMany([optionValue])) setDraft('')
    }

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
      if (locked) return
      const key = event.key

      if (key === 'Backspace' && draft === '' && tags.length) {
        event.preventDefault()
        const last = tags.length - 1
        if (highlighted === last) removeAt(last)
        else setHighlighted(last)
        return
      }
      setHighlighted(null)

      if (key === 'Escape') {
        setOpen(false)
        return
      }

      if (listed && (key === 'ArrowDown' || key === 'ArrowUp')) {
        event.preventDefault()
        if (!open) setOpen(true)
        else moveActive(key === 'ArrowDown' ? 1 : -1)
        return
      }

      const activeOption = showList ? suggestions[activeIndex] : undefined
      if (key === 'Enter' && activeOption && !activeOption.disabled) {
        event.preventDefault()
        pick(activeOption.value)
        return
      }

      if (!separators.includes(key)) return
      if (key !== 'Enter' && !draft.trim()) return
      event.preventDefault()
      addDraft()
    }

    const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
      if (locked) return
      const text = event.clipboardData.getData('text')
      const splitters = [...charSeparators, '\n', '\t']
      if (!splitters.some(splitter => text.includes(splitter))) return
      event.preventDefault()
      const pattern = new RegExp(splitters.map(escapeRegExp).join('|'))
      const parts = text.split(pattern).filter(part => part.trim())
      addMany(parts)
    }

    const handleFieldMouseDown = (event: MouseEvent<HTMLDivElement>) => {
      if (locked) return
      if (event.target === inputRef.current) {
        if (listed) setOpen(true)
        return
      }
      if ((event.target as HTMLElement).closest('button')) return
      event.preventDefault()
      inputRef.current?.focus()
      if (listed) setOpen(true)
    }

    const handleBlur = () => {
      setFocused(false)
      setHighlighted(null)
      setOpen(false)
      if (custom && draft.trim()) addDraft()
      onBlur?.()
    }

    const filled = tags.length > 0 || draft.length > 0
    const state = hasError ? 'error' : focused ? 'focused' : 'default'
    const active = focused || filled || Boolean(readOnly) || Boolean(disabled)
    const displayLabel = (
      <>
        {label}
        {required && !readOnly && !disabled && <span aria-hidden>*</span>}
      </>
    )

    const setRefs = (node: HTMLInputElement | null) => {
      inputRef.current = node
      if (typeof ref === 'function') ref(node)
      else if (ref) ref.current = node
    }

    const inputProps = {
      id: inputId,
      name,
      ref: setRefs,
      value: draft,
      disabled,
      readOnly: readOnly || full,
      required: required && tags.length === 0,
      placeholder: full ? undefined : placeholder,
      autoComplete: 'off',
      'aria-invalid': hasError || Boolean(message) || undefined,
      'aria-describedby': message ? messageId : undefined,
      className: styles.input(inputSize, hasError, focused || hideLabel),
      onKeyDown: handleKeyDown,
      onPaste: handlePaste,
      onFocus: () => {
        setFocused(true)
        if (listed && !locked) setOpen(true)
      },
      onBlur: handleBlur,
    }

    const tagList = (
      <ul role="list" aria-label={`${label} tags`} className={styles.tagList}>
        {tags.map((tag, index) => (
          <li
            key={`${tag}-${index}`}
            className={cn(
              styles.tag(inputSize, highlighted === index, disabled),
              locked && styles.tagStatic
            )}
          >
            <span className={styles.tagLabel}>{labelOf(tag)}</span>
            {!locked && (
              <button
                type="button"
                tabIndex={-1}
                aria-label={`Remove ${labelOf(tag)}`}
                className={styles.remove(inputSize)}
                onClick={() => removeAt(index)}
              >
                <FiX aria-hidden className={styles.removeIcon} />
              </button>
            )}
          </li>
        ))}
      </ul>
    )

    const outline = (
      <fieldset aria-hidden className={fieldsetClass(state, active, inputSize)}>
        {hideLabel ? null : (
          <legend className={legendClass(inputSize, active)}>
            {displayLabel}
          </legend>
        )}
      </fieldset>
    )

    const labelNode = (
      <label
        htmlFor={inputId}
        className={
          hideLabel
            ? 'sr-only'
            : labelClass({
                focused,
                filled,
                readOnly,
                disabled,
                inputSize,
                state,
              })
        }
      >
        {displayLabel}
      </label>
    )

    const field = (input: ReactNode) => (
      <div
        ref={fieldRef}
        data-testid="tag-input-field"
        className={styles.field(inputSize, disabled, readOnly)}
        onMouseDown={handleFieldMouseDown}
      >
        {labelNode}
        {tagList}
        {input}
        {outline}
      </div>
    )

    return (
      <div className={cn(rootClass(fullWidth, disabled), className)}>
        {listed ? (
          <Popover.Root open={showList} onOpenChange={setOpen}>
            <Popover.Anchor asChild>
              {field(
                <input
                  {...inputProps}
                  role="combobox"
                  aria-autocomplete="list"
                  aria-expanded={showList}
                  aria-controls={showList ? listId : undefined}
                  aria-activedescendant={
                    showList && suggestions[activeIndex]
                      ? optionId(activeIndex)
                      : undefined
                  }
                  onChange={event => {
                    setDraft(event.target.value)
                    setMessage(null)
                    if (!locked) setOpen(true)
                  }}
                />
              )}
            </Popover.Anchor>
            <Popover.Portal>
              <Popover.Content
                sideOffset={4}
                side="bottom"
                align="start"
                className={styles.popoverContent}
                onOpenAutoFocus={event => event.preventDefault()}
                onCloseAutoFocus={event => event.preventDefault()}
                onMouseDown={event => event.preventDefault()}
                onInteractOutside={event => {
                  if (fieldRef.current?.contains(event.target as Node))
                    event.preventDefault()
                }}
              >
                {suggestions.length ? (
                  <ul
                    id={listId}
                    role="listbox"
                    aria-label={`${label} options`}
                    className={styles.list}
                  >
                    {suggestions.map((option, index) => (
                      <li
                        key={option.value}
                        id={optionId(index)}
                        role="option"
                        aria-selected={index === activeIndex}
                        aria-disabled={option.disabled || undefined}
                        data-disabled={option.disabled || undefined}
                        className={styles.option}
                        onMouseMove={() => setActiveIndex(index)}
                        onClick={() => !option.disabled && pick(option.value)}
                      >
                        <span className={styles.optionLabel}>
                          {option.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p id={listId} className={styles.empty}>
                    {custom && draft.trim()
                      ? `Press Enter to add "${draft.trim()}"`
                      : emptyMessage}
                  </p>
                )}
              </Popover.Content>
            </Popover.Portal>
          </Popover.Root>
        ) : (
          field(
            <input
              {...inputProps}
              onChange={event => {
                setDraft(event.target.value)
                setMessage(null)
              }}
            />
          )
        )}
        {message && (
          <p id={messageId} className={styles.message}>
            {message}
          </p>
        )}
        <span aria-live="polite" className={styles.srOnly}>
          {announcement}
        </span>
      </div>
    )
  }
)
TagInput.displayName = 'TagInput'
