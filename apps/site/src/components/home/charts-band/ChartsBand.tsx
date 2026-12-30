import type React from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { Button } from '@clera/ui'
import { Reveal } from '~/components/home/reveal/Reveal'
import { docHref } from '~/content/links'
import { ChartsScenePanel } from './ChartsScenePanel'
import './charts-band.style.css'

const WASH =
  'bg-[radial-gradient(45%_70%_at_100%_0%,color-mix(in_oklab,var(--chart-ds-categorical-2)_14%,transparent),transparent),radial-gradient(45%_70%_at_0%_100%,color-mix(in_oklab,var(--chart-ds-categorical-1)_14%,transparent),transparent),radial-gradient(40%_60%_at_40%_0%,color-mix(in_oklab,var(--chart-ds-categorical-5)_10%,transparent),transparent)]'

export const ChartsBand: React.FC = () => (
  <section id="charts" aria-labelledby="charts-band-title">
    <div className={`relative overflow-hidden bg-ds-elevation-surface ${WASH}`}>
      <div className="relative mx-auto grid max-w-6xl items-center gap-space-2xl px-space-md py-space-xl md:py-space-4xl lg:min-h-[36rem] lg:grid-cols-[1fr_26rem] lg:gap-20">
        <div className="relative h-[24rem] lg:h-[30rem]">
          <div aria-hidden className="charts-grid absolute -inset-space-xl" />
          <ChartsScenePanel className="size-full" />
        </div>
        <Reveal className="max-lg:row-start-1">
          <p className="mp-anim mp-rise flex items-center gap-space-xs text-ds-label-sm tracking-[0.12em] text-ds-subtle uppercase">
            <span aria-hidden className="size-1.5 bg-ds-success-bold" />
            Clera Charts
          </p>
          <h2
            id="charts-band-title"
            className="mp-anim mp-rise mt-space-md text-[2.75rem] leading-none font-extrabold tracking-tight text-ds-default [--mp-delay:80ms] md:text-[4rem]"
          >
            Charts in your colors
          </h2>
          <p className="mp-anim mp-rise mt-space-md text-ds-body-lg text-ds-default [--mp-delay:160ms]">
            Bar, line, pie and more on Apache ECharts. They read the same tokens
            as your components, so light and dark just work.
          </p>
          <Button
            href={docHref('Charts/Overview')}
            variant="outlineNeutral"
            hoverFill="success"
            size="xl"
            rounded="full"
            icon={<FiArrowRight />}
            iconPosition="right"
            iconTone="success"
            className="mp-anim mp-rise mt-space-lg [--mp-delay:240ms]"
          >
            Explore charts
          </Button>
        </Reveal>
      </div>
    </div>
  </section>
)
