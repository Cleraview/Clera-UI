'use client'

import { useEffect, useState } from 'react'
import { listComponents } from '../utils/storyIndex'
import type { ComponentLink, StoryIndex } from '../utils/storyIndex'

export const ComponentIndex = () => {
  const [components, setComponents] = useState<ComponentLink[] | null>(null)

  useEffect(() => {
    let active = true
    fetch('./index.json')
      .then(res => (res.ok ? (res.json() as Promise<StoryIndex>) : null))
      .then(index => {
        if (active) setComponents(index ? listComponents(index) : [])
      })
      .catch(() => {
        if (active) setComponents([])
      })
    return () => {
      active = false
    }
  }, [])

  if (!components) return null

  return (
    <div className="grid grid-cols-1 gap-x-space-lg gap-y-space-md sm:grid-cols-2 md:grid-cols-3">
      {components.map(component => (
        <a
          key={component.href}
          href={component.href}
          target="_top"
          className="sb-unstyled text-lg! leading-relaxed! font-semibold! tracking-tight text-ds-default! no-underline! hover:underline! underline-offset-4"
        >
          {component.name}
        </a>
      ))}
    </div>
  )
}
