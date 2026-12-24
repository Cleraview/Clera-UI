import type React from 'react'
import {
  FiCheck,
  FiChevronDown,
  FiSearch,
  FiUploadCloud,
  FiX,
} from 'react-icons/fi'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '../_utils/revealDelay'
import { Field, Line, Panel, Stage } from './Stage'

const Box: React.FC<{ checked?: boolean; round?: boolean; at?: number }> = ({
  checked,
  round,
  at = 0,
}) => (
  <span
    className={cn(
      'flex size-4 shrink-0 items-center justify-center border',
      round ? 'rounded-full' : 'rounded-sm',
      checked
        ? 'mp-anim mp-press border-(--background-color-ds-primary-bold) bg-ds-primary-bold text-ds-inverse'
        : 'border-ds-bold bg-ds-input'
    )}
    style={checked ? revealDelay(at) : undefined}
  >
    {checked &&
      (round ? (
        <span className="size-1.5 rounded-full bg-ds-elevation-surface" />
      ) : (
        <FiCheck className="size-3" strokeWidth={3} />
      ))}
  </span>
)

const Choice: React.FC<{
  width: string
  checked?: boolean
  round?: boolean
  at?: number
}> = ({ width, ...box }) => (
  <span className="flex items-center gap-space-xs">
    <Box {...box} />
    <Line width={width} />
  </span>
)

const Options: React.FC<{ at: number; active?: number }> = ({
  at,
  active = 1,
}) => (
  <Panel className="mp-anim mp-rise w-44 gap-1 p-1" style={revealDelay(at)}>
    {['70%', '55%', '62%'].map((width, i) => (
      <span
        key={width}
        className={cn(
          'flex h-6 items-center rounded px-2',
          i === active && 'bg-ds-neutral-subtle'
        )}
      >
        <Line width={width} />
      </span>
    ))}
  </Panel>
)

export const ButtonPreview: React.FC = () => (
  <Stage className="gap-space-sm">
    <span className="relative">
      <span
        className="mp-anim mp-ring absolute inset-0 rounded-full border-2 border-(--background-color-ds-primary-bold) opacity-0"
        style={revealDelay(400)}
      />
      <span
        className="mp-anim mp-press relative block rounded-full bg-ds-primary-bold px-space-md py-1.5 text-label-sm text-ds-inverse"
        style={revealDelay(400)}
      >
        Save
      </span>
    </span>
    <span className="rounded-full border border-ds-bold px-space-md py-1.5 text-label-sm text-ds-default">
      Cancel
    </span>
  </Stage>
)

export const CalendarPreview: React.FC = () => (
  <Stage>
    <Panel className="gap-1 p-space-sm">
      <Line width="40%" className="mb-1" />
      <span className="grid grid-cols-7 gap-1">
        {Array.from({ length: 21 }, (_, i) => (
          <span
            key={i}
            className={cn(
              'size-4 rounded-sm',
              i >= 9 && i <= 12
                ? 'mp-anim mp-fade bg-ds-primary-bold'
                : 'bg-ds-neutral-subtle'
            )}
            style={
              i >= 9 && i <= 12 ? revealDelay(200 + (i - 9) * 120) : undefined
            }
          />
        ))}
      </span>
    </Panel>
  </Stage>
)

export const CheckboxPreview: React.FC = () => (
  <Stage>
    <Choice width="96px" checked at={300} />
  </Stage>
)

export const CheckboxGroupPreview: React.FC = () => (
  <Stage>
    <span className="flex flex-col gap-space-sm">
      <Choice width="88px" checked at={200} />
      <Choice width="72px" />
      <Choice width="96px" checked at={550} />
    </span>
  </Stage>
)

export const RadioPreview: React.FC = () => (
  <Stage>
    <Choice width="96px" round checked at={300} />
  </Stage>
)

export const RadioGroupPreview: React.FC = () => (
  <Stage>
    <span className="flex flex-col gap-space-sm">
      <Choice width="80px" round />
      <Choice width="96px" round checked at={350} />
      <Choice width="64px" round />
    </span>
  </Stage>
)

export const InputPreview: React.FC = () => (
  <Stage>
    <Field className="border-ds-focused">
      <span className="mp-anim mp-type overflow-hidden whitespace-nowrap">
        Ada Lovelace
      </span>
      <span className="mp-anim mp-caret -ml-1 h-4 w-px bg-ds-primary-bold" />
    </Field>
  </Stage>
)

export const MaskedInputPreview: React.FC = () => (
  <Stage>
    <Field className="font-(family-name:--font-code)">
      <span className="mp-anim mp-type overflow-hidden whitespace-nowrap">
        (555) 010-4477
      </span>
      <span className="text-ds-subtlest">-</span>
    </Field>
  </Stage>
)

export const SelectPreview: React.FC = () => (
  <Stage className="flex-col gap-1">
    <Field className="justify-between">
      <Line width="50%" />
      <FiChevronDown className="size-4 text-ds-subtle" />
    </Field>
    <Options at={250} />
  </Stage>
)

export const ComboBoxPreview: React.FC = () => (
  <Stage className="flex-col gap-1">
    <Field className="border-ds-focused">
      <span className="mp-anim mp-type overflow-hidden whitespace-nowrap">
        Jak
      </span>
    </Field>
    <Options at={500} active={0} />
  </Stage>
)

export const AsyncComboBoxPreview: React.FC = () => (
  <Stage className="flex-col gap-1">
    <Field className="justify-between border-ds-focused">
      <span className="flex items-center gap-space-xs">
        <FiSearch className="size-3.5 text-ds-subtle" />
        <span className="mp-anim mp-type overflow-hidden whitespace-nowrap">
          Lon
        </span>
      </span>
      <span className="flex gap-0.5">
        {[0, 1, 2].map(i => (
          <span
            key={i}
            className="mp-anim mp-dot size-1 rounded-full bg-ds-neutral-bold"
            style={revealDelay(i * 150)}
          />
        ))}
      </span>
    </Field>
    <Options at={900} active={-1} />
  </Stage>
)

export const SwitchPreview: React.FC = () => (
  <Stage>
    <span
      className="mp-anim mp-track flex h-7 w-12 items-center rounded-full bg-ds-primary-bold p-1"
      style={revealDelay(300)}
    >
      <span
        className="mp-anim mp-knob-lg ml-auto size-5 rounded-full bg-ds-elevation-surface shadow-sm"
        style={revealDelay(300)}
      />
    </span>
  </Stage>
)

export const TagInputPreview: React.FC = () => (
  <Stage>
    <Field className="h-auto w-52 flex-wrap py-1.5">
      {['design', 'react', 'a11y'].map((tag, i) => (
        <span
          key={tag}
          className="mp-anim mp-rise flex items-center gap-0.5 rounded bg-ds-neutral px-1.5 text-label-xs text-ds-default"
          style={revealDelay(i * 250)}
        >
          {tag}
          <FiX className="size-2.5" />
        </span>
      ))}
    </Field>
  </Stage>
)

export const UploadPreview: React.FC = () => (
  <Stage>
    <span className="flex w-52 flex-col items-center gap-space-xs rounded-lg border border-dashed border-ds-bold p-space-sm">
      <FiUploadCloud className="mp-anim mp-rise size-5 text-ds-subtle" />
      <Line width="55%" />
      <span className="mt-1 flex w-full items-center gap-space-xs rounded-md bg-ds-elevation-surface-raised px-2 py-1.5">
        <Line width="30%" />
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-ds-neutral">
          <span
            className="mp-anim mp-stream block h-full origin-left rounded-full bg-ds-primary-bold"
            style={revealDelay(300)}
          />
        </span>
      </span>
    </span>
  </Stage>
)
