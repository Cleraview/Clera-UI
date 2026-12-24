'use client'

import type React from 'react'
import { FiDroplet, FiEye, FiGrid, FiHash, FiType } from 'react-icons/fi'
import { FiArrowRight } from 'react-icons/fi'
import { RiSparkling2Line } from 'react-icons/ri'
import { Button } from '@clera/ui'
import { Reveal } from '~/components/home/reveal/Reveal'
import { docHref } from '~/content/links'
import { startHref } from '~/content/sections'
import { BentoTile } from './BentoTile'
import { BrandTile } from './BrandTile'
import { ColorPreview } from './tiles/ColorPreview'
import {
  AccessibilityPreview,
  AiPreview,
  ComponentsPreview,
  TokensPreview,
  TypographyPreview,
} from './tiles/previews'

export const BentoSection: React.FC = () => {
  return (
    <Reveal
      as="section"
      id="foundations"
      aria-labelledby="bento-title"
      offset={80}
      className="mx-auto max-w-6xl px-space-md py-space-4xl"
    >
      <h2
        id="bento-title"
        className="mp-anim mp-rise mx-auto max-w-3xl text-center text-heading-4xl text-balance text-ds-default"
      >
        Discover the system behind every screen
      </h2>

      <ul className="mt-space-2xl grid list-none grid-cols-1 gap-space-md md:grid-cols-2 lg:auto-rows-[minmax(14rem,auto)] lg:grid-cols-4">
        <li className="mp-anim mp-rise [--mp-delay:100ms] lg:row-span-2">
          <BentoTile
            title="Color"
            icon={<FiDroplet />}
            href={docHref('Foundations/Color')}
            previewClassName="min-h-80"
          >
            <ColorPreview />
          </BentoTile>
        </li>
        <li className="mp-anim mp-rise [--mp-delay:170ms] lg:col-span-2">
          <BentoTile
            title="Typography"
            icon={<FiType />}
            href={docHref('Foundations/Typography')}
          >
            <TypographyPreview />
          </BentoTile>
        </li>
        <li className="mp-anim mp-rise [--mp-delay:240ms]">
          <BentoTile
            title="Clera AI"
            icon={<RiSparkling2Line />}
            className="bg-[radial-gradient(120%_90%_at_100%_100%,color-mix(in_oklab,var(--chart-ds-categorical-2)_30%,transparent),transparent_70%),radial-gradient(90%_80%_at_0%_100%,color-mix(in_oklab,var(--chart-ds-categorical-1)_25%,transparent),transparent_70%)]"
          >
            <AiPreview />
          </BentoTile>
        </li>
        <li className="mp-anim mp-rise [--mp-delay:310ms] md:col-span-2">
          <BrandTile href={startHref} />
        </li>
        <li className="mp-anim mp-rise [--mp-delay:380ms] lg:row-span-2">
          <BentoTile
            title="Components"
            icon={<FiGrid />}
            href={docHref('Components')}
          >
            <ComponentsPreview />
          </BentoTile>
        </li>
        <li className="mp-anim mp-rise [--mp-delay:450ms] md:col-span-2">
          <BentoTile
            title="Accessibility"
            icon={<FiEye />}
            href={docHref('Foundations/Accessibility')}
          >
            <AccessibilityPreview />
          </BentoTile>
        </li>
        <li className="mp-anim mp-rise [--mp-delay:520ms]">
          <BentoTile
            title="Tokens"
            icon={<FiHash />}
            previewClassName="-ml-space-lg"
            href={docHref('Foundations/Tokens/Design Tokens')}
          >
            <TokensPreview />
          </BentoTile>
        </li>
      </ul>

      <div className="mp-anim mp-rise mt-space-2xl flex flex-wrap justify-center gap-space-sm [--mp-delay:300ms]">
        <Button
          href={startHref}
          variant="outlineNeutral"
          hoverFill="info"
          size="xl"
          rounded="full"
          icon={<FiArrowRight />}
          iconPosition="right"
          iconTone="info"
        >
          Get started
        </Button>
        <Button
          href={docHref('Components')}
          variant="outlineNeutral"
          hoverFill="info"
          size="xl"
          rounded="full"
          icon={<FiArrowRight />}
          iconPosition="right"
          iconTone="info"
        >
          Browse components
        </Button>
      </div>
    </Reveal>
  )
}
