import { useId, useRef, type ReactNode } from 'react'
import { Affix } from '@/components/affix'
import { Button } from '@/components/button'
import { ScrollSpy } from '@/components/scroll-spy'
import { useScrollSpy } from '@/hooks/layout/use-scroll-spy'
import { useReducedMotion } from '@/hooks/motion/use-reduced-motion'
import { cn } from '@/utils/tailwind'
import type {
  ScrollSpyItemData,
  ScrollSpyWithItemsProps,
  ScrollSpyVariant,
} from '@/components/scroll-spy'

interface Chapter {
  key: string
  title: string
  text: string
  parts?: Chapter[]
}

const GUIDE: Chapter[] = [
  {
    key: 'overview',
    title: 'Overview',
    text: 'A workspace holds your projects, your team and the rules they share. You can have more than one.',
  },
  {
    key: 'install',
    title: 'Install',
    text: 'Add the package to your app. Pick the tool your team already uses.',
    parts: [
      {
        key: 'npm',
        title: 'With npm',
        text: 'Run the install command in the folder of your app, then start it again.',
      },
      {
        key: 'pnpm',
        title: 'With pnpm',
        text: 'The command is the same. In a workspace, add a filter with the name of the app.',
      },
    ],
  },
  {
    key: 'invite',
    title: 'Invite your team',
    text: 'Send a link or type an email address. New people can read everything and change nothing until you give them a role.',
  },
  {
    key: 'roles',
    title: 'Roles',
    text: 'Owners change billing. Editors change projects. Readers can comment.',
  },
  {
    key: 'help',
    title: 'Get help',
    text: 'Write to us from the menu. We answer on working days.',
  },
]

const SECTION_CLASSES: Record<string, ScrollSpyItemData['classNames']> = {
  overview: {
    link: 'aria-[current=location]:text-ds-info',
    indicator: 'bg-ds-info-bold',
  },
  install: {
    link: 'aria-[current=location]:text-ds-success',
    indicator: 'bg-ds-success-bold',
  },
  invite: {
    link: 'aria-[current=location]:text-ds-warning',
    indicator: 'bg-ds-orange-bold',
  },
  roles: {
    link: 'aria-[current=location]:text-ds-discovery',
    indicator: 'bg-ds-discovery-bold',
  },
  help: {
    link: 'aria-[current=location]:text-ds-destructive',
    indicator: 'bg-ds-destructive-bold',
  },
}

const TOP_CHAPTERS = GUIDE.map(chapter => ({ ...chapter, parts: undefined }))

const toItems = (chapters: Chapter[], prefix: string): ScrollSpyItemData[] =>
  chapters.map(({ key, title, parts }) => ({
    id: `${prefix}-${key}`,
    label: title,
    children: parts && toItems(parts, prefix),
  }))

function ChapterText({
  chapters,
  prefix,
  isNested = false,
}: {
  chapters: Chapter[]
  prefix: string
  isNested?: boolean
}) {
  const Heading = isNested ? 'h4' : 'h3'
  return chapters.map(({ key, title, text, parts }) => (
    <section key={key} className="flex flex-col gap-space-xs">
      <Heading
        id={`${prefix}-${key}`}
        className={cn(
          'rounded-sm font-semibold text-ds-default',
          isNested ? 'text-ds-label-md' : 'text-ds-heading-sm'
        )}
      >
        {title}
      </Heading>
      <p className="pb-space-xl text-ds-body-md text-ds-subtle">{text}</p>
      {parts && <ChapterText chapters={parts} prefix={prefix} isNested />}
    </section>
  ))
}

const usePrefix = () => `guide-${useId().replace(/\W/g, '')}`

function GuidePanel({ children }: { children: ReactNode }) {
  return (
    <div
      role="region"
      aria-label="Guide"
      tabIndex={0}
      className="mx-auto h-80 w-xl max-w-full overflow-y-auto rounded-md border border-ds-default bg-ds-elevation-surface focus-visible:outline-2 focus-visible:outline-(--border-color-ds-focused)"
    >
      {children}
    </div>
  )
}

const RAIL_WIDTHS: Partial<Record<ScrollSpyVariant, string>> = {
  ticks: '[--rail:3rem]',
  dots: '[--rail:1.5rem]',
}
const BAR_HEIGHT = 44

function GuideWithBar(props: Partial<ScrollSpyWithItemsProps>) {
  const prefix = usePrefix()
  return (
    <GuidePanel>
      <Affix>
        <ScrollSpy
          {...props}
          items={toItems(GUIDE, prefix)}
          offset={Math.max(BAR_HEIGHT, Number(props.offset) || 0)}
          className={cn('bg-ds-elevation-surface', props.className)}
        />
      </Affix>
      <div className="p-space-lg">
        <ChapterText chapters={GUIDE} prefix={prefix} />
      </div>
    </GuidePanel>
  )
}

function GuideWithRail(props: Partial<ScrollSpyWithItemsProps>) {
  const prefix = usePrefix()
  const { variant = 'line', align } = props
  const railWidth = RAIL_WIDTHS[variant]
  const isAtStart = Boolean(railWidth) && align === 'start'
  return (
    <GuidePanel>
      <div
        className={cn(
          'grid grid-cols-[minmax(0,1fr)_var(--rail)] gap-space-lg p-space-lg',
          railWidth ?? '[--rail:10rem]',
          isAtStart && 'grid-cols-[var(--rail)_minmax(0,1fr)]'
        )}
      >
        <div className={cn(isAtStart && 'order-last')}>
          <ChapterText chapters={GUIDE} prefix={prefix} />
        </div>
        <Affix offset={28} className="self-start">
          <ScrollSpy {...props} items={toItems(GUIDE, prefix)} />
        </Affix>
      </div>
    </GuidePanel>
  )
}

export function GuideWithSpy(props: Partial<ScrollSpyWithItemsProps>) {
  return props.variant === 'bar' ? (
    <GuideWithBar {...props} />
  ) : (
    <GuideWithRail {...props} />
  )
}

export function GuideWithDots() {
  const prefix = usePrefix()
  const sections = GUIDE.map(({ key, title }) => ({
    id: `${prefix}-${key}`,
    title,
  }))
  const { activeId, scrollToSection } = useScrollSpy(
    sections.map(({ id }) => id)
  )
  return (
    <GuidePanel>
      <div className="grid grid-cols-[minmax(0,1fr)_1.5rem] gap-space-lg p-space-lg">
        <div>
          <ChapterText chapters={TOP_CHAPTERS} prefix={prefix} />
        </div>
        <Affix offset={28} className="self-start">
          <nav aria-label="Sections" className="flex flex-col">
            {sections.map(({ id, title }) => (
              <button
                key={id}
                type="button"
                aria-label={title}
                aria-current={id === activeId ? 'location' : undefined}
                onClick={() => scrollToSection(id)}
                className="group flex size-6 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-(--border-color-ds-focused)"
              >
                <span className="size-2 rounded-full bg-(--border-color-ds-input) transition-transform group-aria-[current=location]:scale-150 group-aria-[current=location]:bg-ds-selected-bold motion-reduce:transition-none" />
              </button>
            ))}
          </nav>
        </Affix>
      </div>
    </GuidePanel>
  )
}

export function GuideWithColors(props: Partial<ScrollSpyWithItemsProps>) {
  const prefix = usePrefix()
  const items = GUIDE.map(({ key, title }) => ({
    id: `${prefix}-${key}`,
    label: title,
    classNames: SECTION_CLASSES[key],
  }))
  return (
    <GuidePanel>
      <div className="grid grid-cols-[minmax(0,1fr)_10rem] gap-space-lg p-space-lg">
        <div>
          <ChapterText chapters={TOP_CHAPTERS} prefix={prefix} />
        </div>
        <Affix offset={28} className="self-start">
          <ScrollSpy
            {...props}
            items={items}
            classNames={{
              indicator:
                'transition-[top,height,background-color] duration-500 ease-(--ease-ds-spring)',
            }}
          />
        </Affix>
      </div>
    </GuidePanel>
  )
}

const DOT_SIZE = 12
const DOT_STEP = 36
const STRETCH_START = 0.6
const DOT_COLORS = ['info', 'orange', 'discovery', 'teal', 'green']

const readStretch = (progress: number, isReducedMotion: boolean) => {
  const pull = Math.max(0, (progress - STRETCH_START) / (1 - STRETCH_START))
  if (isReducedMotion) return { head: Math.round(pull), tail: Math.round(pull) }
  return { head: Math.min(1, pull * 2), tail: Math.max(0, pull * 2 - 1) }
}

export function GuideWithStretchingDots() {
  const prefix = usePrefix()
  const isReducedMotion = useReducedMotion()
  const markerRef = useRef<HTMLSpanElement>(null)
  const sections = GUIDE.map(({ key, title }) => ({
    id: `${prefix}-${key}`,
    title,
  }))
  const { activeId, scrollToSection } = useScrollSpy(
    sections.map(({ id }) => id),
    {
      onProgress: ({ index, progress }) => {
        const marker = markerRef.current
        if (!marker) return
        const { head, tail } = readStretch(progress, isReducedMotion)
        const color = DOT_COLORS[head === 1 ? index + 1 : index]
        marker.style.top = `${(index + tail) * DOT_STEP}px`
        marker.style.height = `${DOT_SIZE + (head - tail) * DOT_STEP}px`
        marker.style.backgroundColor = `var(--background-color-ds-${color}-bold)`
      },
    }
  )
  return (
    <GuidePanel>
      <div className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-space-lg p-space-lg">
        <Affix offset={28} className="self-start">
          <nav aria-label="Sections" className="relative flex flex-col gap-3">
            {sections.map(({ id, title }) => (
              <button
                key={id}
                type="button"
                aria-label={title}
                aria-current={id === activeId ? 'location' : undefined}
                onClick={() => scrollToSection(id)}
                className="flex size-6 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-(--border-color-ds-focused)"
              >
                <span className="size-3 rounded-full bg-(--border-color-ds-input)" />
              </button>
            ))}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-1.5"
            >
              <span
                ref={markerRef}
                className="absolute w-3 rounded-full transition-colors duration-300 motion-reduce:transition-none"
              />
            </span>
          </nav>
        </Affix>
        <div>
          <ChapterText chapters={TOP_CHAPTERS} prefix={prefix} />
        </div>
      </div>
    </GuidePanel>
  )
}

const BLOCKS = ['Section 1', 'Section 2', 'Section 3', 'Section 4', 'Section 5']

interface GuideWithButtonsProps {
  isRow?: boolean
}

export function GuideWithButtons({ isRow = false }: GuideWithButtonsProps) {
  const prefix = usePrefix()
  const sections = BLOCKS.map((title, index) => ({
    id: `${prefix}-${index}`,
    title,
  }))
  return (
    <div
      className={cn('flex w-xl max-w-full gap-space-lg', isRow && 'flex-col')}
    >
      <ScrollSpy
        className={cn(
          'flex gap-2',
          isRow ? 'flex-wrap' : 'w-36 shrink-0 flex-col'
        )}
      >
        {sections.map(({ id, title }) => (
          <ScrollSpy.Item key={id} target={id} asChild>
            <Button
              variant="outlineSecondary"
              size="sm"
              className="aria-[current=location]:border-transparent aria-[current=location]:bg-ds-primary-bold aria-[current=location]:text-ds-inverse"
            >
              {title}
            </Button>
          </ScrollSpy.Item>
        ))}
      </ScrollSpy>
      <div
        role="region"
        aria-label="Sections"
        tabIndex={0}
        className="flex h-80 min-w-0 grow flex-col gap-space-xl overflow-y-auto rounded-md focus-visible:outline-2 focus-visible:outline-(--border-color-ds-focused)"
      >
        {sections.map(({ id, title }) => (
          <section key={id} className="flex flex-col gap-space-sm">
            <h3 id={id} className="text-ds-label-md text-ds-default">
              {title}
            </h3>
            <div className="h-64 rounded-xl bg-ds-neutral-subtle-pressed" />
          </section>
        ))}
      </div>
    </div>
  )
}

interface StaticListProps {
  labels: string[]
}

function StaticList({ labels }: StaticListProps) {
  return (
    <ul className="flex w-48 flex-col gap-1 border-s border-ds-default ps-space-md text-ds-body-sm font-medium text-ds-subtle">
      {labels.map((label, index) => (
        <li key={label} className={cn(index === 0 && 'text-ds-selected')}>
          {label}
        </li>
      ))}
    </ul>
  )
}

export function ShortLabelsPreview() {
  return <StaticList labels={['Install', 'Invite your team', 'Roles']} />
}

export function LongLabelsPreview() {
  return (
    <StaticList
      labels={[
        'How to install the package in a new or existing app',
        'Everything you need to know to invite your team',
        'What each role can and cannot do in a workspace',
      ]}
    />
  )
}
