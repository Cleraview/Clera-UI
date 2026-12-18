import { useCallback, useLayoutEffect, useMemo } from 'react'
import { SELECT_STORY } from 'storybook/internal/core-events'
import type React from 'react'
import { DocsContainer } from '@storybook/addon-docs/blocks'
import { useTheme, getInitialTheme, THEME_STORAGE_KEY } from '@clera/ui/theme'
import { NoticesProvider, PageNotices, readDocNotices } from '@clera/docs'

export type DocsContext = Record<string, unknown>

export type DocsContainerArgs = {
  children: React.ReactNode
  context: DocsContext
}

export type DocWrapperProps = {
  context: DocsContext
  children: React.ReactNode
}

export const DocWrapper: React.FC<DocWrapperProps> = ({ context, children }) => {
  const { handleSetTheme } = useTheme()
  const source = useMemo(
    () =>
      readDocNotices(
        context,
        new URLSearchParams(window.location.search).get('id')
      ),
    [context]
  )
  const navigate = useCallback(
    (storyId: string) =>
      (context as { channel?: { emit: (event: string, payload: unknown) => void } })
        .channel?.emit(SELECT_STORY, { storyId }),
    [context]
  )

  useLayoutEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY) {
        const theme = getInitialTheme()
        handleSetTheme(theme)
      }
    }
    window.addEventListener('storage', handleStorageChange)
    return () => {
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [handleSetTheme])

  return (
    <DocsContainer 
      context={context as unknown as React.ComponentProps<typeof DocsContainer>['context']}
    >
      <NoticesProvider
        notices={source.notices}
        tags={source.tags}
        navigate={navigate}
      >
        <PageNotices />
        {children}
      </NoticesProvider>
    </DocsContainer>
  )
}