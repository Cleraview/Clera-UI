import { render } from '@testing-library/react'
import { SiDropbox } from 'react-icons/si'
import { Upload } from '@/components/upload'
import { axe } from '@/test-utils/axe'

describe('components/upload accessibility', () => {
  it('has no violations for an upload area', async () => {
    const { container } = render(
      <Upload maxSize={5 * 1024 * 1024} maxFiles={3} />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
  it('has no violations with files, errors and import sources', async () => {
    const { container } = render(
      <Upload
        maxSize={5 * 1024 * 1024}
        maxFiles={3}
        sources={[
          {
            id: 'dropbox',
            label: 'Dropbox',
            icon: <SiDropbox />,
            onSelect: () => undefined,
          },
        ]}
        items={[
          { id: 'a', name: 'report.pdf', size: 2048, status: 'success' },
          { id: 'b', name: 'photo.png', status: 'uploading', progress: 40 },
          {
            id: 'c',
            name: 'notes.txt',
            status: 'error',
            error: 'Network error',
          },
        ]}
        onRemove={() => undefined}
        onRetry={() => undefined}
      />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
