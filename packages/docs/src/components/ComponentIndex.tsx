'use client'

import { useEffect, useState } from 'react'
import { cn } from '@ui/utils/tailwind'
import { listComponents } from '../utils/storyIndex'
import type { ComponentLink, StoryIndex } from '../utils/storyIndex'

interface ComponentIndexProps {
  list?: (index: StoryIndex) => ComponentLink[]
  linkClassName?: string
}

export const ComponentIndex = ({
  list = listComponents,
  linkClassName,
}: ComponentIndexProps) => {
  const [components, setComponents] = useState<ComponentLink[] | null>(null)

  useEffect(() => {
    let active = true
    fetch('./index.json')
      .then(res => (res.ok ? (res.json() as Promise<StoryIndex>) : null))
      .then(index => {
        if (active) setComponents(index ? list(index) : [])
      })
      .catch(() => {
        if (active) setComponents([])
      })
    return () => {
      active = false
    }
  }, [list])

  if (!components) return null

  return (
    <div className="grid grid-cols-1 gap-x-space-lg gap-y-space-md sm:grid-cols-2 md:grid-cols-3">
      {components.map(component => (
        <a
          key={component.href}
          href={component.href}
          target="_top"
          className={cn(
            'sb-unstyled text-label-xl! leading-relaxed! font-semibold! tracking-tight text-ds-default! no-underline! hover:underline! underline-offset-4',
            linkClassName
          )}
        >
          {component.name}
        </a>
      ))}
    </div>
  )
}
