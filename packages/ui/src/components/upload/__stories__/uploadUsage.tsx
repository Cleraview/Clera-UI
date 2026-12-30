import { Upload } from '@/components/upload'
import { Button } from '@/components/button'

export function SupportFormScene() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-space-md rounded-md border border-ds-default p-space-lg">
      <span className="text-ds-heading-sm font-semibold text-ds-default">
        Contact support
      </span>
      <span className="rounded-md border border-ds-default px-space-sm py-2 text-ds-body-md text-ds-subtle">
        Describe the problem
      </span>
      <Upload
        maxFiles={3}
        maxSize={10 * 1024 * 1024}
        description="PNG, JPG or PDF up to 10 MB"
        items={[
          {
            id: '1',
            name: 'checkout-error.png',
            size: 482_000,
            type: 'image/png',
            status: 'success',
          },
        ]}
      />
      <div className="flex justify-end">
        <Button size="sm">Send</Button>
      </div>
    </div>
  )
}

export function StatedLimitsPreview() {
  return (
    <Upload className="w-full" description="PDF up to 10 MB, 3 files at most" />
  )
}

export function HiddenLimitsPreview() {
  return <Upload className="w-full" />
}
