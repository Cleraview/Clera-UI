import type React from 'react'
import { ComingSoonBadge } from '~/components/layout/ComingSoonBadge'
import { Reveal } from '~/components/home/reveal/Reveal'
import { WASH } from '~/components/home/_utils/wash'
import { AiRibbons } from './AiRibbons'
import './design-for-ai.style.css'

export const DesignForAiSection: React.FC = () => (
  <section
    id="design-for-ai"
    aria-labelledby="ai-band-title"
    className="mt-space-xl md:mt-space-4xl"
  >
    <div className={`relative overflow-hidden bg-ds-elevation-surface ${WASH}`}>
      <AiRibbons />
      <div className="relative mx-auto max-w-6xl px-space-md py-space-xl md:pt-space-4xl md:pb-64 lg:flex lg:min-h-[30rem] lg:items-center lg:pb-space-4xl">
        <Reveal className="max-w-xl">
          <h2
            id="ai-band-title"
            className="mp-anim mp-rise text-[2.75rem] leading-none font-extrabold tracking-tight text-ds-default md:text-[4rem]"
          >
            Design for AI
          </h2>
          <p className="mp-anim mp-rise mt-space-md text-ds-body-lg text-ds-default [--mp-delay:120ms]">
            Chat bubbles, prompts, streaming states and feedback patterns that
            help people understand and trust AI features.
          </p>
          <p className="mp-anim mp-rise mt-space-lg flex items-center gap-space-sm text-ds-body-lg text-ds-default [--mp-delay:240ms]">
            <ComingSoonBadge />
            Clera AI components are on the way.
          </p>
        </Reveal>
      </div>
    </div>
  </section>
)
