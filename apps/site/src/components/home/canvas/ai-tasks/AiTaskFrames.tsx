import type React from 'react'
import { FiCheck, FiZap } from 'react-icons/fi'
import { Button, Progress } from '@clera/ui'
import { cn } from '@clera/ui/utils'
import { Caret } from '~/components/home/scene/chrome'

export type TaskStatus = 'queued' | 'working' | 'done'

export type AiPhase = 'thinking' | 'planning' | 'working' | 'done'

export const TASKS = [
  { id: 'copy', title: 'Write the copy', className: 'top-0' },
  { id: 'hero', title: 'Design the hero', className: 'top-[6.75rem]' },
  { id: 'analytics', title: 'Set up analytics', className: 'top-[13.5rem]' },
  { id: 'a11y', title: 'Check accessibility', className: 'top-[20.25rem]' },
] as const

export type TaskId = (typeof TASKS)[number]['id'] | 'variants'

export interface AiState {
  focused: boolean
  prompt: string
  generating: boolean
  phase: AiPhase
  status: Record<TaskId, TaskStatus>
  progress: Record<TaskId, number>
  shipped: boolean
}

const each = <T,>(value: T) =>
  ({
    copy: value,
    hero: value,
    variants: value,
    analytics: value,
    a11y: value,
  }) as Record<TaskId, T>

export const INITIAL_AI_STATE: AiState = {
  focused: false,
  prompt: '',
  generating: false,
  phase: 'thinking',
  status: each<TaskStatus>('queued'),
  progress: each(0),
  shipped: false,
}

export const AI_PROMPT = 'Launch our new pricing page this week'

export const AI_EDGES: Array<[string, string]> = [
  ...TASKS.map(task => ['ai', task.id] as [string, string]),
  ['a11y', 'variants'],
  ...TASKS.map(task => [task.id, 'summary'] as [string, string]),
]

export const BRANCHES = TASKS.map(task => `ai-${task.id}`)
export const MERGES = TASKS.map(task => `${task.id}-summary`)

const PHASE_TEXT: Record<AiPhase, string> = {
  thinking: 'Thinking…',
  planning: 'Planning 4 tasks',
  working: 'Working on it',
  done: 'All tasks done',
}

const CARD =
  'rounded-xl border border-ds-default bg-ds-elevation-surface shadow-sm'

const StatusIcon: React.FC<{ status: TaskStatus }> = ({ status }) => {
  if (status === 'done')
    return (
      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-ds-success-bold text-ds-inverse motion-safe:animate-[mp-ring_420ms_ease-out]">
        <FiCheck className="size-3" strokeWidth={3} />
      </span>
    )
  if (status === 'working')
    return (
      <span className="size-5 shrink-0 animate-spin rounded-full border-2 border-(--background-color-ds-primary-bold) border-t-transparent" />
    )
  return (
    <span className="size-5 shrink-0 rounded-full border-2 border-dashed border-ds-bold" />
  )
}

const TaskCard: React.FC<{
  id: TaskId
  title: string
  status: TaskStatus
  progress: number
  className?: string
  meta?: string
}> = ({ id, title, status, progress, className, meta }) => (
  <div
    data-demo-frame={id}
    data-enter
    data-pop
    className={cn('absolute opacity-0', className)}
  >
    <div
      className={cn(
        CARD,
        'p-space-md transition-[border-color,box-shadow] duration-300',
        status === 'working' &&
          'border-(--background-color-ds-primary-bold) shadow-md'
      )}
    >
      <div className="flex items-center gap-space-sm">
        <StatusIcon status={status} />
        <span className="min-w-0 truncate text-label-md text-ds-default">
          {title}
        </span>
      </div>
      <div className="mt-space-sm flex items-center gap-space-sm">
        <Progress
          value={progress}
          size="sm"
          variant={status === 'done' ? 'success' : 'primary'}
          className="flex-1"
        />
        <span className="w-16 text-right text-label-sm text-ds-subtle tabular-nums">
          {status === 'done'
            ? 'Done'
            : status === 'working'
              ? `${progress}%`
              : (meta ?? 'Queued')}
        </span>
      </div>
    </div>
  </div>
)

export const AiTaskFrames: React.FC<{ state: AiState }> = ({ state }) => (
  <>
    <div
      data-morph
      data-intro
      className="absolute top-[7rem] left-1/2 w-[28rem] -translate-x-1/2"
    >
      <div className={cn(CARD, 'p-space-lg shadow-md')}>
        <p
          data-intro
          className="flex items-center gap-space-xs text-label-md text-ds-default"
        >
          <FiZap className="size-4 text-ds-primary" />
          Ask Clera AI
        </p>
        <div
          data-demo-target="prompt"
          data-intro
          className={cn(
            'mt-space-md min-h-16 rounded-lg border bg-ds-elevation-surface-sunken px-space-md py-space-sm text-body-md transition-[border-color,box-shadow] duration-200',
            state.focused
              ? 'border-(--background-color-ds-primary-bold) ring-2 ring-(--background-color-ds-primary-bold)/25'
              : 'border-ds-default'
          )}
        >
          {state.prompt ? (
            <span className="text-ds-default">{state.prompt}</span>
          ) : (
            <span className="text-ds-subtle">
              Describe what you want to ship
            </span>
          )}
          {state.focused ? <Caret key={state.prompt.length} /> : null}
        </div>
        <div className="mt-space-md flex items-center justify-between">
          <span data-intro className="text-label-sm text-ds-subtle">
            Clera AI plans and runs the work
          </span>
          <div data-demo-target="generate" data-intro>
            <Button
              variant="primary"
              size="sm"
              icon={<FiZap />}
              loading={state.generating}
            >
              Generate
            </Button>
          </div>
        </div>
      </div>
    </div>

    <div
      data-demo-frame="ai"
      data-enter
      data-pop
      className="absolute top-[9.25rem] left-0 w-56 opacity-0"
    >
      <div className={cn(CARD, 'relative p-space-md shadow-md')}>
        <div className="flex items-center gap-space-sm">
          <span className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-ds-primary-bold text-ds-inverse">
            {state.phase === 'thinking' ? (
              <span className="absolute inset-0 animate-ping rounded-full bg-ds-primary-bold opacity-40" />
            ) : null}
            {state.phase === 'done' ? (
              <FiCheck className="relative size-4" strokeWidth={3} />
            ) : (
              <FiZap className="relative size-4" />
            )}
          </span>
          <div className="min-w-0">
            <p className="text-label-md text-ds-default">Clera AI</p>
            <p className="text-label-sm text-ds-subtle">
              {PHASE_TEXT[state.phase]}
            </p>
          </div>
        </div>
        <p
          data-demo-target="ai"
          className="mt-space-sm truncate rounded-md bg-ds-elevation-surface-sunken px-space-sm py-space-xs text-label-sm text-ds-subtle"
        >
          {AI_PROMPT}
        </p>
      </div>
    </div>

    {TASKS.map(task => (
      <TaskCard
        key={task.id}
        id={task.id}
        title={task.title}
        status={state.status[task.id]}
        progress={state.progress[task.id]}
        className={cn('left-[33%] w-56', task.className)}
      />
    ))}

    <TaskCard
      id="variants"
      title="Dark mode contrast"
      meta="Sub-task"
      status={state.status.variants}
      progress={state.progress.variants}
      className="top-[19rem] right-0 w-52"
    />

    <div
      data-demo-frame="summary"
      data-enter
      data-pop
      className="absolute top-[3.5rem] right-0 w-52 opacity-0"
    >
      <div className={cn(CARD, 'p-space-md shadow-md')}>
        <p className="flex items-center gap-space-xs text-label-md text-ds-default">
          <span className="flex size-5 items-center justify-center rounded-full bg-ds-success-bold text-ds-inverse">
            <FiCheck className="size-3" strokeWidth={3} />
          </span>
          4 tasks done
        </p>
        <p className="mt-space-xs text-label-sm text-ds-subtle">
          {state.shipped ? 'Shipped to production' : 'Ready to ship'}
        </p>
        <div data-demo-target="ship" className="mt-space-sm">
          <Button
            variant={state.shipped ? 'success' : 'primary'}
            size="sm"
            fullWidth
          >
            {state.shipped ? 'Shipped' : 'Ship it'}
          </Button>
        </div>
      </div>
    </div>
  </>
)
