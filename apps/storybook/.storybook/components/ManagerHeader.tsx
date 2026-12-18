import React, { useState, useLayoutEffect, useMemo, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { MouseEvent } from 'react'
import { useStorybookApi, useStorybookState } from 'storybook/manager-api'
import {
  FiSidebar,
  FiSliders,
  FiSearch,
} from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa'
import { WiMoonAltThirdQuarter } from 'react-icons/wi'
import { light, dark } from '../theme'
import { SearchPalette } from './SearchPalette'
import { AnnouncementBar } from './AnnouncementBar'
import { cn } from '@clera/ui/utils'

export const ADDON_ID = 'custom-header'
export const TOOL_ID = `${ADDON_ID}/tool`

const LANDING_STORY_ID = 'charts-overview--docs'
const PLAYGROUND_EVENT = 'clera/playground'

type ThemeMode = 'light' | 'dark' | 'system'

const THEME_IMAGES = {
  light: '/images/themes/light.svg',
  dark: '/images/themes/dark.svg',
}

const THEME_MODES: { mode: ThemeMode; label: string }[] = [
  { mode: 'light', label: 'Light' },
  { mode: 'dark', label: 'Dark' },
  { mode: 'system', label: 'Match browser' },
]

const UI_COMPONENTS_STORY_ID = 'components--docs'

const isComponentsStory = (id: string) =>
  id === UI_COMPONENTS_STORY_ID || id.startsWith('components-')

const isChartsStory = (id: string) => id.startsWith('charts-')

const prefersDark = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-color-scheme: dark)').matches

const resolveDark = (mode: ThemeMode) =>
  mode === 'dark' || (mode === 'system' && prefersDark())

export const ManagerHeader = () => {
  const api = useStorybookApi()
  const state = useStorybookState() as unknown as {
    viewMode?: string
    storyId?: string
  }
  const [ currentStoryId, setCurrentStoryId ] = useState<string | null>(null)
  const [themeMode, setThemeMode] = useState<ThemeMode>(
    () => (window.localStorage.getItem('themeMode') as ThemeMode) || 'system'
  )
  const [themeMenuOpen, setThemeMenuOpen] = useState(false)
  const [systemDark, setSystemDark] = useState(prefersDark)

  const navMenus = useMemo(() => [
    {
      label: 'Documentation',
      url: 'overview--docs',
      isActive: (id: string) => !isComponentsStory(id) && !isChartsStory(id),
    },
    {
      label: 'Components',
      url: UI_COMPONENTS_STORY_ID,
      isActive: isComponentsStory,
    },
    { label: 'Charts', url: LANDING_STORY_ID, isActive: isChartsStory },
  ], [])

  const [searchOpen, setSearchOpen] = useState(false)
  const [navHidden, setNavHidden] = useState<boolean>(() => {
    try {
      const stored = window.localStorage.getItem('sidebarCollapsed')
      if (stored === 'true') return true
      if (stored === 'false') return false
    } catch {}
    return (
      typeof window !== 'undefined' &&
      window.matchMedia('(max-width: 768px)').matches
    )
  })
  const [panelOpen, setPanelOpen] = useState(false)
  const isMac =
    typeof navigator !== 'undefined' && /mac/i.test(navigator.platform)

  const viewModeRef = useRef(state.viewMode)
  viewModeRef.current = state.viewMode

  const applyTheme = (mode: ThemeMode) => {
    const isDark = resolveDark(mode)
    api.setOptions({ theme: isDark ? dark : light })
    try {
      window.localStorage.setItem('themeMode', mode)
      window.localStorage.setItem('theme', isDark ? 'dark' : 'light')
      if (isDark) document.documentElement.setAttribute('data-theme', 'dark')
      else document.documentElement.removeAttribute('data-theme')
    } catch (e) {}
  }

  const onSelectTheme = (mode: ThemeMode) => {
    setThemeMode(mode)
    applyTheme(mode)
    setThemeMenuOpen(false)
  }

  const onNavClick = (storyId: string) => (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()

    api.selectStory(storyId)
    setCurrentStoryId(storyId)
  }

  const isMobile = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(max-width: 768px)').matches

  const onToggleNav = () => {
    setNavHidden(h => {
      const next = !h
      try {
        window.localStorage.setItem('sidebarCollapsed', String(next))
      } catch {}
      return next
    })
  }

  const onTogglePanel = () => {
    if (isMobile()) setPanelOpen(o => !o)
    else api.togglePanel()
  }

  useLayoutEffect(() => {
    applyTheme(themeMode)
  }, [])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      setSystemDark(media.matches)
      if (themeMode === 'system') applyTheme('system')
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [themeMode])

  useEffect(() => {
    const { storyId } = api.getUrlState()
    setCurrentStoryId(storyId as string)
  }, [])

  useEffect(() => {
    if (state.storyId) setCurrentStoryId(state.storyId)
  }, [state.storyId])

  // The charts landing is its own full-width page, so it hides the sidebar
  // without touching the user's collapse preference.
  useEffect(() => {
    document.body.classList.toggle(
      'clera-landing',
      state.storyId === LANDING_STORY_ID
    )
  }, [state.storyId])

  useEffect(() => {
    document.body.classList.toggle('clera-nav-hidden', navHidden)
  }, [navHidden])

  const navBeforePlayground = useRef<boolean | null>(null)

  useEffect(() => {
    const onPlayground = ({ active }: { active: boolean }) => {
      if (active) {
        setNavHidden(hidden => {
          if (navBeforePlayground.current === null)
            navBeforePlayground.current = hidden
          return true
        })
        return
      }
      const previous = navBeforePlayground.current
      navBeforePlayground.current = null
      if (previous !== null) setNavHidden(previous)
    }
    api.on(PLAYGROUND_EVENT, onPlayground)
    return () => api.off(PLAYGROUND_EVENT, onPlayground)
  }, [api])

  const isFullscreen = api.getIsFullscreen()

  useEffect(() => {
    document.body.classList.toggle(
      'clera-story-view',
      state.viewMode === 'story'
    )
  }, [state.viewMode])

  useEffect(() => {
    document.body.classList.toggle('clera-fullscreen', isFullscreen)
  }, [isFullscreen])

  useEffect(() => {
    document.body.classList.toggle('clera-panel-open', panelOpen)
  }, [panelOpen])

  useEffect(() => {
    let stored: string | null = null
    try {
      stored = window.localStorage.getItem('sidebarCollapsed')
    } catch {}
    if (stored != null) return
    if (isMobile()) setNavHidden(true)
  }, [])

  useEffect(() => {
    const onDocClick = (e: globalThis.MouseEvent) => {
      if (!isMobile()) return
      const target = e.target as HTMLElement | null
      if (target && target.closest('.sidebar-container a')) setNavHidden(true)
    }
    document.addEventListener('click', onDocClick)
    return () => document.removeEventListener('click', onDocClick)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const inField =
        !!target &&
        (/^(input|textarea|select)$/i.test(target.tagName) ||
          target.isContentEditable)
      const isSearch =
        ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') ||
        (e.key === '/' && !inField)
      if (isSearch) {
        e.preventDefault()
        e.stopPropagation()
        setSearchOpen(true)
        return
      }
      const isControls =
        !inField &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        e.key.toLowerCase() === 'a' &&
        viewModeRef.current === 'story'
      if (isControls) {
        e.preventDefault()
        e.stopPropagation()
        // if (isMobile()) setPanelOpen(o => !o)
        // else 
        api.togglePanel()
      }
    }
    window.addEventListener('keydown', onKeyDown, true)
    return () => window.removeEventListener('keydown', onKeyDown, true)
  }, [])

  return (
    <div className="manager-header">
      <AnnouncementBar />
      {typeof document !== 'undefined' &&
        createPortal(
          <button
            className="icon-button sidebar-toggle-handle"
            onClick={onToggleNav}
            title="Toggle sidebar"
            aria-label="Toggle sidebar"
          >
            {FiSidebar && <FiSidebar className="header-icon" />}
          </button>,
          document.body
        )}

      {typeof document !== 'undefined' &&
        !navHidden &&
        createPortal(
          <div
            className="clera-nav-backdrop"
            onClick={() => setNavHidden(true)}
            aria-hidden="true"
          />,
          document.body
        )}

      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />

      <div className="manager-header-wrapper">
        <div className="left-section">
          <div className="brand-logo-container">
            <img src="/brand-logo-ui.png" alt="Logo" className="brand-logo" />
          </div>
        </div>

        <nav className="nav-menu">
          {navMenus.map(navMenu => (
            <button
              key={navMenu.url}
              onClick={onNavClick(navMenu.url)}
              className={cn(
                'nav-button',
                currentStoryId && navMenu.isActive(currentStoryId) && 'active'
              )}
            >
              {navMenu.label}
            </button>
          ))}
        </nav>

        <div className="right-section">
          <div className="header-tooltip-anchor">
            <button
              type="button"
              className="header-icon-button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search stories"
              aria-describedby="search-trigger-tooltip"
            >
              <FiSearch className="header-icon-button-icon" aria-hidden="true" />
            </button>
            <span
              id="search-trigger-tooltip"
              role="tooltip"
              className="header-tooltip"
            >
              Search <kbd>{isMac ? '⌘K' : 'Ctrl K'}</kbd>
            </span>
          </div>

          <a
            href="https://github.com/Cleraview/Clera-UI"
            target="_blank"
            rel="noreferrer noopener"
            className="icon-link"
            title="Repository"
          >
            {FaGithub && <FaGithub className="icon-github" />}
          </a>

          {state.viewMode === 'story' && (
            <div className="header-tooltip-anchor">
              <button
                type="button"
                className="header-icon-button"
                onClick={onTogglePanel}
                aria-label="Toggle controls panel"
                aria-describedby="controls-toggle-tooltip"
              >
                <FiSliders className="header-icon-button-icon" aria-hidden="true" />
              </button>
              <span
                id="controls-toggle-tooltip"
                role="tooltip"
                className="header-tooltip"
              >
                Controls <kbd>A</kbd>
              </span>
            </div>
          )}
          
          <div className="divider" aria-hidden="true" />

          <div className="theme-dropdown">
            <button
              type="button"
              className="theme-trigger"
              onClick={() => setThemeMenuOpen(o => !o)}
              aria-haspopup="menu"
              aria-expanded={themeMenuOpen}
            >
              <WiMoonAltThirdQuarter className="theme-trigger-icon" />
              <span>Theme</span>
            </button>

            {themeMenuOpen && (
              <>
                <div
                  className="theme-menu-overlay"
                  onClick={() => setThemeMenuOpen(false)}
                />
                <div className="theme-menu" role="menu" aria-label="Color Mode">
                  <div className="theme-menu-title">Color Mode</div>
                  {THEME_MODES.map(({ mode, label }) => {
                    const image =
                      mode === 'system'
                        ? THEME_IMAGES[systemDark ? 'dark' : 'light']
                        : THEME_IMAGES[mode]
                    return (
                      <button
                        key={mode}
                        type="button"
                        role="menuitemradio"
                        aria-checked={themeMode === mode}
                        className={cn(
                          'theme-menu-item',
                          themeMode === mode && 'active'
                        )}
                        onClick={() => onSelectTheme(mode)}
                      >
                        <img
                          src={image}
                          alt=""
                          className="theme-menu-image"
                          aria-hidden="true"
                        />
                        <span>{label}</span>
                      </button>
                    )
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}