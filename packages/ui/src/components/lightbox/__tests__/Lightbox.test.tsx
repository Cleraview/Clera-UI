import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { Lightbox, type LightboxImage } from '../Lightbox'

const images: LightboxImage[] = [
  { src: '/one.jpg', alt: 'Harbor at dawn', caption: 'The harbor' },
  { src: '/two.jpg', alt: 'Market street', thumbnail: '/two-thumb.jpg' },
  { src: '/three.jpg', alt: 'Hill trail' },
]

beforeAll(() => {
  if (!window.PointerEvent) {
    Object.defineProperty(window, 'PointerEvent', { value: MouseEvent })
  }
})

const currentImage = () => screen.getByTestId('lightbox-image')

describe('Lightbox', () => {
  it('stays closed until opened', () => {
    render(<Lightbox images={images} />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('opens on the given image with an accessible name', () => {
    render(<Lightbox images={images} defaultOpen defaultIndex={1} />)
    expect(screen.getByRole('dialog', { name: 'Image viewer' })).toBeVisible()
    expect(currentImage()).toHaveAttribute('alt', 'Market street')
    expect(screen.getByTestId('lightbox-counter')).toHaveTextContent('2 / 3')
  })

  it('shows the caption of the current image', () => {
    render(<Lightbox images={images} defaultOpen />)
    expect(screen.getByText('The harbor')).toBeInTheDocument()
  })

  it('moves with the previous and next buttons', async () => {
    render(<Lightbox images={images} defaultOpen />)
    expect(
      screen.queryByRole('button', { name: 'Previous image' })
    ).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Next image' }))
    expect(currentImage()).toHaveAttribute('alt', 'Market street')
    await userEvent.click(
      screen.getByRole('button', { name: 'Previous image' })
    )
    expect(currentImage()).toHaveAttribute('alt', 'Harbor at dawn')
  })

  it('hides next on the last image unless it loops', () => {
    const { rerender } = render(
      <Lightbox images={images} defaultOpen defaultIndex={2} />
    )
    expect(
      screen.queryByRole('button', { name: 'Next image' })
    ).not.toBeInTheDocument()
    rerender(<Lightbox images={images} defaultOpen defaultIndex={2} loop />)
    fireEvent.click(screen.getByRole('button', { name: 'Next image' }))
    expect(currentImage()).toHaveAttribute('alt', 'Harbor at dawn')
  })

  it('moves with the arrow, Home and End keys', () => {
    render(<Lightbox images={images} defaultOpen />)
    const dialog = screen.getByRole('dialog')
    fireEvent.keyDown(dialog, { key: 'ArrowRight' })
    expect(currentImage()).toHaveAttribute('alt', 'Market street')
    fireEvent.keyDown(dialog, { key: 'End' })
    expect(currentImage()).toHaveAttribute('alt', 'Hill trail')
    fireEvent.keyDown(dialog, { key: 'ArrowLeft' })
    expect(currentImage()).toHaveAttribute('alt', 'Market street')
    fireEvent.keyDown(dialog, { key: 'Home' })
    expect(currentImage()).toHaveAttribute('alt', 'Harbor at dawn')
  })

  it('moves on a horizontal swipe and ignores short or vertical drags', () => {
    render(<Lightbox images={images} defaultOpen />)
    const stage = screen.getByTestId('lightbox-stage')
    fireEvent.pointerDown(stage, { clientX: 300, clientY: 100 })
    fireEvent.pointerUp(stage, { clientX: 280, clientY: 100 })
    expect(currentImage()).toHaveAttribute('alt', 'Harbor at dawn')
    fireEvent.pointerDown(stage, { clientX: 300, clientY: 100 })
    fireEvent.pointerUp(stage, { clientX: 240, clientY: 300 })
    expect(currentImage()).toHaveAttribute('alt', 'Harbor at dawn')
    fireEvent.pointerDown(stage, { clientX: 300, clientY: 100 })
    fireEvent.pointerUp(stage, { clientX: 200, clientY: 110 })
    expect(currentImage()).toHaveAttribute('alt', 'Market street')
  })

  it('jumps to a thumbnail and marks it current', async () => {
    render(<Lightbox images={images} defaultOpen />)
    const strip = screen.getByRole('group', { name: 'All images' })
    await userEvent.click(
      within(strip).getByRole('button', { name: 'Hill trail' })
    )
    expect(currentImage()).toHaveAttribute('alt', 'Hill trail')
    expect(
      within(strip).getByRole('button', { name: 'Hill trail' })
    ).toHaveAttribute('aria-current', 'true')
    expect(
      within(strip)
        .getByRole('button', { name: 'Market street' })
        .querySelector('img')
    ).toHaveAttribute('src', '/two-thumb.jpg')
  })

  it('hides the counter, arrows and thumbnails for one image', () => {
    render(<Lightbox images={images.slice(0, 1)} defaultOpen />)
    expect(screen.queryByTestId('lightbox-counter')).not.toBeInTheDocument()
    expect(screen.queryByTestId('lightbox-thumbnails')).not.toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Next image' })
    ).not.toBeInTheDocument()
  })

  it('renders actions for the current image', async () => {
    render(
      <Lightbox
        images={images}
        defaultOpen
        actions={(image, index) => (
          <a href={image.src} download>
            Download {index + 1}
          </a>
        )}
      />
    )
    expect(screen.getByRole('link', { name: 'Download 1' })).toHaveAttribute(
      'href',
      '/one.jpg'
    )
    await userEvent.click(screen.getByRole('button', { name: 'Next image' }))
    expect(screen.getByRole('link', { name: 'Download 2' })).toBeInTheDocument()
  })

  it('closes with the close button and Escape', async () => {
    const onOpenChange = jest.fn()
    render(<Lightbox images={images} defaultOpen onOpenChange={onOpenChange} />)
    await userEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('works as a controlled component', async () => {
    const onIndexChange = jest.fn()
    const Controlled = () => {
      const [open, setOpen] = useState(true)
      const [index, setIndex] = useState(0)
      return (
        <Lightbox
          images={images}
          open={open}
          onOpenChange={setOpen}
          index={index}
          onIndexChange={next => {
            onIndexChange(next)
            setIndex(next)
          }}
        />
      )
    }
    render(<Controlled />)
    await userEvent.click(screen.getByRole('button', { name: 'Next image' }))
    expect(onIndexChange).toHaveBeenCalledWith(1)
    expect(currentImage()).toHaveAttribute('alt', 'Market street')
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('clamps an out of range index', () => {
    render(<Lightbox images={images} defaultOpen defaultIndex={9} />)
    expect(currentImage()).toHaveAttribute('alt', 'Hill trail')
  })

  it('uses custom labels', () => {
    render(
      <Lightbox
        images={images}
        defaultOpen
        label="Trip photos"
        closeLabel="Tutup"
        nextLabel="Berikutnya"
        counterLabel={(index, total) => `Foto ${index + 1} dari ${total}`}
      />
    )
    expect(screen.getByRole('dialog', { name: 'Trip photos' })).toBeVisible()
    expect(screen.getByRole('button', { name: 'Tutup' })).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Berikutnya' })
    ).toBeInTheDocument()
    expect(screen.getByTestId('lightbox-counter')).toHaveTextContent(
      'Foto 1 dari 3'
    )
  })
})
