import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import { AspectRatio } from '@/components/aspect-ratio'
import type { AspectRatioProps } from '@/components/aspect-ratio'

const renderBox = (props: AspectRatioProps = {}) => {
  render(
    <AspectRatio data-testid="box" {...props}>
      <img src="/office.jpg" alt="Office" />
    </AspectRatio>
  )
  return screen.getByTestId('box')
}

describe('components/AspectRatio', () => {
  it('is 16:9, covers and has square corners by default', () => {
    const box = renderBox()
    expect(box).toHaveClass('aspect-video', 'rounded-none', 'overflow-hidden')
    expect(box.className).toContain(':object-cover')
    expect(box).toContainElement(screen.getByAltText('Office'))
  })

  it.each([
    ['square', 'aspect-square'],
    ['video', 'aspect-video'],
    ['photo', 'aspect-[4/3]'],
    ['portrait', 'aspect-[3/4]'],
    ['wide', 'aspect-[21/9]'],
  ] as const)('maps ratio %s to %s', (ratio, className) => {
    const box = renderBox({ ratio })
    expect(box).toHaveClass(className)
    expect(box.style.getPropertyValue('--ds-aspect-ratio')).toBe('')
  })

  it('takes any number as the ratio', () => {
    const box = renderBox({ ratio: 1.91 })
    expect(box).toHaveClass('aspect-(--ds-aspect-ratio)')
    expect(box.style.getPropertyValue('--ds-aspect-ratio')).toBe('1.91')
  })

  it('shows the whole media with fit contain', () => {
    const box = renderBox({ fit: 'contain' })
    expect(box.className).toContain(':object-contain')
    expect(box.className).not.toContain(':object-cover')
  })

  it('rounds the corners', () => {
    expect(renderBox({ rounded: 'md' })).toHaveClass('rounded-md')
  })

  it.each(['wide', 1.91] as const)(
    'is always a round square with shape circle, even with ratio %s',
    ratio => {
      const box = renderBox({ shape: 'circle', ratio, rounded: 'md' })
      expect(box).toHaveClass('aspect-square', 'rounded-full')
      expect(box).not.toHaveClass('aspect-[21/9]')
      expect(box).not.toHaveClass('aspect-(--ds-aspect-ratio)')
      expect(box).not.toHaveClass('rounded-md')
    }
  )

  it('keeps the ratio with shape ellipse', () => {
    const box = renderBox({ shape: 'ellipse', ratio: 'photo', rounded: 'md' })
    expect(box).toHaveClass('aspect-[4/3]', 'rounded-[50%]')
    expect(box).not.toHaveClass('rounded-md')
  })

  it('lets className replace the shape', () => {
    const box = renderBox({
      shape: 'circle',
      className: 'aspect-video rounded-lg',
    })
    expect(box).toHaveClass('aspect-video', 'rounded-lg')
    expect(box).not.toHaveClass('aspect-square')
    expect(box).not.toHaveClass('rounded-full')
  })

  it('leaves the classes of its content alone', () => {
    render(
      <AspectRatio>
        <img src="/office.jpg" alt="Office" className="object-top" />
      </AspectRatio>
    )
    expect(screen.getByAltText('Office')).toHaveAttribute('class', 'object-top')
  })

  it('gives its media styles no weight so classes on the media win', () => {
    const mediaClasses = Array.from(renderBox().classList).filter(name =>
      name.includes('img')
    )
    expect(mediaClasses).toHaveLength(3)
    mediaClasses.forEach(name => expect(name).toMatch(/^\[:where\(/))
  })

  it.each(['video', 1.91] as const)(
    'lets className replace the shape and size of ratio %s',
    ratio => {
      const box = renderBox({
        ratio,
        rounded: 'md',
        className: 'aspect-square w-40 rounded-xl overflow-visible',
      })
      expect(box).toHaveClass(
        'aspect-square',
        'w-40',
        'rounded-xl',
        'overflow-visible'
      )
      expect(box).not.toHaveClass('aspect-video')
      expect(box).not.toHaveClass('aspect-(--ds-aspect-ratio)')
      expect(box).not.toHaveClass('w-full')
      expect(box).not.toHaveClass('rounded-md')
      expect(box).not.toHaveClass('overflow-hidden')
    }
  )

  it('keeps its own style next to a custom ratio', () => {
    const box = renderBox({ ratio: 2, style: { maxWidth: 320 } })
    expect(box).toHaveStyle({ maxWidth: '320px' })
    expect(box.style.getPropertyValue('--ds-aspect-ratio')).toBe('2')
  })

  it('forwards the ref and extra attributes', () => {
    const ref = createRef<HTMLDivElement>()
    const box = renderBox({ ref, id: 'cover' } as AspectRatioProps)
    expect(ref.current).toBe(box)
    expect(box).toHaveAttribute('id', 'cover')
  })
})
