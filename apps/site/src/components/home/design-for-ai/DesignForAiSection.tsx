import type React from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { Button } from '@clera/ui'
import { Reveal } from '~/components/home/reveal/Reveal'
import { AiRibbons } from './AiRibbons'
import './design-for-ai.style.css'

const WASH =
  'bg-[radial-gradient(40%_60%_at_0%_0%,color-mix(in_oklab,var(--chart-ds-categorical-4)_14%,transparent),transparent),radial-gradient(45%_70%_at_0%_100%,color-mix(in_oklab,var(--chart-ds-categorical-3)_14%,transparent),transparent),radial-gradient(40%_60%_at_100%_100%,color-mix(in_oklab,var(--chart-ds-categorical-2)_12%,transparent),transparent),radial-gradient(40%_50%_at_60%_0%,color-mix(in_oklab,var(--chart-ds-categorical-1)_10%,transparent),transparent)]'

export const DesignForAiSection: React.FC = () => (
  <section aria-labelledby="ai-band-title" className="mt-space-4xl">
    <div className={`relative overflow-hidden bg-ds-elevation-surface ${WASH}`}>
      <AiRibbons />
      <div className="relative mx-auto max-w-6xl px-space-md pt-space-4xl pb-space-4xl md:pb-64 lg:flex lg:min-h-[30rem] lg:items-center lg:pb-space-4xl">
        <Reveal offset={80} className="max-w-xl">
          <h2
            id="ai-band-title"
            className="mp-anim mp-rise text-[2.75rem] leading-none font-extrabold tracking-tight text-ds-default md:text-[4rem]"
          >
            Design for AI
          </h2>
          <p className="mp-anim mp-rise mt-space-md text-body-lg text-ds-default [--mp-delay:120ms]">
            Chat bubbles, prompts, streaming states and feedback patterns that
            help people understand and trust AI features.
          </p>
          <Button
            href="/ai/"
            variant="outlineNeutral"
            hoverFill="warning"
            size="xl"
            rounded="full"
            icon={<FiArrowRight />}
            iconPosition="right"
            iconTone="warning"
            className="mp-anim mp-rise mt-space-lg [--mp-delay:240ms]"
          >
            Explore Clera AI
          </Button>
        </Reveal>
      </div>
    </div>
  </section>
)
