import Link from 'next/link'
import type React from 'react'
import { FiPlus } from 'react-icons/fi'
import { Card } from '@clera/ui'

const corners = [
  'top-space-md left-space-md',
  'top-space-md right-space-md',
  'bottom-space-md left-space-md',
  'bottom-space-md right-space-md',
]

export const BrandTile: React.FC<{ href: string }> = ({ href }) => (
  <Card
    roundedSize="lg"
    padding="lg"
    paddingAxis="all"
    link={href}
    linkAs={Link}
    linkLabel="The Clera Design System"
    className="flex h-full min-h-44 items-center justify-center bg-ds-primary-bold text-ds-inverse"
  >
    <Card.Content className="flex flex-1 items-center justify-center">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-space-lg border border-current/25 [background-image:linear-gradient(to_right,color-mix(in_oklab,currentColor_18%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,currentColor_18%,transparent)_1px,transparent_1px)] [background-size:32px_32px]"
      />
      {corners.map(position => (
        <FiPlus
          key={position}
          aria-hidden
          className={`pointer-events-none absolute size-5 opacity-80 ${position}`}
        />
      ))}
      <h3 className="relative text-center text-ds-heading-3xl text-balance decoration-2 underline-offset-4 group-hover/card:underline group-has-[>a:focus-visible]/card:underline">
        The Clera Design System
      </h3>
    </Card.Content>
  </Card>
)
