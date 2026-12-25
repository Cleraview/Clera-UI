'use client'

import gsap from 'gsap'
import { Observer } from 'gsap/Observer'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, Observer, ScrollToPlugin, useGSAP)

if (typeof window !== 'undefined' && typeof ResizeObserver !== 'undefined') {
  let frame = 0
  let height = 0
  new ResizeObserver(() => {
    const next = document.documentElement.scrollHeight
    if (next === height) return
    height = next
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => ScrollTrigger.refresh())
  }).observe(document.body)
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
}

export { gsap, Observer, ScrollTrigger, useGSAP }
