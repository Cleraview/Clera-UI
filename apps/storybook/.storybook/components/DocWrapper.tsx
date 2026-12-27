import { useCallback, useLayoutEffect, useMemo } from 'react'
import { SELECT_STORY } from 'storybook/internal/core-events'
import type React from 'react'
import { DocsContainer } from '@storybook/addon-docs/blocks'
import { useTheme, getInitialTheme, THEME_STORAGE_KEY } from '@clera/ui/theme'
import {
  CanvasPreferencesProvider,
  DocPageProvider,
  NoticesProvider,
  PageNotices,
  PlaygroundPreviewProvider,
  readDocNotices,
  readDocPage,
} from '@clera/docs'

export type DocsContext = Record<string, unknown>

const playgroundPreviewUrl = (storyId: string) =>
  `iframe.html?id=${encodeURIComponent(storyId)}&viewMode=story&clera-playground`

export type DocsContainerArgs = {
  children: React.ReactNode
  context: DocsContext
}

export type DocWrapperProps = {
  context: DocsContext
  children: React.ReactNode
}

export const DocWrapper: React.FC<DocWrapperProps> = ({
  context,
  children,
}) => {
  const { handleSetTheme } = useTheme()
  const currentId = new URLSearchParams(window.location.search).get('id')
  const source = useMemo(
    () => readDocNotices(context, currentId),
    [context, currentId]
  )
  const page = useMemo(
    () => readDocPage(context, currentId),
    [context, currentId]
  )
  const navigate = useCallback(
    (storyId: string) =>
      (
        context as {
          channel?: { emit: (event: string, payload: unknown) => void }
        }
      ).channel?.emit(SELECT_STORY, { storyId }),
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
      context={
        context as unknown as React.ComponentProps<
          typeof DocsContainer
        >['context']
      }
    >
      <NoticesProvider
        notices={source.notices}
        tags={source.tags}
        navigate={navigate}
      >
        <DocPageProvider title={page.title} related={page.related}>
          <PlaygroundPreviewProvider previewUrl={playgroundPreviewUrl}>
            <CanvasPreferencesProvider key={page.title}>
              <PageNotices />
              {children}
            </CanvasPreferencesProvider>
          </PlaygroundPreviewProvider>
        </DocPageProvider>
      </NoticesProvider>
    </DocsContainer>
  )
}
