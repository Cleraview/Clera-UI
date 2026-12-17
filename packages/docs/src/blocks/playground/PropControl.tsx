import React, { useEffect, useRef, useState } from 'react'
import { Input, RadioGroup, Select, Switch } from '@ui/components/form'
import { cn } from '@ui/utils/tailwind'
import { parseDefault } from '../../utils/playground'
import type {
  PlaygroundArgType,
  PlaygroundControlKind,
} from '../../utils/playground'

export interface PropControlProps {
  name: string
  kind: PlaygroundControlKind
  argType: PlaygroundArgType
  value: unknown
  onChange: (value: unknown) => void
}

export const controlId = (name: string) => `playground-prop-${name}`

const optionsOf = (argType: PlaygroundArgType) =>
  (argType.options ?? []).map(option => {
    const value = String(option)
    return { value, label: argType.labels?.[value] ?? value }
  })

const toJson = (value: unknown) =>
  value === undefined ? '' : JSON.stringify(value, null, 2)

const JsonControl = ({
  name,
  value,
  onChange,
}: Pick<PropControlProps, 'name' | 'value' | 'onChange'>) => {
  const [text, setText] = useState(() => toJson(value))
  const [error, setError] = useState(false)

  useEffect(() => {
    setText(toJson(value))
    setError(false)
  }, [value])

  const commit = () => {
    if (text.trim() === '') {
      setError(false)
      onChange(undefined)
      return
    }
    try {
      onChange(JSON.parse(text))
      setError(false)
    } catch {
      setError(true)
    }
  }

  return (
    <div className="flex flex-col gap-space-xs">
      <textarea
        id={controlId(name)}
        aria-invalid={error || undefined}
        value={text}
        rows={3}
        spellCheck={false}
        onChange={event => setText(event.target.value)}
        onBlur={commit}
        className={cn(
          'w-full resize-y rounded-md border bg-ds-elevation-surface px-space-sm py-space-xs font-mono text-label-sm! text-ds-default outline-none focus:border-ds-selected',
          error ? 'border-ds-danger' : 'border-ds-default'
        )}
      />
      {error && (
        <span role="alert" className="text-label-xs! text-ds-destructive">
          Not valid JSON
        </span>
      )}
    </div>
  )
}

export const DRAFT_DELAY_MS = 150

const toText = (value: unknown) =>
  value === undefined || value === null ? '' : String(value)

const DraftInput = ({
  name,
  type,
  value,
  parse,
  onChange,
}: Pick<PropControlProps, 'name' | 'value' | 'onChange'> & {
  type?: string
  parse: (text: string) => unknown
}) => {
  const external = toText(value)
  const [draft, setDraft] = useState(external)
  const sent = useRef(external)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    if (external === sent.current) return
    sent.current = external
    setDraft(external)
  }, [external])

  useEffect(() => () => clearTimeout(timer.current), [])

  const flush = (text: string) => {
    clearTimeout(timer.current)
    if (text === sent.current) return
    sent.current = text
    onChange(parse(text))
  }

  return (
    <Input
      id={controlId(name)}
      label=""
      inputSize="sm"
      fullWidth
      type={type}
      value={draft}
      onChange={event => {
        const text = event.target.value
        setDraft(text)
        clearTimeout(timer.current)
        timer.current = setTimeout(() => flush(text), DRAFT_DELAY_MS)
      }}
      onBlur={() => flush(draft)}
    />
  )
}

export const PropControl: React.FC<PropControlProps> = ({
  name,
  kind,
  argType,
  onChange,
  value: raw,
}) => {
  const value =
    raw === undefined ? parseDefault(argType.table?.defaultValue?.summary) : raw
  switch (kind) {
    case 'boolean':
      return (
        <Switch
          id={controlId(name)}
          size="sm"
          className="self-start"
          checked={Boolean(value)}
          onChange={onChange}
        />
      )
    case 'select':
      return (
        <Select
          id={controlId(name)}
          label=""
          inputSize="sm"
          fullWidth
          options={optionsOf(argType)}
          value={value === undefined || value === null ? '' : String(value)}
          onChange={onChange}
        />
      )
    case 'radio': {
      const options = optionsOf(argType)
      return (
        <RadioGroup
          aria-label={name}
          name={controlId(name)}
          inputSize="sm"
          layout={options.length > 4 ? 'vertical' : 'horizontal'}
          gap="md"
          className="flex-wrap"
          options={options}
          value={value === undefined ? '' : String(value)}
          onChange={onChange}
        />
      )
    }
    case 'number':
      return (
        <DraftInput
          name={name}
          type="number"
          value={value}
          onChange={onChange}
          parse={text => (text === '' ? undefined : Number(text))}
        />
      )
    case 'color':
      return (
        <div className="flex items-center gap-space-sm">
          <input
            type="color"
            id={controlId(name)}
            value={typeof value === 'string' ? value : '#000000'}
            onChange={event => onChange(event.target.value)}
            className="h-8 w-10 cursor-pointer rounded border border-ds-default bg-transparent"
          />
          <code className="text-label-sm! text-ds-subtle">
            {typeof value === 'string' ? value : 'unset'}
          </code>
        </div>
      )
    case 'json':
      return <JsonControl name={name} value={value} onChange={onChange} />
    default:
      return (
        <DraftInput
          name={name}
          value={value}
          onChange={onChange}
          parse={text => text}
        />
      )
  }
}
