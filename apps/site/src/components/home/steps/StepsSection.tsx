'use client'

import { useEffect, useRef, useState } from 'react'
import type React from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { Button, useMediaQuery, useReducedMotion } from '@clera/ui'
import { cn } from '@clera/ui/utils'
import { Reveal } from '~/components/home/reveal/Reveal'
import { gsap, ScrollTrigger, useGSAP } from '~/utils/gsap'
import { startHref } from '~/content/sections'
import { ScenePanel } from '~/components/home/scene/ScenePanel'
import { BuildScene } from './scenes/BuildScene'
import { InstallScene } from './scenes/InstallScene'
import type { SceneProps } from '~/components/home/scene/useScene'
import { ThemeScene } from './scenes/ThemeScene'

const STAGE_TOP = 96
const STEP_HOLD = 700

interface Step {
  title: string
  href: string
  context: string
  bullets: [string, string][]
  scene: React.ComponentType<SceneProps>
}

const STEPS: Step[] = [
  {
    title: 'Install and import',
    href: startHref,
    context: 'about installing Clera',
    bullets: [
      ['Add the package', ' with pnpm, npm, yarn or bun.'],
      ['Import the styles once', ' at the root of your app.'],
      ['Load the fonts', ' Satoshi and JetBrains Mono for the full look.'],
    ],
    scene: InstallScene,
  },
  {
    title: 'Wrap it in the theme',
    href: '/foundations/colors/',
    context: 'about theming',
    bullets: [
      ['Add ThemeProvider', ' around your app.'],
      ['Switch light and dark', ' with data-theme, and every token follows.'],
      ['Use the ds tokens', ' in your own classes, like bg-ds-primary-bold.'],
    ],
    scene: ThemeScene,
  },
  {
    title: 'Build your first screen',
    href: '/components/',
    context: 'about the components',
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
      'relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full border font-(family-name:--font-code) text-label-sm transition-colors duration-300 motion-reduce:transition-none',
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
          <p className="text-body-md text-ds-subtle">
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
      Learn more<span className="sr-only"> {step.context}</span>
    </Button>
  </>
)

const StackedSteps: React.FC = () => (
  <ol className="mt-16 flex list-none flex-col gap-20">
    {STEPS.map((step, index) => (
      <Reveal
        key={step.title}
        as="li"
        offset={80}
        className="grid items-center gap-space-xl"
      >
        <div className="mp-anim mp-rise">
          <StepNumber index={index} />
          <h3 className="mt-space-xl text-heading-xl text-ds-default">
            {step.title}
          </h3>
          <StepDetails step={step} />
        </div>
        <ScenePanel
          restart
          scene={step.scene}
          label={step.title}
          className="mp-anim mp-rise h-[26rem] [--mp-delay:120ms] sm:h-[28rem]"
        />
      </Reveal>
    ))}
  </ol>
)

const SNAP = [0, ...STEPS.map((_, index) => (index + 0.5) / STEPS.length), 1]

const PinnedSteps: React.FC = () => {
  const track = useRef<HTMLDivElement>(null)
  const fill = useRef<HTMLSpanElement>(null)
  const trigger = useRef<ScrollTrigger | null>(null)
  const reduced = useReducedMotion()
  const [target, setTarget] = useState(0)
  const [active, setActive] = useState(0)
  const steppedAt = useRef(0)

  useGSAP(
    () => {
      const tween = gsap.fromTo(
        fill.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: track.current,
            start: `top top+=${STAGE_TOP}`,
            end: 'bottom bottom',
            scrub: reduced ? true : 0.6,
            snap: reduced
              ? undefined
              : {
                  snapTo: SNAP,
                  inertia: false,
                  duration: { min: 0.3, max: 0.8 },
                  delay: 0.12,
                  ease: 'power2.inOut',
                },
            onUpdate: self =>
              setTarget(
                Math.min(
                  STEPS.length - 1,
                  Math.floor(self.progress * STEPS.length)
                )
              ),
          },
        }
      )
      trigger.current = tween.scrollTrigger ?? null
      ScrollTrigger.refresh()
    },
    { scope: track, dependencies: [reduced], revertOnUpdate: true }
  )

  useEffect(() => {
    if (active === target) return
    const wait = Math.max(0, STEP_HOLD - (Date.now() - steppedAt.current))
    const timer = setTimeout(() => {
      steppedAt.current = Date.now()
      setActive(current => current + Math.sign(target - current))
    }, wait)
    return () => clearTimeout(timer)
  }, [active, target])

  const showStep = (index: number) => {
    const current = trigger.current
    if (!current || index === active) return
    steppedAt.current = Date.now()
    setActive(index)
    window.scrollTo({
      top: current.start + (current.end - current.start) * SNAP[index + 1],
      behavior: 'instant',
    })
  }

  return (
    <div ref={track} className="relative mt-16 h-[360vh]">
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
                      'text-heading-xl transition-colors duration-300 motion-reduce:transition-none',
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
      aria-labelledby="steps-title"
      className="mx-auto max-w-6xl px-space-md py-24 lg:pt-40 lg:pb-16"
    >
      <p className="mp-anim mp-rise flex items-center gap-space-xs text-label-sm tracking-[0.12em] text-ds-subtle uppercase">
        <span aria-hidden className="size-1.5 bg-ds-primary-bold" />
        Getting started
      </p>
      <h2
        id="steps-title"
        className="mp-anim mp-rise mt-space-md text-heading-4xl leading-[1.05] text-ds-default [--mp-delay:80ms]"
      >
        From install to first screen
        <span className="block text-ds-primary">in three steps</span>
      </h2>
      <p className="mp-anim mp-rise mt-space-md max-w-[34rem] text-body-lg text-ds-default [--mp-delay:160ms]">
        Add the package, wrap your app in the theme and start building with
        components, charts and AI patterns.
      </p>
      {pinned ? <PinnedSteps /> : <StackedSteps />}
    </Reveal>
  )
}
