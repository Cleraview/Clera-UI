import { Banner } from '@/components/banner'
import { MockPage } from '@/components/_core/__stories__/mockSurfaces'

export function MaintenanceScene() {
  return (
    <MockPage
      className="min-h-56"
      banner={
        <Banner
          variant="info"
          title="Scheduled maintenance on Sunday from 02:00 to 03:00 UTC."
        />
      }
    />
  )
}

export function OfflineScene() {
  return (
    <MockPage
      className="min-h-56"
      banner={
        <Banner
          variant="destructive"
          title="We cannot reach the server"
          description="Your changes are kept here and sync when you are back online."
        />
      }
    />
  )
}

export function WholeAppPreview() {
  return <Banner variant="warning" title="Your trial ends in 3 days" />
}

export function OneFormPreview() {
  return <Banner variant="destructive" title="The card number is not valid" />
}

export function SingleBannerPreview() {
  return <Banner variant="destructive" title="We cannot reach the server" />
}

export function StackedBannersPreview() {
  return (
    <div className="flex w-full flex-col">
      <Banner variant="destructive" title="We cannot reach the server" />
      <Banner variant="warning" title="Your trial ends in 3 days" />
      <Banner variant="info" title="New export format" />
    </div>
  )
}

export function ShortBannerPreview() {
  return (
    <Banner
      variant="info"
      title="New export format"
      description="Reports now download as CSV and XLSX."
    />
  )
}

export function WordyBannerPreview() {
  return (
    <Banner
      variant="info"
      description="Please be aware that starting from this release we have changed the way reports are exported, which means that from now on you will be able to download them in more than one file format, including CSV and XLSX, depending on your needs."
    />
  )
}
