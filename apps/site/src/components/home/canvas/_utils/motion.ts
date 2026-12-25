import type { Playback } from './playback'

const POP_EASE = 'cubic-bezier(0.34, 1.4, 0.64, 1)'
const OUT_EASE = 'cubic-bezier(0.5, 0, 0.75, 0)'
const SLIDE_EASE = 'cubic-bezier(0.65, 0, 0.35, 1)'
const CREEP_EASE = 'cubic-bezier(0.45, 0, 0.2, 1)'

const SHOWN: Keyframe = { opacity: 1, transform: 'scale(1)' }
const HIDDEN: Keyframe = { opacity: 0, transform: 'scale(0.82)' }
const FADED: Keyframe = { opacity: 0 }
const VISIBLE: Keyframe = { opacity: 1 }

const POSED = '[data-pop],[data-enter],[data-glow],[data-glow-dot],[data-morph]'

const poses = new WeakMap<Element, Animation>()

const pose = (
  el: Element,
  keyframes: Keyframe[],
  options: KeyframeAnimationOptions
) => {
  poses.get(el)?.cancel()
  const animation = el.animate(keyframes, { fill: 'both', ...options })
  poses.set(el, animation)
  return animation
}

const release = (el: Element) => {
  poses.get(el)?.cancel()
  poses.delete(el)
}

const isFade = (el: Element) =>
  el instanceof HTMLElement || el instanceof SVGElement
    ? el.dataset.pop === 'fade' || el.dataset.enter === 'fade'
    : false

const find = (root: ParentNode, selector: string) =>
  Array.from(root.querySelectorAll(selector))

export type StageMotion = ReturnType<typeof createStageMotion>

export const createStageMotion = (playback: Playback) => {
  const run = async (animations: Animation[]) => {
    await Promise.all(animations.map(animation => playback.track(animation)))
  }

  const show = (root: HTMLElement, visible: boolean) => {
    root.style.visibility = visible ? 'visible' : 'hidden'
    root.style.opacity = visible ? '1' : '0'
  }

  const reset = (root: HTMLElement) => {
    release(root)
    find(root, POSED).forEach(release)
  }

  const popIn = async (
    root: HTMLElement,
    { stagger = 80, selector = '[data-pop]', onDone = () => {} } = {}
  ) => {
    await playback.gate()
    show(root, true)
    const animations = find(root, selector).map((el, index) =>
      pose(el, isFade(el) ? [FADED, VISIBLE] : [HIDDEN, SHOWN], {
        duration: 560,
        delay: index * stagger,
        easing: isFade(el) ? 'ease-out' : POP_EASE,
      })
    )
    await run(animations)
    onDone()
    animations.forEach(animation => animation.cancel())
  }

  const popOut = async (root: HTMLElement, stagger = 70) => {
    await playback.gate()
    const items = find(root, '[data-pop]').reverse()
    await run(
      items.map((el, index) =>
        pose(el, isFade(el) ? [VISIBLE, FADED] : [SHOWN, HIDDEN], {
          duration: 320,
          delay: index * stagger,
          easing: OUT_EASE,
        })
      )
    )
  }

  const enter = async (root: ParentNode, selector: string, stagger = 0) => {
    await playback.gate()
    await run(
      find(root, selector).map((el, index) =>
        pose(el, isFade(el) ? [FADED, VISIBLE] : [HIDDEN, SHOWN], {
          duration: isFade(el) ? 320 : 520,
          delay: index * stagger,
          easing: isFade(el) ? 'ease-out' : POP_EASE,
        })
      )
    )
  }

  const slide = async (from: HTMLElement, to: HTMLElement) => {
    await playback.gate()
    const out = pose(
      from,
      [
        { opacity: 1, transform: 'translateX(0)' },
        { opacity: 0, transform: 'translateX(-22%)' },
      ],
      { duration: 800, easing: SLIDE_EASE }
    )
    show(to, true)
    const intro = find(to, '[data-intro]').map((el, index) =>
      pose(el, [HIDDEN, SHOWN], {
        duration: 520,
        delay: 380 + index * 90,
        easing: POP_EASE,
      })
    )
    await run([out, ...intro])
    show(from, false)
    release(from)
    intro.forEach(animation => animation.cancel())
  }

  const creep = async (
    root: ParentNode,
    ids: string[],
    { duration = 850, stagger = 0 } = {}
  ) => {
    await playback.gate()
    const animations = ids.flatMap((id, index) => {
      const delay = index * stagger
      const glow = root.querySelector(`[data-glow="${id}"]`)
      const dot = root.querySelector(`[data-glow-dot="${id}"]`)
      return [
        glow
          ? pose(glow, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
              duration,
              delay,
              easing: CREEP_EASE,
            })
          : null,
        dot
          ? pose(dot, [HIDDEN, SHOWN], {
              duration: 300,
              delay: delay + duration - 80,
              easing: POP_EASE,
            })
          : null,
      ].filter((animation): animation is Animation => animation !== null)
    })
    await run(animations)
  }

  const uncreep = (root: ParentNode) =>
    find(root, '[data-glow],[data-glow-dot]').forEach(release)

  const morph = async (from: Element, to: Element) => {
    await playback.gate()
    const fromRect = from.getBoundingClientRect()
    const toRect = to.getBoundingClientRect()
    const dx =
      toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2)
    const dy =
      toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2)
    await run([
      pose(
        from,
        [
          { opacity: 1, transform: 'translate(0, 0) scale(1)' },
          { opacity: 0, transform: `translate(${dx}px, ${dy}px) scale(0.3)` },
        ],
        { duration: 750, easing: SLIDE_EASE }
      ),
      pose(to, [HIDDEN, SHOWN], {
        duration: 520,
        delay: 480,
        easing: POP_EASE,
      }),
    ])
  }

  return { show, reset, popIn, popOut, enter, slide, creep, uncreep, morph }
}
