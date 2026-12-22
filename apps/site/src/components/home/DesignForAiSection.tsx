import Link from 'next/link'
import type React from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { Button } from '@clera/ui'

const RIBBONS = [
  'M380 -90 C 600 110, 800 320, 790 440 C 780 535, 660 530, 560 470 C 460 410, 330 450, 240 690',
  'M40 -10 C 260 170, 660 190, 980 20',
]

const COLORS = [
  'var(--chart-ds-categorical-3)',
  'var(--chart-ds-categorical-4)',
  'var(--chart-ds-categorical-2)',
  'var(--chart-ds-categorical-1)',
]

const WASH =
  'bg-[radial-gradient(40%_60%_at_0%_0%,color-mix(in_oklab,var(--chart-ds-categorical-4)_14%,transparent),transparent),radial-gradient(45%_70%_at_0%_100%,color-mix(in_oklab,var(--chart-ds-categorical-3)_14%,transparent),transparent),radial-gradient(40%_60%_at_100%_100%,color-mix(in_oklab,var(--chart-ds-categorical-2)_12%,transparent),transparent),radial-gradient(40%_50%_at_60%_0%,color-mix(in_oklab,var(--chart-ds-categorical-1)_10%,transparent),transparent)]'

export const DesignForAiSection: React.FC = () => (
  <section aria-labelledby="ai-band-title" className="mt-space-4xl">
    <div className={`relative overflow-hidden bg-ds-elevation-surface ${WASH}`}>
      <svg
        aria-hidden
        focusable="false"
        viewBox="0 0 900 600"
        preserveAspectRatio="xMaxYMid slice"
        className="ai-ribbon pointer-events-none absolute inset-x-0 bottom-0 h-56 w-full lg:inset-y-0 lg:right-0 lg:left-1/2 lg:h-full lg:w-1/2 lg:[mask-image:linear-gradient(to_right,transparent,black_25%)]"
      >
        {RIBBONS.map((d, ribbon) =>
          COLORS.map((color, index) => (
            <path
              key={`${d}-${color}`}
              className={ribbon === 1 ? 'max-lg:hidden' : undefined}
              d={d}
              pathLength={100}
              fill="none"
              stroke={color}
              strokeWidth={90}
              strokeDasharray="25.4 74.6"
              strokeDashoffset={-index * 25}
              style={
                { '--ribbon-offset': `${-index * 25}px` } as React.CSSProperties
              }
            />
          ))
        )}
      </svg>
      <div className="relative mx-auto max-w-6xl px-space-md pt-space-4xl pb-64 lg:flex lg:min-h-[30rem] lg:items-center lg:pb-space-4xl">
        <div className="max-w-xl">
          <h2
            id="ai-band-title"
            className="text-[2.75rem] leading-none font-extrabold tracking-tight text-ds-default md:text-[4rem]"
          >
            Design for AI
          </h2>
          <p className="mt-space-md text-body-lg text-ds-default">
            Chat bubbles, prompts, streaming states and feedback patterns that
            help people understand and trust AI features.
          </p>
          <Button
            asChild
            size="lg"
            variant="outlineSecondary"
            rounded="full"
            icon={<FiArrowRight aria-hidden />}
            iconPosition="right"
            className="mt-space-lg border-ds-default bg-ds-elevation-surface"
          >
            <Link href="/ai/">Explore Clera AI</Link>
          </Button>
        </div>
      </div>
    </div>
  </section>
)
