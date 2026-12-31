import { BrandLogo } from '@/components/brand-logo'
import { Button } from '@/components/button'

export function AppHeaderScene() {
  return (
    <div className="mx-auto flex max-w-2xl items-center justify-between rounded-md border border-ds-default px-space-md py-space-sm">
      <BrandLogo />
      <div className="flex items-center gap-space-md text-ds-label-md text-ds-default">
        <span>Docs</span>
        <span>Pricing</span>
        <Button size="sm">Sign in</Button>
      </div>
    </div>
  )
}

export function ConsoleHeaderScene() {
  return (
    <div className="mx-auto flex max-w-2xl items-center justify-between rounded-md border border-ds-default px-space-md py-space-sm">
      <BrandLogo variant="console" />
      <span className="text-ds-body-sm text-ds-subtle">Admin console</span>
    </div>
  )
}

export function ClearSpacePreview() {
  return (
    <div className="flex w-full items-center justify-between rounded-md border border-ds-default px-space-lg py-space-md">
      <BrandLogo />
      <span className="text-ds-label-md text-ds-default">Docs</span>
    </div>
  )
}

export function CrowdedPreview() {
  return (
    <div className="flex w-full items-center gap-0 rounded-md border border-ds-default px-space-xs py-space-xs">
      <BrandLogo />
      <span className="text-ds-label-md text-ds-default">
        Docs Pricing Blog Careers
      </span>
    </div>
  )
}
