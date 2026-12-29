import React, { useEffect, useRef, useState } from 'react'
import {
  Input,
  RadioGroup,
  Select,
  Switch,
  TagInput,
} from '@ui/components/form'
import { ObjectControl } from '@/blocks/playground/json-editor'
import { ClassPropInput } from '@/blocks/playground/class-input'
import { CubicBezierControl } from './CubicBezierControl'
import { cn } from '@ui/utils/tailwind'
import { parseDefault } from '@/utils/playground/playground'
import {
  isPrimitiveList,
  kindOf,
  resolveOptions,
  type PlaygroundFieldsConfig,
} from '@/utils/playground/playgroundFields'
import { isListType } from '@/blocks/playground/_utils/isListType'
import { controlId } from '@/blocks/playground/_utils/controlId'
import { draftDelay } from '@/blocks/playground/_utils/draftDelay'
import {
  classNameErrors,
  isClassProp,
} from '@/blocks/playground/class-input/_utils/classes'
import { optionsOf } from '@/blocks/playground/_utils/optionsOf'
import { toJson, toText } from '@/blocks/playground/_utils/valueText'
import type {
  PlaygroundArgType,
  PlaygroundControlKind,
} from '@/utils/playground/playground'

export interface PropControlProps {
  name: string
  kind: PlaygroundControlKind
  argType: PlaygroundArgType
  value: unknown
  onChange: (value: unknown) => void
  fields?: PlaygroundFieldsConfig
  args?: Record<string, unknown>
}

const PRIMITIVE_LIST = /^(string|number)\[\]$|^Array<(string|number)>$/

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
  const inFlight = useRef<string[]>([])
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    if (external === sent.current) {
      inFlight.current = []
      return
    }
    if (inFlight.current.includes(external)) return
    clearTimeout(timer.current)
    inFlight.current = []
    sent.current = external
    setDraft(external)
  }, [external])

  useEffect(() => () => clearTimeout(timer.current), [])

  const isClassText = !type && isClassProp(name)

  const flush = (text: string) => {
    clearTimeout(timer.current)
    if (text === sent.current) return
    if (isClassText && classNameErrors(text).length) return
    inFlight.current = [...inFlight.current, text]
    sent.current = text
    onChange(parse(text))
  }

  const update = (text: string) => {
    setDraft(text)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => flush(text), draftDelay(text, isClassText))
  }

  if (isClassText)
    return (
      <ClassPropInput
        id={controlId(name)}
        value={draft}
        onChange={update}
        onBlur={() => flush(draft)}
      />
    )

  return (
    <Input
      id={controlId(name)}
      label=""
      inputSize="sm"
      fullWidth
      type={type}
      value={draft}
      onChange={event => update(event.target.value)}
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
  fields,
  args = {},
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
          className="flex-wrap gap-y-space-sm"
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
    case 'json': {
      const typeSummary = argType.table?.type?.summary?.trim()
      const options = resolveOptions(fields?.$self, args)
      const numeric =
        /^number\[\]$|^Array<number>$/.test(typeSummary ?? '') ||
        (Array.isArray(value) &&
          value.length > 0 &&
          value.every(item => typeof item === 'number'))
      if (
        (Array.isArray(value) &&
          isPrimitiveList(value) &&
          (value.length || PRIMITIVE_LIST.test(typeSummary ?? ''))) ||
        (value === undefined && PRIMITIVE_LIST.test(typeSummary ?? ''))
      )
        return (
          <TagInput
            id={controlId(name)}
            label={name}
            inputSize="sm"
            fullWidth
            options={options}
            value={Array.isArray(value) ? value.map(String) : []}
            validate={
              numeric
                ? tag => !Number.isNaN(Number(tag)) || 'Enter a number'
                : undefined
            }
            onChange={tags => onChange(numeric ? tags.map(Number) : tags)}
          />
        )
      const kind = kindOf(value)
      if (
        kind === 'array' ||
        kind === 'object' ||
        (kind === 'empty' && (isListType(typeSummary) || fields))
      )
        return (
          <ObjectControl
            name={name}
            value={value}
            typeSummary={typeSummary}
            fields={fields}
            args={args}
            onChange={onChange}
          />
        )
      return <JsonControl name={name} value={value} onChange={onChange} />
    }
    default:
      if (fields?.$self?.editor === 'cubicBezier')
        return (
          <CubicBezierControl
            name={name}
            value={typeof value === 'string' ? value : ''}
            onChange={onChange}
          />
        )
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
