import { render } from '@testing-library/react'
import { Lightbox } from '@/components/lightbox/Lightbox'
import { axe } from '@/test-utils/axe'

describe('components/lightbox accessibility', () => {
  it('has no violations for an open lightbox', async () => {
    render(
      <Lightbox
        images={[
          { src: '/a.png', alt: 'Revenue chart' },
          { src: '/b.png', alt: 'Seats chart' },
        ]}
        defaultOpen
      />
    )
    expect(await axe(document.body)).toHaveNoViolations()
  })
})
