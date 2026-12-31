'use client'

import { useCallback, useRef, useState } from 'react'
import type React from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { Button, useMediaQuery, useReducedMotion } from '@clera/ui'
import { cn } from '@clera/ui/utils'
import { Reveal } from '~/components/home/reveal/Reveal'
import { usePinnedSteps } from '~/components/home/pinned/_hooks/usePinnedSteps'
import { gsap, ScrollTrigger, useGSAP } from '~/utils/motion/gsap'
import { docHref } from '~/content/links'
import { startHref } from '~/content/sections'
import { ScenePanel } from '~/components/home/scene/ScenePanel'
import { BuildScene } from './scenes/BuildScene'
import { InstallScene } from './scenes/InstallScene'
import type { SceneProps } from '~/components/home/scene/_hooks/useScene'
import { ThemeScene } from './scenes/ThemeScene'

interface Step {
  title: string
  href: string
  cta: string
  bullets: [string, string][]
  scene: React.ComponentType<SceneProps>
}

const STEPS: Step[] = [
  {
    title: 'Install and import',
    href: startHref,
    cta: 'Read the install guide',
    bullets: [
      ['Add the package', ' with pnpm, npm, yarn or bun.'],
      ['Import the styles once', ' at the root of your app.'],
      ['Load the fonts', ' Satoshi and JetBrains Mono for the full look.'],
    ],
    scene: InstallScene,
  },
  {
    title: 'Wrap it in the theme',
    href: docHref('Foundations/Color'),
    cta: 'Explore theming and colors',
    bullets: [
      ['Add ThemeProvider', ' around your app.'],
      ['Switch light and dark', ' with data-theme, and every token follows.'],
      ['Use the ds tokens', ' in your own classes, like bg-ds-primary-bold.'],
    ],
    scene: ThemeScene,
  },
  {
    title: 'Build your first screen',
    href: docHref('Components'),
    cta: 'Browse all components',
    bullets: [
      ['Compose components', ' from one import.'],
      ['Add charts', ' from @clera/charts that follow the same tokens.'],
      [
        'Ship accessible defaults',
        ' tested against WCAG 2.2 AA in both themes.',
      ],
    ],
    scene: BuildScene,
  },
]

const StepNumber: React.FC<{ index: number; active?: boolean }> = ({
  index,
  active = true,
}) => (
  <span
    className={cn(
      'relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full border font-(family-name:--font-code) text-ds-label-sm transition-colors duration-300 motion-reduce:transition-none',
      active
        ? 'border-ds-primary bg-ds-primary text-ds-primary'
        : 'border-ds-default bg-ds-elevation-surface text-ds-subtle'
    )}
  >
    {String(index + 1).padStart(2, '0')}
  </span>
)

const StepDetails: React.FC<{ step: Step }> = ({ step }) => (
  <>
    <ul className="mt-space-lg flex list-none flex-col gap-space-md">
      {step.bullets.map(([lead, rest]) => (
        <li key={lead} className="flex gap-space-sm">
          <span
            aria-hidden
            className="mt-2.5 size-1.5 shrink-0 bg-ds-primary-bold"
          />
          <p className="text-ds-body-md text-ds-subtle">
            <strong className="font-semibold text-ds-default">{lead}</strong>
            {rest}
          </p>
        </li>
      ))}
    </ul>
    <Button
      href={step.href}
      variant="outlineNeutral"
      hoverFill="info"
      size="lg"
      rounded="full"
      icon={<FiArrowRight />}
      iconPosition="right"
      iconTone="info"
      className="mt-space-xl"
    >
      {step.cta}
    </Button>
  </>
)

const STAGE_TOP = 80

const SlidingSteps: React.FC = () => {
  const track = useRef<HTMLDivElement>(null)
  const row = useRef<HTMLOListElement>(null)
  const bar = useRef<HTMLSpanElement>(null)
  const trigger = useRef<ScrollTrigger | null>(null)
  const current = useRef(0)
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const last = STEPS.length - 1

  useGSAP(
    () => {
      const list = row.current
      if (!list) return
      const distance = () => list.scrollWidth - list.clientWidth
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: track.current,
          start: `top top+=${STAGE_TOP}`,
          end: 'bottom bottom',
          scrub: reduced ? true : 0.6,
          invalidateOnRefresh: true,
          snap: {
            snapTo: (value, self) => {
              const raw = value * last
              const index =
                (self?.direction ?? 1) > 0
                  ? Math.ceil(raw - 0.2)
                  : Math.floor(raw + 0.2)
              return Math.min(last, Math.max(0, index)) / last
            },
            duration: reduced ? 0 : { min: 0.2, max: 0.5 },
            delay: 0.1,
            inertia: false,
            ease: 'power2.inOut',
          },
          onUpdate: self => {
            const index = Math.round(self.progress * last)
            if (index === current.current) return
            current.current = index
            setActive(index)
          },
        },
      })
      timeline
        .to(list, { x: () => -distance(), ease: 'none' }, 0)
        .fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0)
      trigger.current = timeline.scrollTrigger ?? null
      ScrollTrigger.refresh()
    },
    { scope: track, dependencies: [reduced, last], revertOnUpdate: true }
  )

  const show = useCallback(
    (index: number) => {
      const st = trigger.current
      if (!st || index === current.current) return
      gsap.to(window, {
        scrollTo: {
          y: st.start + ((st.end - st.start) * index) / last,
          autoKill: false,
        },
        duration: reduced ? 0 : 0.6,
        ease: 'power2.inOut',
        overwrite: true,
      })
    },
    [last, reduced]
  )

  return (
    <div ref={track} className="relative mt-space-2xl h-[260svh]">
      <div className="sticky top-20 flex h-[calc(100svh-6rem)] flex-col gap-space-lg pb-space-md">
        <div className="flex items-center gap-space-md">
          <ol className="flex list-none gap-space-sm">
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <button
                  type="button"
                  aria-current={index === active ? 'step' : undefined}
                  aria-label={step.title}
                  onClick={() => show(index)}
                  className={cn(
                    'flex cursor-pointer items-center gap-space-sm rounded-full text-ds-label-md transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--border-color-ds-focused) motion-reduce:transition-none',
                    index === active
                      ? 'text-ds-default'
                      : 'text-ds-subtle hover:text-ds-default'
                  )}
                >
                  <StepNumber index={index} active={index <= active} />
                </button>
              </li>
            ))}
          </ol>
          <span
            aria-hidden
            className="relative h-px flex-1 overflow-hidden bg-(--border-color-ds-default)"
          >
            <span
              ref={bar}
              className="absolute inset-0 origin-left bg-ds-primary-bold"
            />
          </span>
        </div>
        <ol
          ref={row}
          className="flex min-h-0 flex-1 list-none gap-space-lg will-change-transform"
        >
          {STEPS.map((step, index) => {
            const current = index === active
            return (
              <li
                key={step.title}
                onFocus={() => show(index)}
                className={cn(
                  'flex w-full shrink-0 flex-col gap-space-lg transition-opacity duration-500 motion-reduce:transition-none',
                  !current && 'opacity-40'
                )}
              >
                <div>
                  <h3 className="text-ds-heading-xl text-ds-default">
                    {step.title}
                  </h3>
                  <StepDetails step={step} />
                </div>
                <ScenePanel
                  restart
                  scene={step.scene}
                  label={step.title}
                  active={current}
                  className="min-h-48 flex-1"
                />
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}

const PinnedSteps: React.FC = () => {
  const { track, fill, active, show: showStep } = usePinnedSteps(STEPS.length)

  return (
    <div ref={track} className="relative mt-16 h-[250vh]">
      <div className="sticky top-24 grid h-[calc(100vh-8rem)] max-h-[46rem] grid-cols-[21rem_1fr] items-center gap-20">
        <ol className="relative flex list-none flex-col gap-space-xl">
          <span
            aria-hidden
            className="absolute top-3.5 bottom-3.5 left-3.5 w-px -translate-x-1/2 overflow-hidden bg-(--border-color-ds-default)"
          >
            <span
              ref={fill}
              className="block h-full origin-top bg-ds-primary-bold"
            />
          </span>
          {STEPS.map((step, index) => {
            const current = index === active
            return (
              <li
                key={step.title}
                aria-current={current ? 'step' : undefined}
                onFocus={() => showStep(index)}
                className="grid grid-cols-[1.75rem_1fr] gap-x-space-md"
              >
                <StepNumber index={index} active={current} />
                <div>
                  <h3
                    className={cn(
                      'text-ds-heading-xl transition-colors duration-300 motion-reduce:transition-none',
                      current ? 'text-ds-default' : 'text-ds-subtle'
                    )}
                  >
                    {step.title}
                  </h3>
                  <div
                    className={cn(
                      'grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                      current
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    )}
                  >
                    <div className="-m-1 min-h-0 overflow-hidden p-1">
                      <StepDetails step={step} />
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
        <div className="relative h-full max-h-[34rem]">
          {STEPS.map((step, index) => {
            const current = index === active
            return (
              <div
                key={step.title}
                aria-hidden={current ? undefined : true}
                inert={!current}
                className={cn(
                  'absolute inset-0 transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                  current
                    ? 'translate-y-0 opacity-100'
                    : 'pointer-events-none translate-y-6 opacity-0'
                )}
              >
                <ScenePanel
                  restart
                  scene={step.scene}
                  label={step.title}
                  active={current}
                  className="size-full"
                />
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export const StepsSection: React.FC = () => {
  const pinned = useMediaQuery('(min-width: 1024px)')

  return (
    <Reveal
      as="section"
      id="getting-started"
      aria-labelledby="steps-title"
      className="overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl px-space-md py-space-xl md:py-24 lg:pt-40 lg:pb-16">
        <p className="mp-anim mp-rise flex items-center gap-space-xs text-ds-label-sm tracking-[0.12em] text-ds-subtle uppercase">
          <span aria-hidden className="size-1.5 bg-ds-primary-bold" />
          Getting started
        </p>
        <h2
          id="steps-title"
          className="mp-anim mp-rise mt-space-md text-ds-heading-4xl leading-[1.05] text-ds-default [--mp-delay:80ms]"
        >
          From install to first screen
          <span className="block text-ds-primary">in three steps</span>
        </h2>
        <p className="mp-anim mp-rise mt-space-md max-w-[34rem] text-ds-body-lg text-ds-default [--mp-delay:160ms]">
          Add the package, wrap your app in the theme and start building with
          components, charts and AI patterns.
        </p>
        {pinned ? <PinnedSteps /> : <SlidingSteps />}
      </div>
    </Reveal>
  )
}
