import { Attachment } from '@/components/attachment'
import { Button } from '@/components/button'

export function TicketScene() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-space-sm rounded-md border border-ds-default p-space-md">
      <span className="text-ds-label-md font-semibold text-ds-default">
        Reply to ticket #4821
      </span>
      <span className="rounded-md border border-ds-default px-space-sm py-2 text-ds-body-md text-ds-subtle">
        Here are the screenshots and the log you asked for.
      </span>
      <div className="flex flex-col gap-space-xs">
        <Attachment
          name="checkout-error.png"
          type="image/png"
          fileSize={482_000}
          status="success"
        />
        <Attachment
          name="server.log"
          type="text/plain"
          fileSize={1_240_000}
          status="uploading"
          progress={62}
        />
      </div>
      <div className="flex justify-end">
        <Button size="sm">Send reply</Button>
      </div>
    </div>
  )
}

export function ClearErrorPreview() {
  return (
    <Attachment
      className="w-full"
      name="contract.pdf"
      type="application/pdf"
      fileSize={18_400_000}
      status="error"
      error="Larger than 10 MB"
      onRetry={() => undefined}
    />
  )
}

export function VagueErrorPreview() {
  return (
    <Attachment
      className="w-full"
      name="contract.pdf"
      type="application/pdf"
      fileSize={18_400_000}
      status="error"
      error="Something went wrong"
    />
  )
}

export function FullNamePreview() {
  return (
    <Attachment
      className="w-full"
      name="Q3 board deck final.pdf"
      type="application/pdf"
      fileSize={3_200_000}
    />
  )
}

export function RenamedPreview() {
  return <Attachment className="w-full" name="file1" fileSize={3_200_000} />
}
