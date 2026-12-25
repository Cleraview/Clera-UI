export type ConsentCategory = 'necessary' | 'analytics'

export type ConsentChoice = { analytics: boolean; updatedAt: string }

export const CONSENT_COOKIE = 'clera_consent'

export const CONSENT_VERSION = 1

const MAX_AGE = 60 * 60 * 24 * 180

export const readConsent = (): ConsentChoice | null => {
  if (typeof document === 'undefined') return null
  const raw = document.cookie
    .split('; ')
    .find(part => part.startsWith(`${CONSENT_COOKIE}=`))
    ?.slice(CONSENT_COOKIE.length + 1)
  if (!raw) return null
  try {
    const value = JSON.parse(decodeURIComponent(raw))
    if (value?.v !== CONSENT_VERSION) return null
    return { analytics: value.analytics === true, updatedAt: value.at }
  } catch {
    return null
  }
}

export const writeConsent = (analytics: boolean): ConsentChoice => {
  const choice = { analytics, updatedAt: new Date().toISOString() }
  const value = encodeURIComponent(
    JSON.stringify({ v: CONSENT_VERSION, analytics, at: choice.updatedAt })
  )
  const secure = location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${CONSENT_COOKIE}=${value}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${secure}`
  return choice
}

export const clearAnalyticsCookies = () => {
  const host = location.hostname
  const domains = [
    '',
    `; Domain=${host}`,
    `; Domain=.${host.replace(/^www\./, '')}`,
  ]
  document.cookie
    .split('; ')
    .map(part => part.split('=')[0])
    .filter(
      name => name === '_ga' || name.startsWith('_ga_') || name === '_gid'
    )
    .forEach(name =>
      domains.forEach(domain => {
        document.cookie = `${name}=; Max-Age=0; Path=/${domain}`
      })
    )
}
