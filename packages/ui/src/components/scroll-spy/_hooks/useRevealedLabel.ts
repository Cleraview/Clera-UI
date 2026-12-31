import { type HTMLAttributes, useEffect, useState } from 'react'

export const useRevealedLabel = () => {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  const revealProps: HTMLAttributes<HTMLElement> = {
    onPointerEnter: event => {
      if (event.pointerType !== 'touch') setIsOpen(true)
    },
    onPointerLeave: () => setIsOpen(false),
    onFocus: event => {
      if (event.target.matches(':focus-visible')) setIsOpen(true)
    },
    onBlur: () => setIsOpen(false),
  }

  return { isOpen, revealProps }
}
