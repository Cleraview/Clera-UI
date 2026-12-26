import { useState } from 'react'
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { useUploadQueue } from '@/hooks/files/use-upload-queue'
import { Upload, matchesAccept, validateFiles, type UploadItem } from '..'
import { describeItemChanges } from '@/components/upload/Upload'

const makeFile = (name: string, type = '', size = 100) => {
  const file = new File(['x'], name, { type })
  Object.defineProperty(file, 'size', { value: size })
  return file
}

const pick = (files: File[]) =>
  fireEvent.change(screen.getByTestId('upload-input'), {
    target: { files },
  })

const drop = (files: File[]) =>
  fireEvent.drop(screen.getByTestId('upload-dropzone'), {
    dataTransfer: { files, dropEffect: 'none' },
  })

describe('components/Upload', () => {
  it('renders the default prompt and hints', () => {
    render(<Upload maxSize={5 * 1024 * 1024} maxFiles={3} />)
    expect(screen.getByText(/Drag and drop files here/)).toBeInTheDocument()
    expect(
      screen.getByRole('button', {
        name: 'Drag and drop files here, or browse Up to 5 MB · 3 files max',
      })
    ).not.toHaveAttribute('aria-describedby')
    expect(screen.getByText('Up to 5 MB · 3 files max')).toBeInTheDocument()
    expect(screen.getByTestId('upload-input')).toHaveAttribute('multiple')
  })

  it('uses singular copy and custom content', () => {
    const { rerender } = render(<Upload multiple={false} />)
    expect(screen.getByText(/Drag and drop a file here/)).toBeInTheDocument()
    rerender(
      <Upload
        title="Add your resume"
        description="PDF only"
        icon={<span data-testid="custom-icon" />}
      />
    )
    expect(screen.getByText('Add your resume')).toBeInTheDocument()
    expect(screen.getByText('PDF only')).toBeInTheDocument()
    expect(screen.getByTestId('custom-icon')).toBeInTheDocument()
  })

  it('reports picked files and resets the input', () => {
    const onFilesAdded = jest.fn()
    render(<Upload onFilesAdded={onFilesAdded} />)
    const file = makeFile('a.png', 'image/png')
    pick([file])
    expect(onFilesAdded).toHaveBeenCalledWith([file])
    expect(screen.getByTestId('upload-input')).toHaveValue('')
  })

  it('opens the file picker by click, browse text and keyboard', () => {
    render(<Upload />)
    const input = screen.getByTestId('upload-input') as HTMLInputElement
    const click = jest.spyOn(input, 'click')
    const zone = screen.getByTestId('upload-dropzone')
    expect(zone).toHaveAttribute('tabindex', '0')
    fireEvent.click(zone)
    fireEvent.click(screen.getByText('browse'))
    fireEvent.keyDown(zone, { key: 'Enter' })
    fireEvent.keyDown(zone, { key: ' ' })
    fireEvent.keyDown(zone, { key: 'a' })
    expect(click).toHaveBeenCalledTimes(4)
  })

  it('passes the browse text to a title function', () => {
    const title = jest.fn(({ browse }) => <>Drop your CV or {browse}</>)
    render(<Upload title={title} multiple={false} browseLabel="choose" />)
    expect(title).toHaveBeenCalledWith(
      expect.objectContaining({ multiple: false, disabled: false })
    )
    expect(
      screen.getByRole('button', { name: 'Drop your CV or choose' })
    ).toBeInTheDocument()
  })

  it('applies the border variant and per part classes', () => {
    render(
      <Upload
        variant="ghost"
        maxSize={1024}
        classNames={{
          dropzone: 'bg-ds-success data-dragging:border-ds-success',
          icon: 'icon-class',
          title: 'title-class',
          description: 'description-class',
          browse: 'browse-class',
          errors: 'errors-class',
        }}
      />
    )
    const zone = screen.getByTestId('upload-dropzone')
    expect(zone).toHaveClass(
      'border-transparent',
      'bg-ds-success',
      'data-dragging:border-ds-success',
      'data-dragging:bg-ds-primary'
    )
    expect(zone).not.toHaveClass('bg-ds-elevation-surface-sunken')
    expect(screen.getByText('browse')).toHaveClass('browse-class')
    expect(screen.getByText(/Drag and drop/)).toHaveClass('title-class')
    expect(screen.getByText('Up to 1 KB')).toHaveClass('description-class')
    expect(zone.firstElementChild).toHaveClass('icon-class')
    drop([makeFile('big.png', 'image/png', 4096)])
    expect(screen.getByRole('alert')).toHaveClass('errors-class')
  })

  it('tracks drag state and accepts dropped files', () => {
    const onFilesAdded = jest.fn()
    render(<Upload onFilesAdded={onFilesAdded} />)
    const zone = screen.getByTestId('upload-dropzone')
    fireEvent.dragEnter(zone)
    fireEvent.dragEnter(zone)
    expect(zone).toHaveAttribute('data-dragging', 'true')
    fireEvent.dragLeave(zone)
    expect(zone).toHaveAttribute('data-dragging', 'true')
    fireEvent.dragLeave(zone)
    expect(zone).not.toHaveAttribute('data-dragging')
    fireEvent.dragEnter(zone)
    fireEvent.dragOver(zone, { dataTransfer: { dropEffect: 'none' } })
    const file = makeFile('a.txt', 'text/plain')
    drop([file])
    expect(zone).not.toHaveAttribute('data-dragging')
    expect(onFilesAdded).toHaveBeenCalledWith([file])
  })

  it('rejects files and shows why', () => {
    const onFilesAdded = jest.fn()
    const onFilesRejected = jest.fn()
    render(
      <Upload
        accept="image/*"
        maxSize={1024}
        maxFiles={2}
        items={[{ id: '1', name: 'existing.png' }]}
        onFilesAdded={onFilesAdded}
        onFilesRejected={onFilesRejected}
      />
    )
    const ok = makeFile('ok.png', 'image/png', 10)
    const big = makeFile('big.png', 'image/png', 4096)
    const wrong = makeFile('doc.pdf', 'application/pdf')
    const extra = makeFile('extra.png', 'image/png', 10)
    pick([ok, big, wrong, extra])
    expect(onFilesAdded).toHaveBeenCalledWith([ok])
    expect(onFilesRejected).toHaveBeenCalledWith([
      { file: big, reason: 'size' },
      { file: wrong, reason: 'type' },
      { file: extra, reason: 'count' },
    ])
    const alert = screen.getByRole('alert')
    expect(alert).toHaveTextContent('big.png is larger than 1 KB.')
    expect(alert).toHaveTextContent('doc.pdf is not an accepted file type.')
    expect(alert).toHaveTextContent('You can upload up to 2 files.')
    expect(screen.getByTestId('upload-dropzone')).toHaveAttribute(
      'aria-describedby'
    )
  })

  it('formats rejections with a custom message', () => {
    render(<Upload accept=".pdf" formatRejection={r => `No ${r.file.name}`} />)
    pick([makeFile('a.png', 'image/png')])
    expect(screen.getByRole('alert')).toHaveTextContent('No a.png')
  })

  it('ignores input while disabled', () => {
    const onFilesAdded = jest.fn()
    render(<Upload disabled onFilesAdded={onFilesAdded} />)
    const zone = screen.getByTestId('upload-dropzone')
    const input = screen.getByTestId('upload-input') as HTMLInputElement
    const click = jest.spyOn(input, 'click')
    fireEvent.click(zone)
    fireEvent.keyDown(zone, { key: 'Enter' })
    fireEvent.dragEnter(zone)
    drop([makeFile('a.png')])
    pick([])
    expect(click).not.toHaveBeenCalled()
    expect(zone).not.toHaveAttribute('data-dragging')
    expect(zone).toHaveAttribute('aria-disabled', 'true')
    expect(zone).toHaveAttribute('data-disabled', 'true')
    expect(zone).toHaveAttribute('tabindex', '-1')
    expect(onFilesAdded).not.toHaveBeenCalled()
  })

  it('renders items as attachments with actions', () => {
    const onRemove = jest.fn()
    const onRetry = jest.fn()
    const items: UploadItem[] = [
      { id: '1', name: 'a.png', status: 'uploading', progress: 40 },
      { id: '2', name: 'b.pdf', status: 'error', error: 'Failed' },
    ]
    render(<Upload items={items} onRemove={onRemove} onRetry={onRetry} />)
    expect(screen.getAllByTestId('attachment')).toHaveLength(2)
    fireEvent.click(screen.getByRole('button', { name: 'Cancel upload a.png' }))
    fireEvent.click(screen.getByRole('button', { name: 'Retry b.pdf' }))
    expect(onRemove).toHaveBeenCalledWith(items[0])
    expect(onRetry).toHaveBeenCalledWith(items[1])
  })

  it('renders items as scrollable cards', () => {
    render(
      <Upload
        layout="cards"
        size="sm"
        navigation="buttons"
        itemsPerView={1.5}
        progressDisplay="bar"
        items={[
          { id: '1', name: 'a.png', status: 'uploading', progress: 20 },
          { id: '2', name: 'b.png' },
        ]}
      />
    )
    expect(screen.getByRole('group', { name: 'Files' })).toHaveAttribute(
      'data-navigation',
      'buttons'
    )
    expect(screen.getByRole('group', { name: 'Files' })).toHaveAttribute(
      'data-items-per-view',
      '1.5'
    )
    const cards = screen.getAllByTestId('attachment')
    expect(cards).toHaveLength(2)
    cards.forEach(card => {
      expect(card).toHaveAttribute('data-layout', 'card')
      expect(card).toHaveClass('w-32')
    })
    expect(screen.queryByTestId('attachment-ring')).not.toBeInTheDocument()
  })

  it('passes confirmation per item to the actions', () => {
    const onRemove = jest.fn()
    const items: UploadItem[] = [
      { id: '1', name: 'a.png' },
      { id: '2', name: 'b.pdf' },
    ]
    render(
      <Upload
        items={items}
        onRemove={onRemove}
        confirmRemove={item =>
          item.name.endsWith('.pdf') && { title: `Delete ${item.name}?` }
        }
      />
    )
    fireEvent.click(screen.getByRole('button', { name: 'Remove a.png' }))
    expect(onRemove).toHaveBeenCalledWith(items[0])
    fireEvent.click(screen.getByRole('button', { name: 'Remove b.pdf' }))
    expect(screen.getByRole('alertdialog')).toHaveTextContent('Delete b.pdf?')
    expect(onRemove).toHaveBeenCalledTimes(1)
  })

  it('splits the group direction from the card shape', () => {
    const items: UploadItem[] = [{ id: '1', name: 'a.png' }]
    const { rerender } = render(<Upload items={items} />)
    const group = () => screen.getByRole('group', { name: 'Files' })
    expect(group()).toHaveAttribute('data-orientation', 'vertical')
    rerender(<Upload items={items} layout="cards" />)
    expect(group()).toHaveAttribute('data-orientation', 'horizontal')
    rerender(
      <Upload
        items={items}
        layout="cards"
        orientation="vertical"
        cardOrientation="horizontal"
      />
    )
    expect(group()).toHaveAttribute('data-orientation', 'vertical')
    expect(screen.getByTestId('attachment')).toHaveAttribute(
      'data-orientation',
      'horizontal'
    )
    rerender(<Upload items={items} orientation="horizontal" />)
    expect(group()).toHaveAttribute('data-orientation', 'horizontal')
    expect(screen.getByTestId('attachment')).toHaveAttribute(
      'data-layout',
      'row'
    )
  })

  it('renders sources that can feed files through the same checks', () => {
    const onFilesAdded = jest.fn()
    const onFilesRejected = jest.fn()
    const picked = makeFile('photo.png', 'image/png')
    const rejected = makeFile('notes.txt', 'text/plain')
    const onSelect = jest.fn(({ addFiles }) => addFiles([picked, rejected]))
    render(
      <Upload
        accept="image/*"
        onFilesAdded={onFilesAdded}
        onFilesRejected={onFilesRejected}
        sources={[
          { id: 'drive', label: 'Google Drive', onSelect },
          {
            id: 'dropbox',
            label: 'Dropbox',
            onSelect: jest.fn(),
            disabled: true,
          },
        ]}
      />
    )
    expect(screen.getByText('Or import from')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Dropbox' })).toBeDisabled()
    fireEvent.click(screen.getByRole('button', { name: 'Google Drive' }))
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(onFilesAdded).toHaveBeenCalledWith([picked])
    expect(onFilesRejected).toHaveBeenCalledWith([
      { file: rejected, reason: 'type' },
    ])
  })

  it('disables every source while the upload is disabled', () => {
    render(
      <Upload
        disabled
        sources={[{ id: 'drive', label: 'Google Drive', onSelect: jest.fn() }]}
      />
    )
    expect(screen.getByRole('button', { name: 'Google Drive' })).toBeDisabled()
  })

  it.each([
    ['bottom', 'after'],
    ['end', 'after'],
    ['top', 'before'],
    ['start', 'before'],
  ] as const)('places files %s of the drop area', (placement, order) => {
    render(
      <Upload
        itemsPlacement={placement}
        items={[{ id: '1', name: 'a.png', status: 'success' }]}
      />
    )
    const zone = screen.getByTestId('upload-dropzone')
    const group = screen.getByRole('group', { name: 'Files' })
    const following =
      zone.compareDocumentPosition(group) & Node.DOCUMENT_POSITION_FOLLOWING
    expect(Boolean(following)).toBe(order === 'after')
    expect(zone.closest('[data-items-placement]')).toHaveAttribute(
      'data-items-placement',
      placement
    )
  })

  it('renders children below the dropzone', () => {
    render(
      <Upload>
        <p>Extra</p>
      </Upload>
    )
    expect(screen.getByText('Extra')).toBeInTheDocument()
  })
})

describe('upload validation', () => {
  it('matches accept rules by extension, wildcard and exact type', () => {
    expect(matchesAccept(makeFile('a.PDF'), '.pdf')).toBe(true)
    expect(matchesAccept(makeFile('a.png', 'image/png'), 'image/*')).toBe(true)
    expect(
      matchesAccept(makeFile('a', 'application/json'), 'application/json')
    ).toBe(true)
    expect(
      matchesAccept(makeFile('a.txt', 'text/plain'), 'image/*, .pdf')
    ).toBe(false)
    expect(matchesAccept(makeFile('a.txt'), ' ')).toBe(true)
  })

  it('keeps only the first file when multiple is off', () => {
    const a = makeFile('a.png')
    const b = makeFile('b.png')
    expect(validateFiles([a, b], { multiple: false })).toEqual({
      accepted: [a],
      rejected: [],
    })
  })
})

describe('components/Upload with a queue', () => {
  it('uploads picked files with the upload prop and lists them', async () => {
    let finish: (value: unknown) => void = () => {}
    const upload = jest.fn(
      () =>
        new Promise(resolve => {
          finish = resolve
        })
    )
    const onUploaded = jest.fn()
    render(<Upload upload={upload} onUploaded={onUploaded} />)

    pick([makeFile('a.txt')])
    expect(upload).toHaveBeenCalledTimes(1)
    expect(screen.getByTestId('attachment')).toHaveAttribute(
      'data-status',
      'uploading'
    )

    await act(async () => finish({ id: 'f1' }))
    expect(screen.getByTestId('attachment')).toHaveAttribute(
      'data-status',
      'success'
    )
    expect(onUploaded).toHaveBeenCalledWith(
      { id: 'f1' },
      expect.objectContaining({ name: 'a.txt' })
    )
  })

  it('renders a shared queue and lets props override its actions', async () => {
    const Harness = ({
      onRemove,
    }: {
      onRemove?: (item: UploadItem) => void
    }) => {
      const queue = useUploadQueue<{ id: string }>({
        upload: jest.fn(),
        initial: [{ id: 'f1' }],
        toAttachment: record => ({ id: record.id, name: 'saved.pdf' }),
      })
      return (
        <>
          <Upload queue={queue} onRemove={onRemove} />
          <output data-testid="queue-count">{queue.items.length}</output>
        </>
      )
    }

    const onRemove = jest.fn()
    const { unmount } = render(<Harness onRemove={onRemove} />)
    fireEvent.click(screen.getByRole('button', { name: 'Remove saved.pdf' }))
    expect(onRemove).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'f1', name: 'saved.pdf' })
    )
    unmount()

    render(<Harness />)
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Remove saved.pdf' }))
    })
    expect(screen.getByTestId('queue-count')).toHaveTextContent('0')
  })

  it('hides its own list with hideItems', () => {
    render(
      <Upload
        hideItems
        items={[{ id: '1', name: 'a.txt', status: 'success' }]}
      />
    )
    expect(screen.queryByTestId('attachment')).not.toBeInTheDocument()
  })
})

describe('components/Upload announcements and focus', () => {
  const file = (id: string, status?: UploadItem['status']): UploadItem => ({
    id,
    name: `${id}.png`,
    status,
  })

  it('describes added, uploaded, failed and removed files', () => {
    expect(describeItemChanges([], [file('a'), file('b')])).toBe(
      '2 files added'
    )
    expect(
      describeItemChanges(
        [file('a', 'uploading'), file('b', 'uploading')],
        [file('a', 'success'), file('b', 'error')]
      )
    ).toBe('a.png uploaded. b.png failed to upload')
    expect(
      describeItemChanges(
        [file('a', 'uploading')],
        [{ ...file('a', 'error'), error: 'Network error' }]
      )
    ).toBe('')
    expect(describeItemChanges([file('a'), file('b')], [file('b')])).toBe(
      'a.png removed'
    )
  })

  it('announces file changes in a polite status region', () => {
    const { rerender } = render(<Upload items={[]} />)
    const status = screen.getByRole('status')
    expect(status).toBeEmptyDOMElement()
    rerender(<Upload items={[file('a', 'uploading')]} />)
    expect(status).toHaveTextContent('a.png added')
    rerender(<Upload items={[file('a', 'success')]} />)
    expect(status).toHaveTextContent('a.png uploaded')
    rerender(<Upload items={[]} />)
    expect(status).toHaveTextContent('a.png removed')
  })

  it('does not announce the files it starts with', () => {
    render(<Upload items={[file('a', 'success')]} />)
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  const Removable = () => {
    const [items, setItems] = useState([file('a'), file('b')])
    return (
      <Upload
        items={items}
        onRemove={item =>
          setItems(list => list.filter(entry => entry.id !== item.id))
        }
      />
    )
  }

  it('moves focus to the next file, then to the drop area, after removing', async () => {
    render(<Removable />)
    const removeA = screen.getByRole('button', { name: 'Remove a.png' })
    removeA.focus()
    fireEvent.click(removeA)
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Remove b.png' })).toHaveFocus()
    )
    fireEvent.click(screen.getByRole('button', { name: 'Remove b.png' }))
    await waitFor(() =>
      expect(screen.getByTestId('upload-dropzone')).toHaveFocus()
    )
  })

  it('leaves focus alone when it is still on the page', async () => {
    render(
      <>
        <button type="button">Elsewhere</button>
        <Removable />
      </>
    )
    const elsewhere = screen.getByRole('button', { name: 'Elsewhere' })
    elsewhere.focus()
    fireEvent.click(screen.getByRole('button', { name: 'Remove a.png' }))
    await act(
      () => new Promise(resolve => requestAnimationFrame(() => resolve(null)))
    )
    expect(elsewhere).toHaveFocus()
  })
})
