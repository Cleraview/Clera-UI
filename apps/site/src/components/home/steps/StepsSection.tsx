'use client'

import { useRef } from 'react'
import type React from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { Button } from '@clera/ui'
import { useInView } from '~/hooks/useInView'
import { startHref } from '~/content/sections'
import { DashboardPanel, InstallPanel, ThemePanel } from './panels'

interface Step {
  title: string
  href: string
  context: string
  bullets: [string, string][]
  panel: React.ReactNode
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
    panel: <InstallPanel />,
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
    panel: <ThemePanel />,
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
    panel: <DashboardPanel />,
  },
]

export const StepsSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, rootMargin: '-120px' })

  return (
    <section
      ref={ref}
      aria-labelledby="steps-title"
      data-inview={inView || undefined}
      className="reveal mx-auto max-w-6xl px-space-md py-24 lg:py-40"
    >
      <p className="flex items-center gap-space-xs text-label-sm tracking-[0.12em] text-ds-subtle uppercase">
        <span aria-hidden className="size-1.5 bg-ds-primary-bold" />
        Getting started
      </p>
      <h2
        id="steps-title"
        className="mt-space-md text-heading-4xl leading-[1.05] text-ds-default"
      >
        From install to first screen
        <span className="block text-ds-primary">in three steps</span>
      </h2>
      <p className="mt-space-md max-w-[34rem] text-body-lg text-ds-default">
        Add the package, wrap your app in the theme and start building with
        components, charts and AI patterns.
      </p>

      <ol className="mt-16 flex list-none flex-col gap-20 lg:gap-24">
        {STEPS.map((step, index) => (
          <li
            key={step.title}
            className="grid items-center gap-space-xl lg:grid-cols-[21rem_1fr] lg:gap-20"
          >
            <div>
              <span className="flex size-7 items-center justify-center rounded-full bg-ds-primary font-(family-name:--font-code) text-label-sm text-ds-primary">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-space-xl text-heading-xl text-ds-default">
                {step.title}
              </h3>
              <ul className="mt-space-lg flex list-none flex-col gap-space-md">
                {step.bullets.map(([lead, rest]) => (
                  <li key={lead} className="flex gap-space-sm">
                    <span
                      aria-hidden
                      className="mt-2.5 size-1.5 shrink-0 bg-ds-primary-bold"
                    />
                    <p className="text-body-md text-ds-subtle">
                      <strong className="font-semibold text-ds-default">
                        {lead}
                      </strong>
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
            </div>
            {step.panel}
          </li>
        ))}
      </ol>
    </section>
  )
}
