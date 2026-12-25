import { revealDelay } from '@/blocks/landing/_utils/revealDelay'

export const rise = (at: number) => ({
  className: 'mp-anim mp-rise',
  style: revealDelay(at),
})
