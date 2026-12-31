import {
  type HTMLAttributes,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from 'react'
import { useMagnifiedTicks } from './useMagnifiedTicks'

export const useTicksPanel = (panelRef: RefObject<HTMLElement | null>) => {
  const [isPointed, setIsPointed] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const isTouch = useRef(false)
  const isOpeningTap = useRef(false)
  const { follow, refresh, reset } = useMagnifiedTicks(panelRef)
  const isOpen = isPointed || isFocused

  useEffect(() => {
    if (!isOpen) return
    const close = () => {
      setIsPointed(false)
      setIsFocused(false)
      reset()
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    const closeOnOutsidePress = (event: PointerEvent) => {
      if (!panelRef.current?.contains(event.target as Node)) close()
    }
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOnOutsidePress)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOnOutsidePress)
    }
  }, [isOpen, panelRef, reset])

  const panelProps: HTMLAttributes<HTMLDivElement> = {
    onPointerEnter: event => {
      if (event.pointerType !== 'touch') setIsPointed(true)
    },
    onPointerMove: event => {
      if (event.pointerType !== 'touch') follow(event.clientY)
    },
    onPointerLeave: event => {
      if (event.pointerType === 'touch') return
      setIsPointed(false)
      reset()
    },
    onPointerDown: event => {
      isTouch.current = event.pointerType === 'touch'
      isOpeningTap.current = isTouch.current && !isOpen
    },
    onClickCapture: event => {
      if (!isOpeningTap.current) return
      isOpeningTap.current = false
      event.preventDefault()
      event.stopPropagation()
      setIsPointed(true)
    },
    onClick: event => {
      if (!isTouch.current || !event.defaultPrevented) return
      setIsPointed(false)
    },
    onFocus: event => {
      if (event.target.matches(':focus-visible')) setIsFocused(true)
    },
    onBlur: event => {
      if (event.currentTarget.contains(event.relatedTarget)) return
      setIsFocused(false)
    },
    onTransitionEnd: event => {
      if (event.propertyName === 'min-height') refresh()
    },
  }

  return { isOpen, panelProps }
}
