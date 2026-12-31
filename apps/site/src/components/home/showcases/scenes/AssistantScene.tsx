'use client'

import type React from 'react'
import {
  FiArrowUp,
  FiChevronDown,
  FiEdit,
  FiPaperclip,
  FiZap,
} from 'react-icons/fi'
import { cn } from '@clera/ui/utils'
import { DemoCursor } from '~/components/home/canvas/DemoCursor'
import { FieldText, WINDOW } from '~/components/home/scene/chrome'
import { useScene } from '~/components/home/scene/_hooks/useScene'
import type {
  SceneProps,
  SceneScript,
} from '~/components/home/scene/_hooks/useScene'
import { AppFrame } from '../AppFrame'

interface AssistantState {
  focus: boolean
  prompt: string
  sent: boolean
  thinking: boolean
  reply: string
  chart: boolean
  chips: boolean
}

const PROMPT = 'Compare signups this week with last week'
const REPLY =
  'Signups are up 18% on last week. Tuesday and Thursday led, both right after the product email went out.'

const INITIAL: AssistantState = {
  focus: false,
  prompt: '',
  sent: false,
  thinking: false,
  reply: '',
  chart: false,
  chips: false,
}

const FINAL: AssistantState = {
  ...INITIAL,
  sent: true,
  reply: REPLY,
  chart: true,
  chips: true,
}

const SCRIPT: SceneScript<AssistantState> = async ({
  update,
  moveTo,
  click,
  dwell,
  type,
  zoom,
  unzoom,
}) => {
  await dwell(500)
  await zoom('composer', 1.4)
  await moveTo('composer')
  await click()
  update({ focus: true })
  await type('prompt', PROMPT, 42)
  await dwell(250)
  await moveTo('send')
  await click()
  update({ sent: true, prompt: '', focus: false, thinking: true })
  await zoom('thread', 1.2)
  await dwell(800)
  update({ thinking: false })
  await type('reply', REPLY, 18)
  update({ chart: true })
  await dwell(900)
  update({ chips: true })
  await unzoom()
  await dwell(900)
}

const HISTORY = [
  ['Today', ['Signup trends', 'Churn by plan']],
  ['Yesterday', ['Q3 board summary', 'Pricing page ideas', 'Support tags']],
] as const

const WEEK = [
  [40, 52],
  [46, 70],
  [44, 50],
  [48, 74],
  [42, 56],
  [30, 38],
  [26, 34],
]

const Sidebar: React.FC = () => (
  <div className="flex w-52 shrink-0 flex-col gap-space-sm border-r border-ds-default p-space-sm">
    <span className="flex items-center justify-center gap-space-xs rounded-md bg-ds-primary-bold py-1.5 text-ds-label-md text-ds-inverse">
      <FiEdit className="size-3.5" />
      New chat
    </span>
    {HISTORY.map(([day, chats]) => (
      <span key={day} className="flex flex-col gap-0.5">
        <span className="px-space-sm pt-space-xs text-ds-label-xs text-ds-subtle">
          {day}
        </span>
        {chats.map(chat => (
          <span
            key={chat}
            className={cn(
              'truncate rounded-md px-space-sm py-1.5 text-ds-label-sm text-ds-default',
              chat === 'Signup trends' && 'bg-ds-discovery text-ds-discovery'
            )}
          >
            {chat}
          </span>
        ))}
      </span>
    ))}
  </div>
)

const Bubble: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => (
  <span
    className={cn(
      'max-w-[70%] self-end rounded-2xl rounded-br-sm bg-ds-primary-bold px-space-md py-space-sm text-ds-label-md text-ds-inverse',
      className
    )}
  >
    {children}
  </span>
)

export const AssistantScene: React.FC<SceneProps> = ({ running }) => {
  const { stage, refs, state } = useScene(INITIAL, FINAL, SCRIPT, running)
  const answering = state.sent && !state.thinking

  return (
    <div ref={stage} className={cn(WINDOW, 'inset-0 origin-top-left')}>
      <AppFrame page="Assistant" sidebar={<Sidebar />}>
        <div className="flex h-full flex-col bg-ds-elevation-surface">
          <div className="flex items-center gap-space-xs border-b border-ds-default px-space-lg py-space-sm">
            <span className="text-ds-label-md text-ds-default">Signup trends</span>
            <span className="ml-auto flex items-center gap-1 rounded-md border border-ds-default px-space-xs py-0.5 text-ds-label-xs text-ds-subtle">
              Clera AI
              <FiChevronDown className="size-3" />
            </span>
          </div>
          <div
            data-demo-target="thread"
            className="flex min-h-0 flex-1 flex-col justify-end gap-space-md overflow-hidden px-space-xl py-space-md [mask-image:linear-gradient(to_bottom,transparent,black_4rem)]"
          >
            <Bubble>How did signups do last month?</Bubble>
            <span className="flex max-w-[80%] flex-col gap-1 text-ds-label-md text-ds-default">
              <span className="flex items-center gap-1 text-ds-label-xs text-ds-subtle">
                <FiZap className="size-3 text-ds-discovery" />
                Clera AI
              </span>
              2,940 new signups, 9% more than the month before. Most came from
              organic search.
            </span>
            {state.sent && (
              <Bubble className="motion-safe:animate-[mp-rise_400ms_ease-out_both]">
                {PROMPT}
              </Bubble>
            )}
            {state.sent && (
              <span className="flex max-w-[80%] flex-col gap-space-sm text-ds-label-md text-ds-default">
                <span className="flex items-center gap-1 text-ds-label-xs text-ds-subtle">
                  <FiZap className="size-3 text-ds-discovery" />
                  {state.thinking ? 'Thinking' : 'Thought for 2s'}
                  {state.thinking && (
                    <span className="ml-1 flex gap-0.5">
                      {[0, 1, 2].map(dot => (
                        <span
                          key={dot}
                          className="size-1 rounded-full bg-ds-neutral-bold motion-safe:animate-pulse"
                          style={{ animationDelay: `${dot * 150}ms` }}
                        />
                      ))}
                    </span>
                  )}
                </span>
                {answering && <span>{state.reply}</span>}
                <span
                  className={cn(
                    'flex flex-col gap-space-xs rounded-xl border border-ds-default p-space-sm transition-opacity duration-500',
                    state.chart ? 'opacity-100' : 'hidden opacity-0'
                  )}
                >
                  <span className="flex items-center gap-space-md text-ds-label-xs text-ds-subtle">
                    <span className="flex items-center gap-1">
                      <span className="size-2 rounded-sm bg-ds-neutral-subtle-pressed" />
                      Last week
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="size-2 rounded-sm bg-ds-discovery-bold" />
                      This week
                    </span>
                  </span>
                  <span className="flex h-20 items-end gap-space-sm">
                    {WEEK.map(([last, now], index) => (
                      <span
                        key={index}
                        className="flex h-full flex-1 items-end gap-0.5"
                      >
                        <span
                          className="flex-1 rounded-t-[2px] bg-ds-neutral-subtle-pressed"
                          style={{ height: `${last}%` }}
                        />
                        <span
                          className="flex-1 origin-bottom rounded-t-[2px] bg-ds-discovery-bold motion-safe:animate-[mp-grow_700ms_ease-out_both]"
                          style={{
                            height: `${now}%`,
                            animationDelay: `${index * 60}ms`,
                          }}
                        />
                      </span>
                    ))}
                  </span>
                </span>
                <span
                  className={cn(
                    'flex gap-space-xs transition-opacity duration-500',
                    state.chips ? 'opacity-100' : 'opacity-0'
                  )}
                >
                  {['Break down by channel', 'Export as CSV'].map(chip => (
                    <span
                      key={chip}
                      className="rounded-full border border-ds-default px-space-sm py-0.5 text-ds-label-xs text-ds-default"
                    >
                      {chip}
                    </span>
                  ))}
                </span>
              </span>
            )}
          </div>
          <div className="px-space-xl pb-space-lg">
            <span
              data-demo-target="composer"
              className={cn(
                'flex flex-col gap-space-sm rounded-xl border bg-ds-elevation-surface px-space-md py-space-sm transition-[border-color,box-shadow] duration-200',
                state.focus
                  ? 'border-(--border-color-ds-focused) ring-2 ring-(--border-color-ds-focused)/25'
                  : 'border-ds-default'
              )}
            >
              <FieldText
                value={state.prompt}
                placeholder="Ask anything"
                focused={state.focus}
                className="min-h-5 text-ds-label-md"
              />
              <span className="flex items-center justify-between text-ds-subtle">
                <FiPaperclip className="size-4" />
                <span
                  data-demo-target="send"
                  className={cn(
                    'flex size-7 items-center justify-center rounded-full transition-colors duration-200',
                    state.prompt
                      ? 'bg-ds-primary-bold text-ds-inverse'
                      : 'bg-ds-neutral-subtle text-ds-subtle'
                  )}
                >
                  <FiArrowUp className="size-4" />
                </span>
              </span>
            </span>
          </div>
        </div>
      </AppFrame>
      <DemoCursor refs={refs} name="You" />
    </div>
  )
}
