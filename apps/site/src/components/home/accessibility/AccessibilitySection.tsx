'use client'

import { useId } from 'react'
import type React from 'react'
import { FiArrowRight } from 'react-icons/fi'
import Link from 'next/link'
import { useMediaQuery } from '@clera/ui'
import { cn } from '@clera/ui/utils'
import { usePinnedSteps } from '~/components/home/pinned/_hooks/usePinnedSteps'
import { Reveal } from '~/components/home/reveal/Reveal'
import { docHref } from '~/content/links'
import { ScenePanel } from '~/components/home/scene/ScenePanel'
import type { SceneProps } from '~/components/home/scene/_hooks/useScene'
import { ContrastScene } from './scenes/ContrastScene'
import { KeyboardScene } from './scenes/KeyboardScene'
import { ReaderScene } from './scenes/ReaderScene'

interface Point {
  title: string
  body: string
  scene: React.ComponentType<SceneProps>
}

const POINTS: Point[] = [
  {
    title: 'Contrast that holds up',
    body: 'Text and controls meet WCAG 2.2 AA contrast in light and dark, so nothing fades away when the theme changes.',
    scene: ContrastScene,
  },
  {
    title: 'Every control by keyboard',
    body: 'Tab through any screen with a visible focus ring, then press Space or Enter to act. No mouse needed.',
    scene: KeyboardScene,
  },
  {
    title: 'Clear to screen readers',
    body: 'Names, roles, states and errors are announced, and every story is checked with axe.',
    scene: ReaderScene,
  },
]

const PANEL =
  'relative overflow-hidden rounded-3xl border border-ds-default bg-ds-elevation-surface-sunken'

const DOTS =
  'pointer-events-none absolute inset-0 bg-[radial-gradient(var(--border-color-ds-bold)_1.5px,transparent_1.5px)] [background-size:22px_22px] [mask-image:linear-gradient(to_right,black_30%,transparent_75%)]'

const ScenePanelDark: React.FC<{
  point: Point
  active?: boolean
  className?: string
}> = ({ point, active = true, className }) => (
  <div data-theme="dark" className={cn(PANEL, className)}>
    <div aria-hidden className={DOTS} />
    <ScenePanel
      restart
      surface={false}
      scene={point.scene}
      label={point.title}
      active={active}
      className="size-full"
    />
  </div>
)

const Header: React.FC = () => (
  <div>
    <p className="mp-anim mp-rise flex items-center gap-space-xs text-ds-label-sm tracking-[0.12em] text-ds-subtle uppercase">
      <span aria-hidden className="size-1.5 bg-ds-info-bold" />
      Accessibility
    </p>
    <h2
      id="a11y-band-title"
      className="mp-anim mp-rise mt-space-md text-ds-heading-4xl leading-[1.05] text-ds-default [--mp-delay:80ms]"
    >
      Accessible
      <span className="block text-ds-info">by default</span>
    </h2>
    <p className="mp-anim mp-rise mt-space-md max-w-[30rem] text-ds-body-lg text-ds-default [--mp-delay:160ms]">
      Every component ships with the hard parts done, so everyone using your
      product can get their work done.
    </p>
  </div>
)

const GuideLink: React.FC<{ className?: string }> = ({ className }) => (
  <li className={cn('border-t border-ds-default pt-space-md', className)}>
    <Link
      href={docHref('Foundations/Accessibility')}
      className="group/guide inline-flex items-center gap-space-xs rounded-sm text-ds-body-lg font-semibold text-ds-default decoration-2 underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--border-color-ds-focused)"
    >
      Read the accessibility guide
      <FiArrowRight
        aria-hidden
        className="size-4 transition-transform duration-200 group-hover/guide:translate-x-0.5 motion-reduce:transition-none"
      />
    </Link>
  </li>
)

const PinnedPoints: React.FC = () => {
  const { track, active, show } = usePinnedSteps(POINTS.length)
  const id = useId()

  return (
    <div ref={track} className="relative h-[220vh]">
      <div className="sticky top-24 grid h-[calc(100vh-8rem)] max-h-[44rem] grid-cols-[22rem_1fr] gap-16">
        <div className="flex flex-col justify-between">
          <Header />
          <div>
            <ol className="mp-anim mp-rise list-none [--mp-delay:320ms]">
              {POINTS.map((point, index) => {
                const current = index === active
                const body = `${id}-${index}`
                return (
                  <li
                    key={point.title}
                    className="border-t border-ds-default py-space-md"
                  >
                    <h3>
                      <button
                        type="button"
                        aria-expanded={current}
                        aria-controls={body}
                        onClick={() => show(index)}
                        className={cn(
                          'w-full cursor-pointer rounded-sm text-left text-ds-heading-xl transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--border-color-ds-focused) motion-reduce:transition-none',
                          current
                            ? 'text-ds-default'
                            : 'text-ds-subtle hover:text-ds-default'
                        )}
                      >
                        {point.title}
                      </button>
                    </h3>
                    <div
                      id={body}
                      inert={!current}
                      className={cn(
                        'grid transition-[grid-template-rows,opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                        current
                          ? 'translate-y-0 grid-rows-[1fr] opacity-100'
                          : 'translate-y-2 grid-rows-[0fr] opacity-0'
                      )}
                    >
                      <p className="min-h-0 overflow-hidden pt-space-xs text-ds-body-md text-ds-subtle">
                        {point.body}
                      </p>
                    </div>
                  </li>
                )
              })}
              <GuideLink />
            </ol>
          </div>
        </div>
        <div data-theme="dark" className={cn(PANEL, 'h-full')}>
          <div aria-hidden className={DOTS} />
          {POINTS.map((point, index) => {
            const current = index === active
            return (
              <div
                key={point.title}
                aria-hidden={current ? undefined : true}
                inert={!current}
                className={cn(
                  'absolute inset-0 transition-opacity duration-500 ease-in-out motion-reduce:transition-none',
                  current ? 'opacity-100' : 'pointer-events-none opacity-0'
                )}
              >
                <ScenePanel
                  restart
                  surface={false}
                  scene={point.scene}
                  label={point.title}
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

const StackedPoints: React.FC = () => (
  <>
    <Header />
    <ol className="mt-space-2xl flex list-none flex-col gap-16">
      {POINTS.map(point => (
        <Reveal key={point.title} as="li">
          <div className="mp-anim mp-rise border-t border-ds-default pt-space-md">
            <h3 className="text-ds-heading-xl text-ds-default">{point.title}</h3>
            <p className="mt-space-xs text-ds-body-md text-ds-subtle">
              {point.body}
            </p>
          </div>
          <ScenePanelDark
            point={point}
            className="mp-anim mp-rise mt-space-lg h-[38rem] [--mp-delay:120ms]"
          />
        </Reveal>
      ))}
      <GuideLink />
    </ol>
  </>
)

export const AccessibilitySection: React.FC = () => {
  const pinned = useMediaQuery('(min-width: 1024px)')

  return (
    <Reveal
      as="section"
      id="accessibility"
      aria-labelledby="a11y-band-title"
      className="mx-auto max-w-6xl px-space-md py-space-xl md:py-24 lg:pt-32 lg:pb-16"
    >
      {pinned ? <PinnedPoints /> : <StackedPoints />}
    </Reveal>
  )
}
