import Link from 'next/link'
import type React from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { Button } from '@clera/ui'
import { sections, startHref } from '~/content/sections'
import { HeroMotionProvider, HeroPauseButton } from './HeroMotion'
import { HeroRotatingLine } from './HeroRotatingLine'
import { InstallCommand } from './InstallCommand'
import './hero.style.css'

export const HomeHero: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  const components = sections.find(section => section.name === 'Components')

  return (
    <section
      id="home-hero"
      aria-labelledby="home-title"
      className="relative isolate overflow-clip"
    >
      <HeroMotionProvider>
        <div aria-hidden className="home-dots absolute inset-0 -z-10" />
        <div className="mx-auto flex max-w-5xl flex-col items-center px-space-xl pt-space-4xl pb-space-2xl text-center md:pt-[7rem]">
          <h1
            id="home-title"
            className="text-[2.75rem] leading-[1.02] font-bold tracking-tight text-balance text-ds-default md:text-[4.5rem]"
          >
            Build the interface.
            <br />
            <HeroRotatingLine />
          </h1>
          <p className="mt-space-lg max-w-2xl text-body-xl text-balance text-ds-subtle">
            React components, charts and design tokens. Every component meets
            WCAG 2.2 AA in light and dark, so your users get the same experience
            you designed.
          </p>
          <div className="mt-space-xl flex flex-wrap justify-center gap-space-sm">
            {startHref ? (
              <Button
                asChild
                variant="primary"
                rounded="full"
                size="lg"
                className="decoration-from-font underline-offset-4 hover:underline focus-visible:underline"
              >
                <Link href={`/${startHref}/`}>Get started</Link>
              </Button>
            ) : null}
            {components ? (
              <Button
                href={components.href}
                variant="outlineNeutral"
                hoverFill="neutral"
                size="lg"
                rounded="full"
                icon={<FiArrowRight />}
                iconPosition="right"
                iconTone="default"
              >
                Browse components
              </Button>
            ) : null}
          </div>
          <div className="mt-space-lg">
            <InstallCommand />
          </div>
          <HeroPauseButton className="mt-space-lg md:hidden" />
        </div>
        {children}
      </HeroMotionProvider>
    </section>
  )
}
