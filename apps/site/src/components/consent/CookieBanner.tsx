'use client'

import { Button } from '@clera/ui'
import { analyticsEnabled } from '~/config/analytics'
import { useConsent } from '~/contexts/consent/ConsentContext'

export const CookieBanner: React.FC = () => {
  const { ready, choice, preferencesOpen, setPreferencesOpen, save } =
    useConsent()
  if (!analyticsEnabled || !ready || choice || preferencesOpen) return null

  return (
    <section
      aria-labelledby="cookie-banner-title"
      className="fixed inset-x-space-md bottom-space-md z-50 mx-auto max-w-3xl rounded-xl border border-ds-default bg-ds-elevation-surface-raised p-space-lg shadow-lg"
    >
      <div className="flex flex-col gap-space-md md:flex-row md:items-center md:gap-space-xl">
        <div className="flex-1">
          <h2
            id="cookie-banner-title"
            className="text-ds-label-lg font-semibold text-ds-default"
          >
            Cookies on Clera UI
          </h2>
          <p className="mt-space-xs text-ds-body-sm text-ds-subtle">
            We use one necessary cookie to remember this choice. With your
            permission we also use Google Analytics to see which pages help
            people most. You can change this any time from Cookie settings in
            the footer.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-space-sm md:flex">
          <Button
            variant="outlineNeutral"
            rounded="full"
            className="order-last col-span-2 md:order-none"
            onClick={() => setPreferencesOpen(true)}
          >
            Customize
          </Button>
          <Button
            variant="outlineNeutral"
            rounded="full"
            onClick={() => save(false)}
          >
            Reject all
          </Button>
          <Button variant="primary" rounded="full" onClick={() => save(true)}>
            Accept all
          </Button>
        </div>
      </div>
    </section>
  )
}

export const CookieSettingsButton: React.FC<{ className?: string }> = ({
  className,
}) => {
  const { setPreferencesOpen } = useConsent()
  if (!analyticsEnabled) return null
  return (
    <button
      type="button"
      className={className}
      onClick={() => setPreferencesOpen(true)}
    >
      Cookie settings
    </button>
  )
}
