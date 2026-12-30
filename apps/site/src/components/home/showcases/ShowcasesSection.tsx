'use client'

import Link from 'next/link'
import { useId, useLayoutEffect, useRef, useState } from 'react'
import type React from 'react'
import { FiArrowRight, FiPause, FiPlay } from 'react-icons/fi'
import { Button, useInView, useReducedMotion } from '@clera/ui'
import { cn } from '@clera/ui/utils'
import { Reveal } from '~/components/home/reveal/Reveal'
import { ComingSoonBadge } from '~/components/layout/ComingSoonBadge'
import type { SceneProps } from '~/components/home/scene/_hooks/useScene'
import { DESIGN } from './AppFrame'
import { AssistantScene } from './scenes/AssistantScene'
import { DashboardScene } from './scenes/DashboardScene'
import { SettingsScene } from './scenes/SettingsScene'
import '~/components/home/scene/scene.style.css'
import './showcases.style.css'

interface Showcase {
  tab: string
  title: string
  body: string
  cta: string
  href?: string
  duration: number
  scene: React.ComponentType<SceneProps>
}

const SHOWCASES: Showcase[] = [
  {
    tab: 'Dashboard',
    title: 'See what changed at a glance',
    body: 'Stat cards, charts, filters and a data table share one layout, so a busy dashboard still reads clearly at every size.',
    cta: 'View the analytics dashboard',
    duration: 11000,
    scene: DashboardScene,
  },
  {
    tab: 'Settings',
    title: 'Forms people can trust',
    body: 'Labeled fields, inline validation and switches keep long settings pages easy to scan and safe to change.',
    cta: 'View the settings page',
    duration: 13000,
    scene: SettingsScene,
  },
  {
    tab: 'Assistant',
    title: 'An assistant that shows its work',
    body: 'Clera AI covers the prompt, streaming replies, thinking states and inline charts, ready to wire to your own model.',
    cta: 'View the AI assistant',
    duration: 13500,
    scene: AssistantScene,
  },
]

const STAGE =
  'bg-[radial-gradient(60%_80%_at_50%_0%,var(--background-color-ds-elevation-surface),transparent),linear-gradient(120deg,color-mix(in_oklab,var(--background-color-ds-discovery-bold)_40%,var(--background-color-ds-elevation-surface)),color-mix(in_oklab,var(--chart-ds-categorical-3)_30%,var(--background-color-ds-elevation-surface))_50%,color-mix(in_oklab,var(--chart-ds-categorical-4)_38%,var(--background-color-ds-elevation-surface)))]'

const ArrowLink: React.FC<{ href?: string; children: React.ReactNode }> = ({
  href,
  children,
}) =>
  href ? (
    <Link
      href={href}
      className="group/arrow inline-flex items-center gap-space-xs rounded-sm text-ds-body-lg font-semibold text-ds-default decoration-2 underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--border-color-ds-focused)"
    >
      {children}
      <FiArrowRight
        aria-hidden
        className="size-4 transition-transform duration-200 group-hover/arrow:translate-x-0.5 motion-reduce:transition-none"
      />
    </Link>
  ) : (
    <span className="inline-flex items-center gap-space-sm text-ds-body-lg font-semibold text-ds-default">
      {children}
      <ComingSoonBadge />
    </span>
  )

const useFit = (ref: React.RefObject<HTMLDivElement | null>) => {
  const [fit, setFit] = useState(1)
  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) =>
      setFit(Math.min(1, entry.contentRect.width / DESIGN.width))
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])
  return fit
}

export const ShowcasesSection: React.FC = () => {
  const id = useId()
  const reduced = useReducedMotion()
  const stage = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const inView = useInView(stage)
  const near = useInView(stage, { once: true, rootMargin: '400px' })
  const fit = useFit(frame)
  const [active, setActive] = useState(0)
  const [visits, setVisits] = useState(() => SHOWCASES.map(() => 0))
  const [paused, setPaused] = useState(false)
  const running = inView && !paused && !reduced

  const select = (index: number) => {
    setActive(index)
    setVisits(previous =>
      previous.map((count, position) =>
        position === index ? count + 1 : count
      )
    )
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = SHOWCASES.length - 1
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    select(next)
    tabs.current[next]?.focus()
  }

  const onFocus = (event: React.FocusEvent) => {
    if (event.target.matches(':focus-visible')) setPaused(true)
  }

  return (
    <section
      id="showcases"
      aria-labelledby={`${id}-title`}
      onFocus={onFocus}
      className="mx-auto max-w-6xl px-space-md py-space-xl md:py-24 lg:pt-16 lg:pb-32"
    >
      <Reveal className="flex flex-col gap-space-lg lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mp-anim mp-rise flex items-center gap-space-xs text-ds-label-sm tracking-[0.12em] text-ds-subtle uppercase">
            <span aria-hidden className="size-1.5 bg-ds-discovery-bold" />
            Showcases
          </p>
          <h2
            id={`${id}-title`}
            className="mp-anim mp-rise mt-space-md max-w-[46rem] text-ds-heading-4xl leading-[1.05] text-ds-default [--mp-delay:80ms]"
          >
            Full pages <span className="text-ds-subtle">ready to copy</span>
          </h2>
        </div>
        <div className="mp-anim mp-rise [--mp-delay:160ms]">
          <ArrowLink>View all showcases</ArrowLink>
        </div>
      </Reveal>

      <div
        role="tablist"
        aria-label="Showcases"
        onKeyDown={onKeyDown}
        className="mt-space-2xl grid grid-cols-3 gap-space-md lg:gap-space-xl"
      >
        {SHOWCASES.map((showcase, index) => {
          const selected = index === active
          return (
            <button
              key={showcase.tab}
              ref={element => {
                tabs.current[index] = element
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              aria-selected={selected}
              aria-controls={`${id}-panel-${index}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(index)}
              className={cn(
                'group/tab flex cursor-pointer flex-col gap-space-sm rounded-sm pb-space-xs text-left text-ds-body-lg transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--border-color-ds-focused) motion-reduce:transition-none',
                selected
                  ? 'font-semibold text-ds-default'
                  : 'text-ds-subtle hover:text-ds-default'
              )}
            >
              <span
                aria-hidden
                className="relative block h-0.5 overflow-hidden bg-(--border-color-ds-default)"
              >
                {!selected && (
                  <span className="absolute inset-y-0 left-0 w-1/3 origin-left scale-x-0 bg-(--border-color-ds-bold) transition-[scale] duration-300 ease-out group-hover/tab:scale-x-100 motion-reduce:transition-none" />
                )}
                {selected && (
                  <span
                    key={visits[index]}
                    className={cn(
                      'absolute inset-0 origin-left bg-ds-neutral-bold',
                      !reduced && 'showcase-progress'
                    )}
                    style={{
                      animationDuration: `${showcase.duration}ms`,
                      animationPlayState: running ? 'running' : 'paused',
                    }}
                    onAnimationEnd={() =>
                      select(index === SHOWCASES.length - 1 ? 0 : index + 1)
                    }
                  />
                )}
              </span>
              {showcase.tab}
            </button>
          )
        })}
      </div>

      <div className="mt-space-2xl grid">
        {SHOWCASES.map((showcase, index) => {
          const selected = index === active
          return (
            <div
              key={showcase.tab}
              role="tabpanel"
              id={`${id}-panel-${index}`}
              aria-labelledby={`${id}-tab-${index}`}
              aria-hidden={!selected || undefined}
              inert={!selected}
              className={cn(
                'col-start-1 row-start-1 grid gap-space-md transition-opacity duration-500 motion-reduce:transition-none lg:grid-cols-2 lg:gap-space-2xl',
                selected ? 'opacity-100' : 'opacity-0'
              )}
            >
              <h3 className="text-ds-heading-2xl text-ds-default">
                {showcase.title}
              </h3>
              <div>
                <p className="text-ds-body-lg text-ds-subtle">{showcase.body}</p>
                <div className="mt-space-sm">
                  <ArrowLink href={showcase.href}>{showcase.cta}</ArrowLink>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div
        ref={stage}
        className={cn(
          'relative mt-space-xl overflow-hidden rounded-3xl p-space-md sm:p-space-xl lg:p-12',
          STAGE
        )}
      >
        <div
          ref={frame}
          aria-hidden
          inert
          className="relative select-none"
          style={{ height: DESIGN.height * fit }}
        >
          {SHOWCASES.map((showcase, index) => {
            const Scene = showcase.scene
            const selected = index === active
            return (
              <div
                key={showcase.tab}
                data-running={(selected && running) || undefined}
                className={cn(
                  'scene absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none',
                  selected ? 'opacity-100' : 'opacity-0'
                )}
              >
                <div
                  className="absolute top-0 left-0 origin-top-left"
                  style={{
                    width: DESIGN.width,
                    height: DESIGN.height,
                    transform: `scale(${fit})`,
                  }}
                >
                  {near && (visits[index] > 0 || index === 0) && (
                    <Scene key={visits[index]} running={selected && running} />
                  )}
                </div>
              </div>
            )
          })}
        </div>
        {!reduced && (
          <Button
            type="button"
            variant="outlineSecondary"
            size="md"
            rounded="full"
            aria-label={
              paused
                ? 'Play the showcase slideshow'
                : 'Pause the showcase slideshow'
            }
            icon={paused ? <FiPlay aria-hidden /> : <FiPause aria-hidden />}
            onClick={() => setPaused(value => !value)}
            className="absolute right-space-md bottom-space-md z-10 bg-ds-elevation-surface shadow-ds-elevation-overlay"
          />
        )}
      </div>
    </section>
  )
}
