import {
  CANVAS_BACKGROUNDS,
  swatchBackground,
} from '@/blocks/canvas/_utils/canvasBackground'
import { BACKGROUND_OPTIONS } from '@/blocks/canvas/_utils/canvasOptions'

const HARDCODED_COLOR = /#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i

describe('blocks/canvas/canvasBackground', () => {
  it('has a style for every background option', () => {
    BACKGROUND_OPTIONS.forEach(option => {
      expect(CANVAS_BACKGROUNDS[option.value]).toBeDefined()
    })
  })

  it('takes every color from a design token', () => {
    Object.values(CANVAS_BACKGROUNDS).forEach(style => {
      const colors = `${style.backgroundColor} ${style.backgroundImage ?? ''}`
      expect(colors).not.toMatch(HARDCODED_COLOR)
      expect(colors).toContain('var(--')
    })
  })

  it('keeps the surface background plain', () => {
    expect(CANVAS_BACKGROUNDS.surface.backgroundImage).toBeUndefined()
  })
})

describe('blocks/canvas/swatchBackground', () => {
  it('shrinks the patterns so they show in a small swatch', () => {
    expect(swatchBackground('checker').backgroundSize).toBe('8px 8px')
    expect(swatchBackground('dots').backgroundSize).toBe('5px 5px')
    expect(swatchBackground('surface')).toEqual(CANVAS_BACKGROUNDS.surface)
  })
})
