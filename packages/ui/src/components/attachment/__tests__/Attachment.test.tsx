import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { act } from 'react'
import { Attachment, AttachmentGroup, fileKind, formatFileSize } from '..'

describe('components/Attachment', () => {
  it('renders the name and formatted size', () => {
    render(<Attachment name="report.pdf" fileSize={2_400_000} />)
    expect(screen.getByText('report.pdf')).toBeInTheDocument()
    expect(screen.getByText('2.3 MB')).toBeInTheDocument()
    expect(screen.getByTestId('attachment')).toHaveAttribute(
      'data-status',
      'idle'
    )
  })

  it('shows a progressbar while uploading', () => {
    render(<Attachment name="a.png" status="uploading" progress={30} />)
    const bar = screen.getByRole('progressbar', { name: 'Uploading a.png' })
    expect(bar).toHaveAttribute('aria-valuenow', '30')
    expect(screen.getByTestId('attachment')).toHaveAttribute(
      'aria-busy',
      'true'
    )
  })

  it('shows an uploaded state on success', () => {
    render(<Attachment name="a.png" status="success" />)
    expect(screen.getByText('Uploaded')).toBeInTheDocument()
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
  })

  it('shows the error and a retry action on failure', () => {
    const onRetry = jest.fn()
    render(
      <Attachment
        name="a.png"
        status="error"
        error="Upload failed"
        onRetry={onRetry}
      />
    )
    expect(screen.getByRole('alert')).toHaveTextContent('Upload failed')
    fireEvent.click(screen.getByRole('button', { name: 'Retry a.png' }))
    expect(onRetry).toHaveBeenCalledTimes(1)
  })

  it('does not offer retry outside the error state', () => {
    render(<Attachment name="a.png" onRetry={jest.fn()} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('calls onRemove with custom labels and respects disabled', () => {
    const onRemove = jest.fn()
    const { rerender } = render(
      <Attachment name="a.png" onRemove={onRemove} removeLabel="Delete" />
    )
    fireEvent.click(screen.getByRole('button', { name: 'Delete a.png' }))
    expect(onRemove).toHaveBeenCalledTimes(1)
    rerender(<Attachment name="a.png" onRemove={onRemove} disabled />)
    expect(screen.getByRole('button', { name: 'Remove a.png' })).toBeDisabled()
  })

  it('links to the file and shows an image preview', () => {
    const { container } = render(
      <Attachment
        name="photo.jpg"
        href="/files/photo.jpg"
        previewUrl="/thumbs/photo.jpg"
      />
    )
    expect(screen.getByRole('link', { name: 'photo.jpg' })).toHaveAttribute(
      'href',
      '/files/photo.jpg'
    )
    expect(container.querySelector('img')).toHaveAttribute(
      'src',
      '/thumbs/photo.jpg'
    )
  })

  it('renders a custom icon', () => {
    render(<Attachment name="a" icon={<span data-testid="custom-icon" />} />)
    expect(screen.getByTestId('custom-icon')).toBeInTheDocument()
  })
})

describe('components/Attachment progress and layout', () => {
  it('swaps the icon for a spinner and draws a border ring while uploading', () => {
    render(<Attachment name="a.pdf" status="uploading" progress={40} />)
    expect(screen.getByTestId('attachment-spinner')).toBeInTheDocument()
    expect(
      screen.getByTestId('attachment-spinner').firstElementChild?.className
    ).toContain('border-(--background-color-ds-primary-bold)')
    const ring = screen.getByTestId('attachment-ring')
    const value = ring.querySelectorAll('rect')[1]
    expect(value).toHaveAttribute('stroke-dasharray', '40 100')
    expect(screen.getByText('40%')).toBeInTheDocument()
    expect(screen.getByRole('progressbar').parentElement).toHaveClass('sr-only')
  })

  it('uses a circular ring for the circle shape and clamps the value', () => {
    render(
      <Attachment
        name="a.pdf"
        status="uploading"
        progress={150}
        shape="circle"
      />
    )
    const ring = screen.getByTestId('attachment-ring')
    expect(ring.querySelectorAll('circle')[1]).toHaveAttribute(
      'stroke-dasharray',
      '100 100'
    )
    expect(ring).toHaveClass('-rotate-90')
  })

  it('shows only the spinner when progress is unknown', () => {
    render(<Attachment name="a.pdf" status="uploading" />)
    expect(screen.getByTestId('attachment-spinner')).toBeInTheDocument()
    expect(screen.queryByTestId('attachment-ring')).not.toBeInTheDocument()
    expect(screen.queryByText(/%$/)).not.toBeInTheDocument()
  })

  it('shows a visible bar instead of the ring in bar mode', () => {
    render(
      <Attachment
        name="a.pdf"
        status="uploading"
        progress={30}
        progressDisplay="bar"
      />
    )
    expect(screen.queryByTestId('attachment-ring')).not.toBeInTheDocument()
    expect(screen.getByRole('progressbar').parentElement).not.toHaveClass(
      'sr-only'
    )
  })

  it('keeps the preview behind the spinner while uploading', () => {
    const { container } = render(
      <Attachment
        name="a.jpg"
        previewUrl="/a.jpg"
        status="uploading"
        progress={10}
      />
    )
    expect(container.querySelector('img')).toHaveClass('opacity-50')
    expect(screen.getByTestId('attachment-spinner')).toBeInTheDocument()
  })

  it('renders the card layout with actions over the thumbnail', () => {
    render(
      <Attachment
        name="a.jpg"
        layout="card"
        previewUrl="/a.jpg"
        status="error"
        error="Failed"
        onRemove={jest.fn()}
        onRetry={jest.fn()}
      />
    )
    const media = screen.getByTestId('attachment-media')
    expect(screen.getByTestId('attachment')).toHaveAttribute(
      'data-layout',
      'card'
    )
    expect(media).toContainElement(
      screen.getByRole('button', { name: 'Remove a.jpg' })
    )
    expect(media).toContainElement(
      screen.getByRole('button', { name: 'Retry a.jpg' })
    )
  })
})

describe('components/Attachment confirmation', () => {
  it('runs actions right away when no confirmation is set', () => {
    const onRemove = jest.fn()
    render(<Attachment name="a.png" onRemove={onRemove} />)
    const button = screen.getByRole('button', { name: 'Remove a.png' })
    expect(button).not.toHaveAttribute('aria-haspopup')
    fireEvent.click(button)
    expect(onRemove).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('alertdialog')).toBeNull()
  })

  it('asks before removing with the default copy', async () => {
    const onRemove = jest.fn()
    render(<Attachment name="a.png" onRemove={onRemove} confirmRemove />)
    const button = screen.getByRole('button', { name: 'Remove a.png' })
    expect(button).toHaveAttribute('aria-haspopup', 'dialog')
    fireEvent.click(button)
    const dialog = screen.getByRole('alertdialog')
    expect(dialog).toHaveTextContent('Remove file?')
    expect(dialog).toHaveTextContent('a.png will be removed from the list.')
    expect(onRemove).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
    expect(onRemove).not.toHaveBeenCalled()
    fireEvent.click(button)
    fireEvent.click(screen.getByRole('button', { name: 'Remove' }))
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
    expect(onRemove).toHaveBeenCalledTimes(1)
  })

  it('uses custom copy and waits for async actions', async () => {
    let finish: () => void = () => undefined
    const onRetry = jest.fn(
      () => new Promise<void>(resolve => (finish = resolve))
    )
    render(
      <Attachment
        name="a.png"
        status="error"
        onRetry={onRetry}
        confirmRetry={{
          title: 'Upload again?',
          message: 'This uses your data plan.',
          okText: 'Upload',
          cancelText: 'Not now',
        }}
      />
    )
    fireEvent.click(screen.getByRole('button', { name: 'Retry a.png' }))
    const dialog = screen.getByRole('alertdialog')
    expect(dialog).toHaveTextContent('Upload again?')
    expect(dialog).toHaveTextContent('This uses your data plan.')
    expect(screen.getByRole('button', { name: 'Not now' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Upload' }))
    expect(onRetry).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('button', { name: 'Not now' })).toBeDisabled()
    await act(async () => finish())
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
  })
})

describe('components/Attachment narrow cards', () => {
  it('keeps the size and status line inside the card', () => {
    render(
      <Attachment
        name="a.png"
        layout="card"
        fileSize={1_200_000}
        status="success"
      />
    )
    const status = screen.getByText('Uploaded')
    expect(status).toHaveClass('truncate')
    expect(status.parentElement?.parentElement).toHaveClass(
      'min-w-0',
      'overflow-hidden',
      'whitespace-nowrap'
    )
  })
})

describe('components/Attachment cancel upload', () => {
  it('turns remove into cancel upload while uploading', async () => {
    const onRemove = jest.fn()
    const { rerender } = render(
      <Attachment
        name="a.png"
        status="uploading"
        progress={40}
        onRemove={onRemove}
        confirmRemove
      />
    )
    fireEvent.click(screen.getByRole('button', { name: 'Cancel upload a.png' }))
    const dialog = screen.getByRole('alertdialog')
    expect(dialog).toHaveTextContent('Cancel upload?')
    expect(dialog).toHaveTextContent(
      'a.png will stop uploading and be removed from the list.'
    )
    fireEvent.click(screen.getByRole('button', { name: 'Keep uploading' }))
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
    expect(onRemove).not.toHaveBeenCalled()
    rerender(
      <Attachment
        name="a.png"
        status="uploading"
        onRemove={onRemove}
        cancelLabel="Stop"
      />
    )
    fireEvent.click(screen.getByRole('button', { name: 'Stop a.png' }))
    expect(onRemove).toHaveBeenCalledTimes(1)
    rerender(<Attachment name="a.png" status="success" onRemove={onRemove} />)
    expect(
      screen.getByRole('button', { name: 'Remove a.png' })
    ).toBeInTheDocument()
  })
})

describe('components/Attachment card orientation', () => {
  it('lays a horizontal card out with the thumbnail on the left and actions inline', () => {
    render(
      <Attachment
        name="a.png"
        layout="card"
        cardOrientation="horizontal"
        size="lg"
        rounded="md"
        onRemove={() => undefined}
      />
    )
    const card = screen.getByTestId('attachment')
    const media = screen.getByTestId('attachment-media')
    const remove = screen.getByRole('button', { name: 'Remove a.png' })
    expect(card).toHaveAttribute('data-orientation', 'horizontal')
    expect(card).toHaveClass('flex-row', 'w-72')
    expect(media).toHaveClass(
      'w-20',
      'rounded-l-[calc(var(--radius-md)-1px)]',
      'rounded-r-none'
    )
    expect(media).not.toContainElement(remove)
    expect(remove).toHaveClass('size-6')
  })

  it('keeps vertical as the default card orientation', () => {
    render(<Attachment name="a.png" layout="card" />)
    const card = screen.getByTestId('attachment')
    expect(card).toHaveAttribute('data-orientation', 'vertical')
    expect(card).toHaveClass('flex-col', 'w-40')
  })

  it('truncates the error on cards and keeps the full text in a tooltip', () => {
    const message = 'Upload failed because the connection was lost'
    const { rerender } = render(
      <Attachment name="a.png" layout="card" status="error" error={message} />
    )
    expect(screen.getByRole('alert')).toHaveClass('truncate')
    expect(screen.getByRole('alert')).toHaveAttribute('title', message)
    rerender(<Attachment name="a.png" status="error" error={message} />)
    expect(screen.getByRole('alert')).not.toHaveClass('truncate')
  })
})

describe('components/Attachment rounded', () => {
  it.each([
    ['none', 'rounded-none', 'rounded-none', '0'],
    ['sm', 'rounded-sm', 'rounded-t-[calc(var(--radius-sm)-1px)]', '4'],
    ['md', 'rounded-md', 'rounded-t-[calc(var(--radius-md)-1px)]', '6'],
    ['lg', 'rounded-lg', 'rounded-t-[calc(var(--radius-lg)-1px)]', '8'],
  ] as const)(
    'applies %s corners to the card, thumbnail and border ring',
    (rounded, cardClass, mediaClass, rx) => {
      render(
        <Attachment
          name="a.png"
          layout="card"
          rounded={rounded}
          status="uploading"
          progress={20}
        />
      )
      const card = screen.getByTestId('attachment')
      const media = screen.getByTestId('attachment-media')
      const ring = screen.getByTestId('attachment-ring')
      expect(card).toHaveClass(cardClass)
      expect(media).toHaveClass(mediaClass)
      if (rounded !== 'none') expect(media).toHaveClass('rounded-b-none')
      expect(ring.parentElement).toBe(card)
      expect(media).not.toContainElement(ring)
      expect(ring.querySelector('rect')).toHaveAttribute('rx', rx)
    }
  )

  it('uses the same corners for the row icon area', () => {
    render(
      <Attachment name="a.png" rounded="md" status="uploading" progress={5} />
    )
    expect(screen.getByTestId('attachment-media')).toHaveClass('rounded-md')
    expect(screen.getByTestId('attachment-media')).toContainElement(
      screen.getByTestId('attachment-ring')
    )
  })

  it('keeps the circle shape fully round in the row layout', () => {
    render(<Attachment name="a.png" shape="circle" rounded="sm" />)
    expect(screen.getByTestId('attachment')).toHaveClass('rounded-sm')
    expect(screen.getByTestId('attachment-media')).toHaveClass('rounded-full')
  })
})

describe('components/Attachment size', () => {
  it.each([
    ['sm', 'text-ds-label-sm', 'text-ds-label-xs'],
    ['md', 'text-ds-label-md', 'text-ds-label-sm'],
    ['lg', 'text-ds-label-lg', 'text-ds-label-md'],
  ] as const)('scales the %s card text', (size, nameText, smallText) => {
    render(
      <Attachment
        name="a.png"
        layout="card"
        size={size}
        fileSize={1024}
        status="error"
        error="Failed"
      />
    )
    expect(screen.getByTitle('a.png')).toHaveClass(nameText)
    expect(screen.getByText('1 KB').parentElement).toHaveClass(smallText)
    expect(screen.getByRole('alert')).toHaveClass(smallText)
  })

  it.each([
    ['sm', 'w-32', 'text-2xl', 'size-6'],
    ['md', 'w-40', 'text-3xl', 'size-7'],
    ['lg', 'w-52', 'text-4xl', 'size-9'],
  ] as const)(
    'sizes the %s card, its icon and spinner',
    (size, width, iconText, spinner) => {
      render(
        <Attachment name="a.png" layout="card" size={size} status="uploading" />
      )
      expect(screen.getByTestId('attachment')).toHaveClass(width)
      expect(screen.getByTestId('attachment-media')).toHaveClass(iconText)
      expect(
        screen.getByTestId('attachment-spinner').firstElementChild
      ).toHaveClass(spinner)
    }
  )

  it.each([
    ['sm', 'p-1.5', 'size-8', 'text-ds-label-sm', 'size-4'],
    ['md', 'p-2', 'size-10', 'text-ds-label-md', 'size-5'],
    ['lg', 'p-2.5', 'size-12', 'text-ds-label-lg', 'size-6'],
  ] as const)(
    'scales the %s row padding, icon area, name and spinner',
    (size, padding, media, text, spinner) => {
      render(<Attachment name="a.png" size={size} status="uploading" />)
      const row = screen.getByTestId('attachment')
      expect(row).toHaveClass(padding)
      expect(row).not.toHaveClass('w-52')
      expect(screen.getByTestId('attachment-media')).toHaveClass(media)
      expect(screen.getByTitle('a.png')).toHaveClass(text)
      expect(
        screen.getByTestId('attachment-spinner').firstElementChild
      ).toHaveClass(spinner)
    }
  )
})

describe('components/AttachmentGroup', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  const setScroll = (
    el: HTMLElement,
    {
      total,
      visible,
      position,
      vertical = false,
    }: { total: number; visible: number; position: number; vertical?: boolean }
  ) => {
    Object.defineProperty(el, vertical ? 'scrollHeight' : 'scrollWidth', {
      value: total,
      configurable: true,
    })
    Object.defineProperty(el, vertical ? 'clientHeight' : 'clientWidth', {
      value: visible,
      configurable: true,
    })
    if (vertical) el.scrollTop = position
    else el.scrollLeft = position
  }

  const setItemSize = (items: HTMLElement[], size: number, vertical = false) =>
    items.forEach(item =>
      Object.defineProperty(item, vertical ? 'offsetHeight' : 'offsetWidth', {
        value: size,
        configurable: true,
      })
    )

  const scroll = (el: HTMLElement) =>
    act(() => {
      el.dispatchEvent(new Event('scroll'))
      jest.advanceTimersByTime(20)
    })

  const viewportOf = (list: HTMLElement) => list.parentElement as HTMLElement

  const setItemOffsets = (
    items: HTMLElement[],
    size: number,
    gap: number,
    vertical = false
  ) =>
    items.forEach((item, i) =>
      Object.defineProperty(item, vertical ? 'offsetTop' : 'offsetLeft', {
        value: 2 + i * (size + gap),
        configurable: true,
      })
    )

  const renderGroup = (props = {}) =>
    render(
      <AttachmentGroup {...props}>
        <Attachment name="a.png" layout="card" />
        <Attachment name="b.png" layout="card" />
        <Attachment name="c.png" layout="card" />
      </AttachmentGroup>
    )

  it('wraps each attachment in a list item with no fade when it fits', () => {
    renderGroup()
    const list = screen.getByRole('list')
    expect(screen.getByRole('group', { name: 'Attachments' })).toHaveAttribute(
      'data-navigation',
      'scroll'
    )
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    expect(viewportOf(list).style.maskImage).toBe('')
  })

  it('fades half a card on each side that can scroll, on a wrapper that does not scroll', () => {
    renderGroup()
    const list = screen.getByRole('list')
    setItemSize(screen.getAllByRole('listitem'), 160)
    setScroll(list, { total: 600, visible: 300, position: 80 })
    scroll(list)
    expect(list.style.maskImage).toBe('')
    expect(viewportOf(list).style.maskImage).toBe(
      'linear-gradient(to right, transparent, black 80px, black calc(100% - 80px), transparent)'
    )

    setScroll(list, { total: 600, visible: 300, position: 0 })
    scroll(list)
    expect(viewportOf(list).style.maskImage).toBe(
      'linear-gradient(to right, black, black calc(100% - 80px), transparent)'
    )
  })

  it('caps the fade for wide cards and falls back without items sizes', () => {
    renderGroup()
    const list = screen.getByRole('list')
    setScroll(list, { total: 600, visible: 300, position: 300 })
    scroll(list)
    expect(viewportOf(list).style.maskImage).toBe(
      'linear-gradient(to right, transparent, black 24px, black)'
    )
    setItemSize(screen.getAllByRole('listitem'), 400)
    setScroll(list, { total: 900, visible: 300, position: 100 })
    scroll(list)
    expect(viewportOf(list).style.maskImage).toContain('black 120px')
  })

  it('measures the fade again once web fonts load', async () => {
    let loaded: () => void = () => {}
    const ready = new Promise<void>(done => {
      loaded = done
    })
    Object.defineProperty(document, 'fonts', {
      configurable: true,
      value: { ready },
    })
    try {
      renderGroup()
      const list = screen.getByRole('list')
      setItemSize(screen.getAllByRole('listitem'), 160)
      setScroll(list, { total: 600, visible: 300, position: 0 })
      expect(viewportOf(list).style.maskImage).toBe('')

      await act(async () => {
        loaded()
        await ready
      })
      act(() => {
        jest.advanceTimersByTime(20)
      })

      expect(viewportOf(list).style.maskImage).toBe(
        'linear-gradient(to right, black, black calc(100% - 80px), transparent)'
      )
    } finally {
      Reflect.deleteProperty(document, 'fonts')
    }
  })

  it('measures the fade again when a card changes size', () => {
    const observed = new Map<Element, () => void>()
    const original = global.ResizeObserver
    global.ResizeObserver = jest.fn().mockImplementation(callback => ({
      observe: (target: Element) => observed.set(target, callback),
      disconnect: jest.fn(),
    })) as unknown as typeof ResizeObserver
    try {
      renderGroup()
      const list = screen.getByRole('list')
      const items = screen.getAllByRole('listitem')
      setScroll(list, { total: 600, visible: 300, position: 0 })
      expect(observed.has(items[0])).toBe(true)

      setItemSize(items, 160)
      act(() => {
        observed.get(items[0])?.()
        jest.advanceTimersByTime(20)
      })

      expect(viewportOf(list).style.maskImage).toBe(
        'linear-gradient(to right, black, black calc(100% - 80px), transparent)'
      )
    } finally {
      global.ResizeObserver = original
    }
  })

  it('only writes the mask when it changes', () => {
    renderGroup()
    const list = screen.getByRole('list')
    setItemSize(screen.getAllByRole('listitem'), 160)
    setScroll(list, { total: 600, visible: 300, position: 80 })
    scroll(list)
    const viewport = viewportOf(list)
    const writes = jest.fn()
    Object.defineProperty(viewport.style, 'maskImage', {
      set: writes,
      get: () => '',
      configurable: true,
    })
    setScroll(list, { total: 600, visible: 300, position: 120 })
    scroll(list)
    expect(writes).not.toHaveBeenCalled()
  })

  it('scrolls by hand with no arrows in scroll mode', () => {
    renderGroup()
    const list = screen.getByRole('list')
    setScroll(list, { total: 600, visible: 300, position: 100 })
    scroll(list)
    expect(list).toHaveAttribute('tabindex', '0')
    expect(list.className).toContain('overflow-x-auto')
    expect(list).toHaveClass('p-0.5', 'scroll-p-0.5')
    expect(list.className).toContain('overflow-y-hidden')
    expect(screen.queryByRole('button', { name: /Scroll/ })).toBeNull()
  })

  it('uses only arrows in buttons mode and moves the leading card one at a time', () => {
    render(
      <AttachmentGroup navigation="buttons">
        {['a', 'b', 'c', 'd', 'e'].map(n => (
          <Attachment key={n} name={`${n}.png`} layout="card" />
        ))}
      </AttachmentGroup>
    )
    const list = screen.getByRole('list')
    expect(list).not.toHaveAttribute('tabindex')
    expect(list.className).toContain('overflow-x-hidden')
    expect(list.className).not.toContain('overflow-x-auto')
    expect(list.className).not.toContain('snap-x')
    const items = screen.getAllByRole('listitem')
    expect(items[0]).toHaveClass('snap-center')
    expect(viewportOf(list).style.maskImage).toBe('')
    setItemSize(items, 160)
    setItemOffsets(items, 160, 12)
    const scrollTo = jest.fn()
    list.scrollTo = scrollTo as typeof list.scrollTo
    const step = (position: number, name: RegExp) => {
      setScroll(list, { total: 852, visible: 400, position })
      scroll(list)
      fireEvent.click(screen.getByRole('button', { name }))
      return scrollTo.mock.lastCall?.[0]
    }

    setScroll(list, { total: 852, visible: 400, position: 0 })
    scroll(list)
    const next = screen.getByRole('button', { name: 'Scroll to next files' })
    expect(next).toHaveClass('opacity-0')
    expect(next.className).toContain('group-hover/attachments:opacity-100')
    expect(
      screen.queryByRole('button', { name: 'Scroll to previous files' })
    ).toBeNull()

    expect(step(0, /next/)).toEqual({ left: 150, behavior: 'smooth' })
    expect(step(150, /next/)).toEqual({ left: 322, behavior: 'smooth' })
    expect(viewportOf(list).style.maskImage).toBe(
      'linear-gradient(to right, transparent, black 24px, black calc(100% - 80px), transparent)'
    )
    expect(step(322, /next/)).toEqual({ left: 452, behavior: 'smooth' })
    expect(step(452, /previous/)).toEqual({ left: 322, behavior: 'smooth' })
    expect(step(322, /previous/)).toEqual({ left: 150, behavior: 'smooth' })
    expect(step(150, /previous/)).toEqual({ left: 0, behavior: 'smooth' })
  })

  it('measures at most once per frame', () => {
    renderGroup()
    const list = screen.getByRole('list')
    const raf = jest.spyOn(window, 'requestAnimationFrame')
    act(() => {
      list.dispatchEvent(new Event('scroll'))
      list.dispatchEvent(new Event('scroll'))
      list.dispatchEvent(new Event('scroll'))
    })
    expect(raf).toHaveBeenCalledTimes(1)
    raf.mockRestore()
  })

  it('leaves wheel events to the page', () => {
    renderGroup()
    const list = screen.getByRole('list')
    setScroll(list, { total: 600, visible: 300, position: 0 })
    const event = new WheelEvent('wheel', { cancelable: true, deltaY: 40 })
    list.dispatchEvent(event)
    expect(event.defaultPrevented).toBe(false)
  })

  it('scrolls vertically with top and bottom fades and arrows', () => {
    render(
      <AttachmentGroup
        orientation="vertical"
        navigation="buttons"
        maxHeight={200}
      >
        <Attachment name="a.png" />
        <Attachment name="b.png" />
      </AttachmentGroup>
    )
    const list = screen.getByRole('list')
    expect(list).toHaveStyle({ maxHeight: '200px' })
    expect(list.className).toContain('overflow-y-hidden')
    expect(screen.getByRole('group')).toHaveAttribute(
      'data-orientation',
      'vertical'
    )
    setItemSize(screen.getAllByRole('listitem'), 60, true)
    setItemOffsets(screen.getAllByRole('listitem'), 60, 12, true)
    const scrollTo = jest.fn()
    list.scrollTo = scrollTo as typeof list.scrollTo
    setScroll(list, { total: 500, visible: 200, position: 100, vertical: true })
    scroll(list)
    expect(viewportOf(list).style.maskImage).toBe(
      'linear-gradient(to bottom, transparent, black 24px, black calc(100% - 30px), transparent)'
    )
    fireEvent.click(
      screen.getByRole('button', { name: 'Scroll to next files' })
    )
    expect(scrollTo).toHaveBeenCalledWith({ top: 50, behavior: 'smooth' })
    fireEvent.click(
      screen.getByRole('button', { name: 'Scroll to previous files' })
    )
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 0, behavior: 'smooth' })
  })

  it('centers vertical arrows on the card column', () => {
    render(
      <AttachmentGroup orientation="vertical" navigation="buttons">
        <Attachment name="a.png" layout="card" cardOrientation="horizontal" />
        <Attachment name="b.png" layout="card" cardOrientation="horizontal" />
      </AttachmentGroup>
    )
    const list = screen.getByRole('list')
    const item = screen.getAllByRole('listitem')[0]
    Object.defineProperty(list, 'offsetLeft', { value: 0, configurable: true })
    Object.defineProperty(item, 'offsetLeft', { value: 2, configurable: true })
    Object.defineProperty(item.firstElementChild, 'offsetWidth', {
      value: 256,
      configurable: true,
    })
    setScroll(list, { total: 500, visible: 200, position: 100, vertical: true })
    scroll(list)
    expect(
      screen
        .getByRole('group')
        .style.getPropertyValue('--attachment-nav-center')
    ).toBe('130px')
    expect(
      screen.getByRole('button', { name: 'Scroll to next files' }).className
    ).toContain('left-[var(--attachment-nav-center,50%)]')
  })

  it.each([
    [2.5, '2'],
    [1.5, '1'],
    [3, '2'],
  ])('sizes cards to show %s per view', (itemsPerView, gaps) => {
    renderGroup({ itemsPerView })
    const list = screen.getByRole('list')
    expect(screen.getByRole('group')).toHaveAttribute(
      'data-items-per-view',
      String(itemsPerView)
    )
    expect(list.style.getPropertyValue('--attachment-per-view')).toBe(
      String(itemsPerView)
    )
    expect(list.style.getPropertyValue('--attachment-gaps')).toBe(gaps)
    screen.getAllByRole('listitem').forEach(item => {
      expect(item.className).toContain('var(--attachment-per-view)')
      expect(item).toHaveClass('[&>*]:w-full!')
      expect(item.className).not.toContain('min-w-')
    })
  })

  it('scales the thumbnail, icon and spinner with the card in carousel mode', () => {
    render(
      <AttachmentGroup itemsPerView={2.5}>
        <Attachment name="a.png" layout="card" size="lg" status="uploading" />
        <Attachment
          name="b.png"
          layout="card"
          cardOrientation="horizontal"
          size="sm"
        />
      </AttachmentGroup>
    )
    const [vertical, horizontal] = screen.getAllByTestId('attachment-media')
    expect(vertical).toHaveClass('@container', 'aspect-[4/3]', 'w-full')
    expect(vertical).not.toHaveClass('text-4xl')
    expect(vertical.firstElementChild).toHaveClass(
      'text-[clamp(1rem,28cqi,2.5rem)]'
    )
    expect(
      screen.getByTestId('attachment-spinner').firstElementChild
    ).toHaveClass('size-[clamp(1rem,22cqi,2.25rem)]')
    expect(horizontal).toHaveClass('aspect-square', 'w-[32%]', 'self-start')
    expect(horizontal).not.toHaveClass('w-12', 'self-stretch')
    expect(screen.getByTitle('b.png').parentElement).toHaveClass(
      'overflow-hidden',
      '[contain:size]'
    )
    expect(screen.getByTitle('b.png')).toHaveClass('truncate')
  })

  it('keeps fixed card sizing outside carousel mode', () => {
    render(
      <AttachmentGroup>
        <Attachment
          name="a.png"
          layout="card"
          cardOrientation="horizontal"
          size="sm"
        />
      </AttachmentGroup>
    )
    const media = screen.getByTestId('attachment-media')
    expect(media).toHaveClass('w-12', 'self-stretch')
    expect(media).not.toHaveClass('@container')
    expect(screen.getByTitle('a.png').parentElement).not.toHaveClass(
      '[contain:size]'
    )
  })

  it('ignores itemsPerView when vertical or not positive', () => {
    const { rerender } = render(
      <AttachmentGroup orientation="vertical" itemsPerView={2}>
        <Attachment name="a.png" />
      </AttachmentGroup>
    )
    expect(screen.getByRole('listitem').style.width).toBe('')
    expect(screen.getByRole('group')).not.toHaveAttribute('data-items-per-view')
    rerender(
      <AttachmentGroup itemsPerView={0}>
        <Attachment name="a.png" />
      </AttachmentGroup>
    )
    expect(screen.getByRole('listitem')).not.toHaveClass('[&>*]:w-full!')
  })

  it('fills the parent height when maxHeight is 100%', () => {
    const { rerender } = render(
      <AttachmentGroup orientation="vertical" maxHeight="100%">
        <Attachment name="a.png" />
      </AttachmentGroup>
    )
    const group = screen.getByRole('group')
    const list = screen.getByRole('list')
    expect(group).toHaveClass('flex', 'max-h-full', 'min-h-0', 'flex-col')
    expect(viewportOf(list)).toHaveClass('flex', 'min-h-0', 'flex-col')
    expect(list).toHaveClass('min-h-0')
    expect(list.style.maxHeight).toBe('')
    rerender(
      <AttachmentGroup orientation="vertical">
        <Attachment name="a.png" />
      </AttachmentGroup>
    )
    expect(screen.getByRole('list')).toHaveStyle({ maxHeight: '320px' })
    rerender(
      <AttachmentGroup>
        <Attachment name="a.png" />
      </AttachmentGroup>
    )
    expect(screen.getByRole('group')).not.toHaveClass('max-h-full')
  })

  it('sizes items to fit the group direction', () => {
    const { rerender } = render(
      <AttachmentGroup>
        <Attachment name="a.png" />
      </AttachmentGroup>
    )
    expect(screen.getByRole('listitem')).toHaveClass(
      '[&>[data-layout=row]]:w-64'
    )
    rerender(
      <AttachmentGroup orientation="vertical">
        <Attachment name="a.png" layout="card" cardOrientation="horizontal" />
      </AttachmentGroup>
    )
    expect(screen.getByRole('listitem')).toHaveClass('w-full')
    expect(screen.getByTestId('attachment')).toHaveClass('w-64')
  })

  it('lets a vertical list scroll by hand', () => {
    render(
      <AttachmentGroup orientation="vertical">
        <Attachment name="a.png" />
      </AttachmentGroup>
    )
    expect(screen.getByRole('list').className).toContain('overflow-y-auto')
    expect(screen.getByRole('list').className).toContain('overflow-x-hidden')
    expect(screen.getByRole('list')).toHaveClass('p-0.5', 'scroll-p-0.5')
  })
})

describe('attachment utils', () => {
  it('formats file sizes', () => {
    expect(formatFileSize(0)).toBe('0 B')
    expect(formatFileSize(1023)).toBe('1023 B')
    expect(formatFileSize(1536)).toBe('1.5 KB')
    expect(formatFileSize(1024)).toBe('1 KB')
    expect(formatFileSize(20 * 1024 * 1024)).toBe('20 MB')
    expect(formatFileSize(1024 ** 6)).toBe('1048576 TB')
    expect(formatFileSize(-1)).toBe('')
    expect(formatFileSize(Number.NaN)).toBe('')
  })

  it('detects the file kind from mime type or extension', () => {
    expect(fileKind('a', 'image/png')).toBe('image')
    expect(fileKind('a', 'video/mp4')).toBe('video')
    expect(fileKind('a', 'audio/mpeg')).toBe('audio')
    expect(fileKind('a.PDF')).toBe('pdf')
    expect(fileKind('a', 'application/pdf')).toBe('pdf')
    expect(fileKind('a.zip')).toBe('archive')
    expect(fileKind('a', 'application/x-compressed')).toBe('archive')
    expect(fileKind('a.docx')).toBe('document')
    expect(fileKind('a', 'text/plain')).toBe('document')
    expect(fileKind('README')).toBe('file')
  })
})

describe('components/AttachmentGroup items', () => {
  const items = [
    { id: 'a', name: 'a.png', status: 'success' as const },
    {
      id: 'b',
      name: 'b.pdf',
      layout: 'row' as const,
      status: 'error' as const,
    },
  ]

  it('renders attachments from items with shared settings', () => {
    const onRemove = jest.fn()
    render(
      <AttachmentGroup
        items={[...items, { id: 'c', name: 'c.txt', onRemove }]}
        layout="card"
        removeLabel="Delete"
      />
    )
    const rendered = screen.getAllByTestId('attachment')
    expect(rendered).toHaveLength(3)
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    expect(rendered[0]).toHaveAttribute('data-layout', 'card')
    expect(rendered[1]).toHaveAttribute('data-layout', 'row')
    expect(rendered[2]).toHaveAttribute('data-layout', 'card')
    fireEvent.click(screen.getByRole('button', { name: 'Delete c.txt' }))
    expect(onRemove).toHaveBeenCalledTimes(1)
  })

  it('lets renderItem change the markup of each item', () => {
    render(
      <AttachmentGroup
        items={items}
        layout="card"
        renderItem={(item, props) =>
          item.id === 'a' ? (
            <span data-testid="custom">{props.name}</span>
          ) : (
            <Attachment {...props} />
          )
        }
      />
    )
    expect(screen.getByTestId('custom')).toHaveTextContent('a.png')
    expect(screen.getByTestId('attachment')).toHaveAttribute(
      'data-layout',
      'row'
    )
  })
})
