import Link from 'next/link'
import type React from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { Button } from '@clera/ui'
import { cn } from '@clera/ui/utils'
import { InstallCommand } from '~/components/home/hero/InstallCommand'
import { Reveal } from '~/components/home/reveal/Reveal'
import { WASH } from '~/components/home/_utils/wash'
import { sections, startHref } from '~/content/sections'

export const ClosingSection: React.FC = () => {
  const components = sections.find(section => section.name === 'Components')

  return (
    <section
      id="start-building"
      aria-labelledby="closing-title"
      className={cn('relative overflow-hidden bg-ds-elevation-surface', WASH)}
    >
      <Reveal
        offset={80}
        className="mx-auto flex max-w-6xl flex-col items-center px-space-md py-24 text-center lg:py-32"
      >
        <h2
          id="closing-title"
          className="mp-anim mp-rise max-w-3xl text-heading-4xl leading-[1.05] text-ds-default"
        >
          Start building <span className="text-ds-primary">with Clera.</span>
        </h2>
        <p className="mp-anim mp-rise mt-space-md max-w-[34rem] text-body-lg text-ds-subtle [--mp-delay:80ms]">
          One package for components, charts and design tokens that stay
          accessible in light and dark.
        </p>
        <div className="mp-anim mp-rise mt-space-xl flex flex-wrap justify-center gap-space-sm [--mp-delay:160ms]">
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
        <div className="mp-anim mp-rise mt-space-lg [--mp-delay:240ms]">
          <InstallCommand />
        </div>
      </Reveal>
    </section>
  )
}
