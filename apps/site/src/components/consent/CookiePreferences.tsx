'use client'

import React from 'react'
import { Button, Dialog, Switch } from '@clera/ui'
import { analyticsEnabled } from '~/config/analytics'
import { useConsent } from '~/contexts/consent/ConsentContext'

type Category = {
  id: 'necessary' | 'analytics'
  title: string
  description: string
}

const CATEGORIES: Category[] = [
  {
    id: 'necessary',
    title: 'Necessary',
    description:
      'Keeps your theme and this cookie choice. The site needs these to work, so they are always on.',
  },
  {
    id: 'analytics',
    title: 'Analytics',
    description:
      'Google Analytics counts visits and page views so we can improve the docs. No ads and no data selling.',
  },
]

export const CookiePreferences: React.FC = () => {
  const { choice, preferencesOpen, setPreferencesOpen, save } = useConsent()
  const [analytics, setAnalytics] = React.useState(false)

  React.useEffect(() => {
    if (preferencesOpen) setAnalytics(choice?.analytics ?? false)
  }, [preferencesOpen, choice])

  if (!analyticsEnabled) return null

  return (
    <Dialog
      open={preferencesOpen}
      onOpenChange={setPreferencesOpen}
      title="Cookie settings"
      description="Choose which cookies Clera UI may use. Your choice is saved for 180 days."
      size="md"
    >
      <Dialog.Content>
        <ul className="flex list-none flex-col divide-y divide-ds-default">
          {CATEGORIES.map(category => {
            const locked = category.id === 'necessary'
            const titleId = `cookie-${category.id}-title`
            const descriptionId = `cookie-${category.id}-description`
            return (
              <li
                key={category.id}
                className="flex items-start justify-between gap-space-lg py-space-md first:pt-0 last:pb-0"
              >
                <div>
                  <h3
                    id={titleId}
                    className="text-ds-label-md font-semibold text-ds-default"
                  >
                    {category.title}
                  </h3>
                  <p
                    id={descriptionId}
                    className="mt-1 text-ds-body-sm text-ds-subtle"
                  >
                    {category.description}
                  </p>
                </div>
                <Switch
                  aria-labelledby={titleId}
                  aria-describedby={descriptionId}
                  checked={locked ? true : analytics}
                  disabled={locked}
                  onChange={locked ? undefined : setAnalytics}
                />
              </li>
            )
          })}
        </ul>
      </Dialog.Content>
      <Dialog.Footer>
        <Button
          variant="outlineNeutral"
          rounded="full"
          onClick={() => save(false)}
        >
          Reject all
        </Button>
        <Button
          variant="outlineNeutral"
          rounded="full"
          onClick={() => save(analytics)}
        >
          Save choices
        </Button>
        <Button variant="primary" rounded="full" onClick={() => save(true)}>
          Accept all
        </Button>
      </Dialog.Footer>
    </Dialog>
  )
}
