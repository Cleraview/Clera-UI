import { fireEvent, render, screen } from '@testing-library/react'
import {
  Bubble,
  BubbleAudio,
  BubbleFile,
  BubbleImage,
  BubbleLinkPreview,
  BubbleQuote,
  BubbleVideo,
} from '..'

const images = [
  { src: 'a.jpg', alt: 'Beach' },
  { src: 'b.jpg', alt: 'Hills' },
  { src: 'c.jpg', alt: 'City' },
  { src: 'd.jpg', alt: 'Forest' },
  { src: 'e.jpg', alt: 'Lake' },
  { src: 'f.jpg', alt: 'Desert' },
]

describe('components/Bubble parts', () => {
  it('shows a view hint on clickable image tiles only', () => {
    const { container, rerender } = render(
      <BubbleImage images={images.slice(0, 2)} />
    )
    expect(screen.queryByTestId('bubble-image-hover')).not.toBeInTheDocument()
    rerender(
      <BubbleImage
        images={images.slice(0, 2)}
        onImageClick={jest.fn()}
        icons={{ view: <svg data-testid="own-view" /> }}
      />
    )
    expect(screen.getAllByTestId('bubble-image-hover')).toHaveLength(2)
    expect(screen.getAllByTestId('own-view')).toHaveLength(2)
    expect(container.querySelector('img')).toHaveClass(
      'group-hover/tile:scale-105'
    )
  })

  it('skips the view hint on the tile that counts hidden photos', () => {
    render(<BubbleImage images={images} max={2} onImageClick={jest.fn()} />)
    expect(screen.getAllByTestId('bubble-image-hover')).toHaveLength(1)
  })

  beforeAll(() => {
    jest
      .spyOn(HTMLMediaElement.prototype, 'play')
      .mockImplementation(() => Promise.resolve())
    jest
      .spyOn(HTMLMediaElement.prototype, 'pause')
      .mockImplementation(() => undefined)
  })

  afterAll(() => {
    jest.restoreAllMocks()
  })

  it('quotes a message with its author and follows the bubble variant', () => {
    const onClick = jest.fn()
    render(
      <Bubble side="end">
        <BubbleQuote author="Dana" onClick={onClick}>
          Original text
        </BubbleQuote>
        Reply
      </Bubble>
    )
    const quote = screen.getByRole('button', { name: /Dana/ })
    expect(quote).toHaveClass('border-(--bubble-edge)')
    fireEvent.click(quote)
    expect(onClick).toHaveBeenCalled()
  })

  it('renders a blockquote when the quote is not clickable', () => {
    render(
      <Bubble>
        <BubbleQuote author="Dana">Original</BubbleQuote>
      </Bubble>
    )
    expect(screen.getByText('Original').closest('blockquote')).toHaveClass(
      'border-(--bubble-edge)'
    )
  })

  it('shows up to four images and counts the rest', () => {
    const onImageClick = jest.fn()
    render(
      <Bubble>
        <BubbleImage images={images} onImageClick={onImageClick} />
      </Bubble>
    )
    const tiles = screen.getAllByRole('button')
    expect(tiles).toHaveLength(4)
    expect(tiles[3]).toHaveAccessibleName('Forest, 2 more photos')
    expect(tiles[3]).toHaveTextContent('+2')
    fireEvent.click(tiles[1])
    expect(onImageClick).toHaveBeenCalledWith(1)
  })

  it('keeps alt text on a single image and shows its caption', () => {
    render(
      <Bubble>
        <BubbleImage images={[images[0]]} caption="Day one" />
      </Bubble>
    )
    expect(screen.getByRole('img', { name: 'Beach' })).toBeInTheDocument()
    expect(screen.getByText('Day one')).toHaveClass('pt-1.5')
  })

  it('plays a voice message, seeks with the keyboard and changes speed', () => {
    render(
      <Bubble>
        <BubbleAudio src="voice.mp3" duration={42} />
      </Bubble>
    )
    expect(screen.getByRole('group', { name: 'Voice message' })).toBeVisible()
    expect(screen.getByText('0:42')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Play' }))
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalled()
    expect(screen.getByRole('button', { name: 'Pause' })).toBeInTheDocument()

    const slider = screen.getByRole('slider', { name: 'Seek' })
    fireEvent.keyDown(slider, { key: 'ArrowRight' })
    expect(slider).toHaveAttribute('aria-valuenow', '5')
    expect(slider).toHaveAttribute('aria-valuetext', '0:05 of 0:42')
    fireEvent.keyDown(slider, { key: 'End' })
    expect(slider).toHaveAttribute('aria-valuenow', '42')

    const rate = screen.getByRole('button', { name: 'Playback speed, 1x' })
    fireEvent.click(rate)
    expect(rate).toHaveAccessibleName('Playback speed, 1.5x')
  })

  it('shows the video poster and plays inline', () => {
    render(
      <Bubble>
        <BubbleVideo src="clip.mp4" poster="poster.jpg" duration={75} />
      </Bubble>
    )
    expect(screen.getByText('1:15')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Play video, 1:15' }))
    expect(document.querySelector('video')).toHaveAttribute('src', 'clip.mp4')
  })

  it('hands playback to onPlay when given', () => {
    const onPlay = jest.fn()
    render(
      <Bubble>
        <BubbleVideo poster="poster.jpg" onPlay={onPlay} />
      </Bubble>
    )
    fireEvent.click(screen.getByRole('button', { name: 'Play video' }))
    expect(onPlay).toHaveBeenCalled()
    expect(document.querySelector('video')).toBeNull()
  })

  it('shows a file with its size, type and a download link', () => {
    render(
      <Bubble>
        <BubbleFile name="report.pdf" size={2_400_000} href="/report.pdf" />
      </Bubble>
    )
    expect(screen.getByText('2.3 MB · PDF')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Download report.pdf' })
    ).toHaveAttribute('download', 'report.pdf')
  })

  it('previews a link in a new tab', () => {
    render(
      <Bubble>
        <BubbleLinkPreview
          href="https://example.com"
          siteName="Example"
          title="A page"
          description="About it"
        />
      </Bubble>
    )
    const link = screen.getByRole('link', { name: /A page/ })
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    expect(link).toHaveTextContent('Example')
  })

  it('swaps the built in icons of each part', () => {
    render(
      <Bubble>
        <BubbleAudio
          src="voice.mp3"
          duration={10}
          icons={{
            play: <svg data-testid="play" />,
            pause: <svg data-testid="pause" />,
          }}
        />
        <BubbleVideo
          poster="p.jpg"
          icons={{ play: <svg data-testid="video-play" /> }}
        />
        <BubbleFile
          name="tokens.json"
          href="/tokens.json"
          icons={{
            file: <svg data-testid="file" />,
            download: <svg data-testid="download" />,
          }}
        />
        <BubbleQuote author="Dana" icon={<svg data-testid="quote-icon" />}>
          Hi
        </BubbleQuote>
        <BubbleLinkPreview
          href="#"
          title="Page"
          siteName="Site"
          icon={<svg data-testid="favicon" />}
        />
      </Bubble>
    )
    expect(screen.getByRole('button', { name: 'Play' })).toContainElement(
      screen.getByTestId('play')
    )
    fireEvent.click(screen.getByRole('button', { name: 'Play' }))
    expect(screen.getByRole('button', { name: 'Pause' })).toContainElement(
      screen.getByTestId('pause')
    )
    expect(screen.getByRole('button', { name: 'Play video' })).toContainElement(
      screen.getByTestId('video-play')
    )
    expect(screen.getByTestId('file')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Download tokens.json' })
    ).toContainElement(screen.getByTestId('download'))
    expect(screen.getByTestId('quote-icon')).toBeInTheDocument()
    expect(screen.getByTestId('favicon')).toBeInTheDocument()
  })

  it('keeps primary bold and gives status bubbles a soft tint with default text', () => {
    render(
      <>
        <Bubble variant="primary">Mine</Bubble>
        <Bubble variant="success">Paid</Bubble>
        <Bubble variant="warning">Low storage</Bubble>
      </>
    )
    expect(screen.getByText('Mine')).toHaveClass(
      '[--bubble-bg:var(--background-color-ds-primary-bold)]',
      '[--bubble-fg:var(--text-color-ds-inverse)]'
    )
    expect(screen.getByText('Paid')).toHaveClass(
      '[--bubble-bg:var(--background-color-ds-success)]',
      '[--bubble-fg:var(--text-color-ds-default)]',
      '[--bubble-edge:var(--border-color-ds-success)]'
    )
    expect(screen.getByText('Low storage')).toHaveClass(
      '[--bubble-bg:var(--background-color-ds-warning)]',
      '[--bubble-fg:var(--text-color-ds-default)]'
    )
  })

  it('shows an optional stop button once playback starts', () => {
    render(
      <Bubble>
        <BubbleAudio
          src="voice.mp3"
          duration={20}
          showStop
          icons={{ stop: <svg data-testid="stop" /> }}
        />
      </Bubble>
    )
    expect(
      screen.queryByRole('button', { name: 'Stop' })
    ).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Play' }))
    const stop = screen.getByRole('button', { name: 'Stop' })
    expect(stop).toContainElement(screen.getByTestId('stop'))
    fireEvent.click(stop)
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalled()
    expect(screen.getByRole('button', { name: 'Play' })).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Stop' })
    ).not.toBeInTheDocument()
  })
})
