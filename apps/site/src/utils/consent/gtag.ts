type Gtag = (...args: unknown[]) => void

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: Gtag
  }
}

export const ensureGtag = (): Gtag => {
  window.dataLayer = window.dataLayer ?? []
  if (!window.gtag) {
    window.gtag = function gtag() {
      window.dataLayer!.push(arguments)
    }
    window.gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
      wait_for_update: 500,
    })
  }
  return window.gtag
}

export const updateAnalyticsConsent = (granted: boolean) => {
  ensureGtag()('consent', 'update', {
    analytics_storage: granted ? 'granted' : 'denied',
  })
}
