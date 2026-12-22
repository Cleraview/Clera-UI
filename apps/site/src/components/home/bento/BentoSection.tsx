'use client'

import { useRef } from 'react'
import type React from 'react'
import { FiDroplet, FiEye, FiGrid, FiHash, FiType } from 'react-icons/fi'
import { FiArrowRight } from 'react-icons/fi'
import { RiSparkling2Line } from 'react-icons/ri'
import { Button } from '@clera/ui'
import { useInView } from '~/hooks/useInView'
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
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true })

  return (
    <section
      ref={ref}
      aria-labelledby="bento-title"
      data-inview={inView || undefined}
      className="bento mx-auto max-w-6xl px-space-md py-space-4xl"
    >
      <h2
        id="bento-title"
        className="mx-auto max-w-3xl text-center text-heading-4xl text-balance text-ds-default"
      >
        Discover the system behind every screen
      </h2>

      <ul className="mt-space-2xl grid list-none grid-cols-1 gap-space-md md:grid-cols-2 lg:auto-rows-[minmax(14rem,auto)] lg:grid-cols-4">
        <li className="lg:row-span-2">
          <BentoTile
            title="Color"
            icon={<FiDroplet />}
            href="/foundations/colors/"
            previewClassName="min-h-80"
          >
            <ColorPreview />
          </BentoTile>
        </li>
        <li className="lg:col-span-2">
          <BentoTile
            title="Typography"
            icon={<FiType />}
            href="/foundations/typography/"
          >
            <TypographyPreview />
          </BentoTile>
        </li>
        <li>
          <BentoTile
            title="Clera AI"
            icon={<RiSparkling2Line />}
            href="/ai/"
            className="bg-[radial-gradient(120%_90%_at_100%_100%,color-mix(in_oklab,var(--chart-ds-categorical-2)_30%,transparent),transparent_70%),radial-gradient(90%_80%_at_0%_100%,color-mix(in_oklab,var(--chart-ds-categorical-1)_25%,transparent),transparent_70%)]"
          >
            <AiPreview />
          </BentoTile>
        </li>
        <li className="md:col-span-2">
          <BrandTile href={startHref} />
        </li>
        <li className="lg:row-span-2">
          <BentoTile title="Components" icon={<FiGrid />} href="/components/">
            <ComponentsPreview />
          </BentoTile>
        </li>
        <li className="md:col-span-2">
          <BentoTile
            title="Accessibility"
            icon={<FiEye />}
            href="/guides/accessibility/"
          >
            <AccessibilityPreview />
          </BentoTile>
        </li>
        <li>
          <BentoTile
            title="Tokens"
            icon={<FiHash />}
            previewClassName="-ml-space-lg"
            href="/foundations/colors/"
          >
            <TokensPreview />
          </BentoTile>
        </li>
      </ul>

      <div className="mt-space-2xl flex flex-wrap justify-center gap-space-sm">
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
          href="/components/"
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
    </section>
  )
}
